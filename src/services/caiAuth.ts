import axios, { type Method } from 'axios'

const CAI_QUOTA_DIVISOR = 500000

type CaiResponse<T> = {
  code: number
  msg: string
  data: T
}

type CaiPageData<T> = {
  list: T[]
  total: number
  page: number
  page_size: number
}

export type CaiUser = {
  id: string
  user_name: string
  email?: string
  balance_token?: number
  price_group_name?: string
  rpm_limit?: number
  daily_limit?: number
}

export type CaiLoginResult = {
  jwtToken: string
  user: CaiUser
}

export type CaiToken = {
  id: string
  user_id: string
  name: string
  token: string
  token_type: string
  create_time: number
  update_time: number
  status: number
  expire_time: number
  allow_models: string[]
  quota_limit: number
  used_quota: number
  price_group_id: string
  package_id: string
  consume_rate: number
}

export type CaiWalletOverview = {
  user_id: string
  user_name: string
  balance_token: number
  balance_yuan: string
  available_token: number
  used_token: number
  total_token: number
  available_yuan: string
  used_yuan: string
  total_yuan: string
}

function normalizeErrorMessage(message: string, fallback: string): string {
  const trimmed = message.trim()
  return trimmed.length > 0 ? trimmed : fallback
}

export function normalizeCaiBaseUrl(baseUrl: string): string {
  return baseUrl.trim().replace(/\/+$/, '')
}

async function requestCai<T>({
  baseUrl,
  path,
  method = 'GET',
  token,
  data,
  params,
  headers,
}: {
  baseUrl: string
  path: string
  method?: Method
  token?: string
  data?: unknown
  params?: Record<string, string | number>
  headers?: Record<string, string>
}): Promise<T> {
  const normalizedBaseUrl = normalizeCaiBaseUrl(baseUrl)
  const response = await axios.request<CaiResponse<T>>({
    url: `${normalizedBaseUrl}${path}`,
    method,
    data,
    params,
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    timeout: 15000,
    validateStatus: () => true,
  })

  const payload = response.data
  if (response.status < 200 || response.status >= 300) {
    throw new Error(
      normalizeErrorMessage(payload?.msg ?? '', `HTTP ${response.status}`),
    )
  }

  if (!payload) {
    throw new Error('Cai API 返回为空')
  }

  if (payload.code !== 0) {
    throw new Error(normalizeErrorMessage(payload.msg, 'Cai API 请求失败'))
  }

  return payload.data
}

export async function loginToCai({
  baseUrl,
  userName,
  password,
}: {
  baseUrl: string
  userName: string
  password: string
}): Promise<CaiLoginResult> {
  const data = await requestCai<{ token: string; user: CaiUser }>({
    baseUrl,
    path: '/api/auth/login',
    method: 'POST',
    data: {
      user_name: userName,
      password,
    },
    headers: {
      'X-Client-Source': 'ClaudeCode',
    },
  })

  return {
    jwtToken: data.token,
    user: data.user,
  }
}

export async function fetchCaiProfile(
  baseUrl: string,
  token: string,
): Promise<CaiUser> {
  return requestCai<CaiUser>({
    baseUrl,
    path: '/api/auth/profile',
    token,
  })
}

export async function fetchCaiWalletOverview(
  baseUrl: string,
  token: string,
): Promise<CaiWalletOverview> {
  return requestCai<CaiWalletOverview>({
    baseUrl,
    path: '/api/wallet/overview',
    token,
  })
}

export async function listAllCaiTokens(
  baseUrl: string,
  token: string,
): Promise<CaiToken[]> {
  const pageSize = 100
  const tokens: CaiToken[] = []
  let page = 1
  let total = 0

  do {
    const data = await requestCai<CaiPageData<CaiToken>>({
      baseUrl,
      path: '/api/tokens',
      token,
      params: {
        page,
        page_size: pageSize,
      },
    })

    tokens.push(...data.list)
    total = data.total
    page += 1

    if (data.list.length === 0) {
      break
    }
  } while (tokens.length < total)

  return tokens
}

function formatDollarAmount(amount: number): string {
  const normalized = (amount / CAI_QUOTA_DIVISOR)
    .toFixed(6)
    .replace(/\.?0+$/, '')
  return `$${normalized || '0'}`
}

export function formatQuotaLimit(quotaLimit: number): string {
  if (quotaLimit <= 0) {
    return '不限'
  }
  return formatDollarAmount(quotaLimit)
}

export function formatQuotaUsed(usedQuota: number): string {
  return formatDollarAmount(usedQuota)
}

export function formatQuotaRemaining(token: CaiToken): string {
  if (token.quota_limit <= 0) {
    return '不限'
  }
  return formatDollarAmount(Math.max(0, token.quota_limit - token.used_quota))
}

export function previewCaiToken(token: string): string {
  const trimmed = token.trim()
  if (trimmed.length <= 12) {
    return trimmed
  }
  return `${trimmed.slice(0, 8)}...${trimmed.slice(-4)}`
}

export function formatCaiTimestamp(unixSeconds: number): string {
  if (!unixSeconds || unixSeconds <= 0) {
    return '未设置'
  }
  return new Date(unixSeconds * 1000).toLocaleString('zh-CN', {
    hour12: false,
  })
}

export function getCaiTokenStatusLabel(token: CaiToken): string {
  if (token.expire_time > 0 && token.expire_time < Date.now() / 1000) {
    return '已过期'
  }
  return token.status === 1 ? '启用' : '禁用'
}

export function isCaiTokenSelectable(token: CaiToken): boolean {
  return getCaiTokenStatusLabel(token) === '启用'
}
