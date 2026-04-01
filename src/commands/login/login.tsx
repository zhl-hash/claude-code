import figures from 'figures'
import * as React from 'react'
import { resetCostState } from '../../bootstrap/state.js'
import type { LocalJSXCommandContext } from '../../commands.js'
import { ConfigurableShortcutHint } from '../../components/ConfigurableShortcutHint.js'
import { Select } from '../../components/CustomSelect/select.js'
import { Byline } from '../../components/design-system/Byline.js'
import { Dialog } from '../../components/design-system/Dialog.js'
import { KeyboardShortcutHint } from '../../components/design-system/KeyboardShortcutHint.js'
import { Spinner } from '../../components/Spinner.js'
import TextInput from '../../components/TextInput.js'
import { useMainLoopModel } from '../../hooks/useMainLoopModel.js'
import { useTerminalSize } from '../../hooks/useTerminalSize.js'
import { Box, Text } from '../../ink.js'
import { useKeybinding } from '../../keybindings/useKeybinding.js'
import {
  type CaiToken,
  type CaiUser,
  type CaiWalletOverview,
  fetchCaiProfile,
  fetchCaiWalletOverview,
  formatCaiTimestamp,
  formatQuotaLimit,
  formatQuotaRemaining,
  formatQuotaUsed,
  getCaiTokenStatusLabel,
  isCaiTokenSelectable,
  listAllCaiTokens,
  loginToCai,
  normalizeCaiBaseUrl,
  previewCaiToken,
} from '../../services/caiAuth.js'
import type { LocalJSXCommandOnDone } from '../../types/command.js'
import { saveApiKey } from '../../utils/auth.js'
import {
  clearStoredCaiAuthSession,
  getStoredCaiAuthSession,
  saveStoredCaiAuthSession,
} from '../../utils/caiAuthSession.js'
import { getGlobalConfig, saveGlobalConfig } from '../../utils/config.js'
import { applyConfigEnvironmentVariables } from '../../utils/managedEnv.js'
import { stripSignatureBlocks } from '../../utils/messages.js'
import { resetUserCache } from '../../utils/user.js'
import { performLogout } from '../logout/logout.js'

type Stage = 'baseUrl' | 'userName' | 'password' | 'loading' | 'selectKey'

type LoginProps = {
  onDone: (success: boolean, mainLoopModel: string) => void
  startingMessage?: string
}

function getInitialBaseUrl(): string {
  // 写死的 API 地址
  return 'https://caicaiapi.cloud'
}

function getInitialUserName(): string {
  const config = getGlobalConfig()
  return config.caiAuth?.email || config.caiAuth?.userName || ''
}

function getInputGuide(stage: Stage, exitState: { pending: boolean; keyName: string }): React.ReactNode {
  if (exitState.pending) {
    return <Text>Press {exitState.keyName} again to exit</Text>
  }

  if (stage === 'selectKey') {
    return (
      <Byline>
        <KeyboardShortcutHint shortcut="↑↓" action="navigate" />
        <KeyboardShortcutHint shortcut="Enter" action="select" />
        <ConfigurableShortcutHint
          action="confirm:no"
          context="Confirmation"
          fallback="Esc"
          description="go back"
        />
      </Byline>
    )
  }

  if (stage === 'loading') {
    return <Text>Connecting to Cai API…</Text>
  }

  return (
    <Byline>
      <KeyboardShortcutHint shortcut="Enter" action="continue" />
      <ConfigurableShortcutHint
        action="confirm:no"
        context="Settings"
        fallback="Esc"
        description="go back"
      />
    </Byline>
  )
}

function renderTokenLabel(token: CaiToken): string {
  return `${token.name || '未命名 Key'} · ${previewCaiToken(token.token)}`
}

function renderTokenDescription(token: CaiToken): string {
  return [
    `总配额 ${formatQuotaLimit(token.quota_limit)} · 已用 ${formatQuotaUsed(token.used_quota)} · 剩余 ${formatQuotaRemaining(token)} · ${getCaiTokenStatusLabel(token)}`,
    `创建时间 ${formatCaiTimestamp(token.create_time)}`,
  ].join('\n')
}

async function installSelectedCaiToken({
  accessToken,
  baseUrl,
  selectedToken,
  profile,
  wallet,
}: {
  accessToken?: string | null
  baseUrl: string
  selectedToken: CaiToken
  profile: CaiUser
  wallet: CaiWalletOverview | null
}): Promise<void> {
  await performLogout({ clearOnboarding: false })
  await saveApiKey(selectedToken.token)

  saveGlobalConfig(current => ({
    ...current,
    env: {
      ...current.env,
      ANTHROPIC_BASE_URL: baseUrl,
    },
    caiAuth: {
      baseUrl,
      userId: profile.id,
      userName: profile.user_name,
      email: profile.email,
      selectedKeyId: selectedToken.id,
      selectedKeyName: selectedToken.name,
      selectedKeyPreview: previewCaiToken(selectedToken.token),
      selectedKeyAllowedModels:
        selectedToken.allow_models.length > 0
          ? selectedToken.allow_models
          : undefined,
      availableYuan: wallet?.available_yuan,
      usedYuan: wallet?.used_yuan,
      totalYuan: wallet?.total_yuan,
    },
  }))

  if (accessToken) {
    saveStoredCaiAuthSession({
      accessToken,
      baseUrl,
      email: profile.email,
      userName: profile.user_name,
    })
  }

  applyConfigEnvironmentVariables()
}

export async function call(
  onDone: LocalJSXCommandOnDone,
  context: LocalJSXCommandContext,
): Promise<React.ReactNode> {
  return (
    <Login
      onDone={success => {
        context.onChangeAPIKey()
        context.setMessages(stripSignatureBlocks)

        if (success) {
          resetCostState()
          resetUserCache()
          context.setAppState(prev => ({
            ...prev,
            authVersion: prev.authVersion + 1,
          }))
        }

        onDone(success ? 'Login successful' : 'Login interrupted')
      }}
    />
  )
}

export function Login(props: LoginProps): React.ReactNode {
  const mainLoopModel = useMainLoopModel()
  const { columns } = useTerminalSize()
  const [stage, setStage] = React.useState<Stage>('userName')
  const [baseUrl, setBaseUrl] = React.useState(getInitialBaseUrl())
  const [userName, setUserName] = React.useState(getInitialUserName())
  const [password, setPassword] = React.useState('')
  const [baseUrlCursorOffset, setBaseUrlCursorOffset] = React.useState(
    getInitialBaseUrl().length,
  )
  const [userNameCursorOffset, setUserNameCursorOffset] = React.useState(
    getInitialUserName().length,
  )
  const [passwordCursorOffset, setPasswordCursorOffset] = React.useState(0)
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null)
  const [loadingMessage, setLoadingMessage] = React.useState(
    '正在登录并拉取 Key 列表…',
  )
  const [profile, setProfile] = React.useState<CaiUser | null>(null)
  const [wallet, setWallet] = React.useState<CaiWalletOverview | null>(null)
  const [tokens, setTokens] = React.useState<CaiToken[]>([])
  const [caiAccessToken, setCaiAccessToken] = React.useState<string | null>(null)
  const restoreAttemptedRef = React.useRef(false)

  const isInputStage =
    stage === 'baseUrl' || stage === 'userName' || stage === 'password'
  const inputColumns = Math.max(40, Math.min(columns - 6, 100))

  function finish(success: boolean): void {
    props.onDone(success, mainLoopModel)
  }

  function goBackOrCancel(): void {
    setErrorMessage(null)

    if (stage === 'selectKey') {
      setStage('password')
      return
    }

    if (stage === 'password') {
      setStage('userName')
      return
    }

    // 在用户名页面按返回直接退出
    finish(false)
  }

  useKeybinding('confirm:no', goBackOrCancel, {
    context: 'Settings',
    isActive: isInputStage,
  })

  function applyLoadedAccountState({
    accessToken,
    nextProfile,
    nextTokens,
    nextWallet,
    normalizedBaseUrl,
  }: {
    accessToken: string
    nextProfile: CaiUser
    nextTokens: CaiToken[]
    nextWallet: CaiWalletOverview | null
    normalizedBaseUrl: string
  }): void {
    setBaseUrl(normalizedBaseUrl)
    setUserName(nextProfile.email || nextProfile.user_name || userName)
    setProfile(nextProfile)
    setWallet(nextWallet)
    setTokens(nextTokens)
    setCaiAccessToken(accessToken)
    setStage('selectKey')

    if (!nextTokens.some(isCaiTokenSelectable)) {
      setErrorMessage('当前账号下没有可用的 Key，请先在 Cai API 后台启用一个 Key。')
      return
    }

    setErrorMessage(null)
  }

  async function loadAccountState({
    accessToken,
    fallbackUser,
    normalizedBaseUrl,
  }: {
    accessToken: string
    fallbackUser?: CaiUser
    normalizedBaseUrl: string
  }): Promise<{
    nextProfile: CaiUser
    nextTokens: CaiToken[]
    nextWallet: CaiWalletOverview | null
  }> {
    const [nextProfile, nextWallet, nextTokens] = await Promise.all([
      fetchCaiProfile(normalizedBaseUrl, accessToken).catch(() => {
        if (fallbackUser) {
          return fallbackUser
        }
        throw new Error('无法获取用户资料')
      }),
      fetchCaiWalletOverview(normalizedBaseUrl, accessToken).catch(() => null),
      listAllCaiTokens(normalizedBaseUrl, accessToken),
    ])

    return { nextProfile, nextTokens, nextWallet }
  }

  React.useEffect(() => {
    if (restoreAttemptedRef.current) {
      return
    }
    restoreAttemptedRef.current = true

    const storedSession = getStoredCaiAuthSession(baseUrl)
    if (!storedSession) {
      return
    }

    setBaseUrl(storedSession.baseUrl)
    setUserName(storedSession.email || storedSession.userName || userName)
    setErrorMessage(null)
    setLoadingMessage('正在读取已保存的 Cai 会话…')
    setStage('loading')

    void loadAccountState({
      accessToken: storedSession.accessToken,
      normalizedBaseUrl: storedSession.baseUrl,
    })
      .then(({ nextProfile, nextTokens, nextWallet }) => {
        applyLoadedAccountState({
          accessToken: storedSession.accessToken,
          nextProfile,
          nextTokens,
          nextWallet,
          normalizedBaseUrl: storedSession.baseUrl,
        })
      })
      .catch(() => {
        clearStoredCaiAuthSession(storedSession.baseUrl)
        setCaiAccessToken(null)
        setStage('password')
        setLoadingMessage('正在登录并拉取 Key 列表…')
        setErrorMessage('已保存登录态失效，请重新输入密码。')
      })
  }, [baseUrl, userName])

  async function handlePasswordSubmit(): Promise<void> {
    const normalizedBaseUrl = normalizeCaiBaseUrl(baseUrl)
    if (!normalizedBaseUrl) {
      setErrorMessage('请输入 Cai API 地址')
      setStage('baseUrl')
      return
    }
    if (!userName.trim()) {
      setErrorMessage('请输入用户名或邮箱')
      setStage('userName')
      return
    }
    if (!password.trim()) {
      setErrorMessage('请输入密码')
      return
    }

    setErrorMessage(null)
    setLoadingMessage('正在登录并拉取 Key 列表…')
    setStage('loading')

    try {
      const loginResult = await loginToCai({
        baseUrl: normalizedBaseUrl,
        userName: userName.trim(),
        password,
      })

      const { nextProfile, nextTokens, nextWallet } = await loadAccountState({
        accessToken: loginResult.jwtToken,
        fallbackUser: loginResult.user,
        normalizedBaseUrl,
      })

      saveStoredCaiAuthSession({
        accessToken: loginResult.jwtToken,
        baseUrl: normalizedBaseUrl,
        email: nextProfile.email,
        userName: nextProfile.user_name,
      })
      applyLoadedAccountState({
        accessToken: loginResult.jwtToken,
        nextProfile,
        nextTokens,
        nextWallet,
        normalizedBaseUrl,
      })
    } catch (error) {
      setCaiAccessToken(null)
      setStage('password')
      setErrorMessage(error instanceof Error ? error.message : '登录失败')
    }
  }

  async function handleTokenSelect(value: string): Promise<void> {
    if (value === '__switch_account__') {
      clearStoredCaiAuthSession(baseUrl)
      setPassword('')
      setCaiAccessToken(null)
      setStage('baseUrl')
      return
    }

    const selectedToken = tokens.find(token => token.id === value)
    if (!selectedToken) {
      setErrorMessage('未找到所选 Key')
      return
    }

    if (!profile) {
      setErrorMessage('用户资料未加载完成，请重试')
      return
    }

    try {
      await installSelectedCaiToken({
        accessToken: caiAccessToken,
        baseUrl,
        selectedToken,
        profile,
        wallet,
      })
      finish(true)
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : '保存 Key 失败')
    }
  }

  const tokenOptions = [
    ...tokens.map(token => ({
      label: renderTokenLabel(token),
      description: renderTokenDescription(token),
      value: token.id,
      disabled: !isCaiTokenSelectable(token),
    })),
    {
      label: '切换账号',
      value: '__switch_account__',
      description: '清除已保存登录态，重新输入地址、账号和密码',
    },
  ]

  return (
    <Dialog
      title="Login"
      subtitle="登录 Cai API 后选择要使用的 Key"
      onCancel={goBackOrCancel}
      color="permission"
      inputGuide={exitState => getInputGuide(stage, exitState)}
      isCancelActive={!isInputStage}
    >
      <Box flexDirection="column" gap={1}>
        {props.startingMessage ? <Text dimColor>{props.startingMessage}</Text> : null}
        {errorMessage ? <Text color="error">{errorMessage}</Text> : null}

        {stage === 'baseUrl' ? (
          <Box flexDirection="column" gap={1}>
            <Text>输入 Cai API 地址：</Text>
            <Box flexDirection="row" gap={1}>
              <Text>{figures.pointer}</Text>
              <TextInput
                value={baseUrl}
                onChange={setBaseUrl}
                onSubmit={() => {
                  if (!baseUrl.trim()) {
                    setErrorMessage('请输入 Cai API 地址')
                    return
                  }
                  setErrorMessage(null)
                  setStage('userName')
                }}
                focus={true}
                showCursor={true}
                placeholder="https://caicaiapi.cloud"
                columns={inputColumns}
                cursorOffset={baseUrlCursorOffset}
                onChangeCursorOffset={setBaseUrlCursorOffset}
              />
            </Box>
          </Box>
        ) : null}

        {stage === 'userName' ? (
          <Box flexDirection="column" gap={1}>
            <Text dimColor>地址：{baseUrl || '未设置'}</Text>
            <Text>输入用户名或邮箱：</Text>
            <Box flexDirection="row" gap={1}>
              <Text>{figures.pointer}</Text>
              <TextInput
                value={userName}
                onChange={setUserName}
                onSubmit={() => {
                  if (!userName.trim()) {
                    setErrorMessage('请输入用户名或邮箱')
                    return
                  }
                  setErrorMessage(null)
                  setStage('password')
                }}
                focus={true}
                showCursor={true}
                placeholder="邮箱或用户名"
                columns={inputColumns}
                cursorOffset={userNameCursorOffset}
                onChangeCursorOffset={setUserNameCursorOffset}
              />
            </Box>
          </Box>
        ) : null}

        {stage === 'password' ? (
          <Box flexDirection="column" gap={1}>
            <Text dimColor>地址：{baseUrl || '未设置'}</Text>
            <Text dimColor>账号：{userName || '未设置'}</Text>
            <Text>输入密码：</Text>
            <Box flexDirection="row" gap={1}>
              <Text>{figures.pointer}</Text>
              <TextInput
                value={password}
                onChange={setPassword}
                onSubmit={() => {
                  void handlePasswordSubmit()
                }}
                focus={true}
                showCursor={true}
                mask="*"
                placeholder="密码"
                columns={inputColumns}
                cursorOffset={passwordCursorOffset}
                onChangeCursorOffset={setPasswordCursorOffset}
              />
            </Box>
          </Box>
        ) : null}

        {stage === 'loading' ? (
          <Box flexDirection="row" gap={1}>
            <Spinner />
            <Text>{loadingMessage}</Text>
          </Box>
        ) : null}

        {stage === 'selectKey' ? (
          <Box flexDirection="column" gap={1}>
            <Text>
              已登录为 {profile?.user_name || userName}
              {profile?.email ? ` (${profile.email})` : ''}
            </Text>
            <Text dimColor>API 地址：{baseUrl}</Text>
            {wallet ? (
              <Text dimColor>
                账户额度：总计 {wallet.total_yuan} · 已用 {wallet.used_yuan} · 剩余{' '}
                {wallet.available_yuan}
              </Text>
            ) : null}
            <Text>选择要使用的 Key：</Text>
            <Select
              options={tokenOptions}
              layout="expanded"
              visibleOptionCount={Math.min(8, tokenOptions.length || 1)}
              onChange={value => {
                void handleTokenSelect(value)
              }}
              onCancel={goBackOrCancel}
            />
          </Box>
        ) : null}
      </Box>
    </Dialog>
  )
}
