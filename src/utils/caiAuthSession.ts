import { getSecureStorage } from './secureStorage/index.js'

export type StoredCaiAuthSession = {
  accessToken: string
  baseUrl: string
  email?: string
  updatedAt: number
  userName?: string
}

type SecureStorageDataWithCaiSessions = {
  caiAuthSessions?: Record<string, StoredCaiAuthSession>
}

function normalizeStoredBaseUrl(baseUrl: string): string {
  return baseUrl.trim().replace(/\/+$/, '')
}

function getStoredSessionMap(): Record<string, StoredCaiAuthSession> {
  const storageData =
    (getSecureStorage().read() as SecureStorageDataWithCaiSessions | null) || {}
  return storageData.caiAuthSessions || {}
}

export function getStoredCaiAuthSession(
  baseUrl?: string,
): StoredCaiAuthSession | null {
  const sessions = getStoredSessionMap()
  if (baseUrl) {
    return sessions[normalizeStoredBaseUrl(baseUrl)] || null
  }

  const [latest] = Object.values(sessions).sort(
    (left, right) => right.updatedAt - left.updatedAt,
  )
  return latest || null
}

export function saveStoredCaiAuthSession(
  session: Omit<StoredCaiAuthSession, 'updatedAt'> & { updatedAt?: number },
): { success: boolean; warning?: string } {
  const secureStorage = getSecureStorage()
  const storageData =
    (secureStorage.read() as SecureStorageDataWithCaiSessions | null) || {}
  const normalizedBaseUrl = normalizeStoredBaseUrl(session.baseUrl)

  storageData.caiAuthSessions = {
    ...(storageData.caiAuthSessions || {}),
    [normalizedBaseUrl]: {
      ...session,
      baseUrl: normalizedBaseUrl,
      updatedAt: session.updatedAt ?? Date.now(),
    },
  }

  return secureStorage.update(storageData)
}

export function clearStoredCaiAuthSession(baseUrl?: string): boolean {
  const secureStorage = getSecureStorage()
  const storageData =
    (secureStorage.read() as SecureStorageDataWithCaiSessions | null) || {}

  if (!storageData.caiAuthSessions) {
    return true
  }

  if (!baseUrl) {
    delete storageData.caiAuthSessions
    return secureStorage.update(storageData).success
  }

  const normalizedBaseUrl = normalizeStoredBaseUrl(baseUrl)
  delete storageData.caiAuthSessions[normalizedBaseUrl]

  if (Object.keys(storageData.caiAuthSessions).length === 0) {
    delete storageData.caiAuthSessions
  }

  return secureStorage.update(storageData).success
}
