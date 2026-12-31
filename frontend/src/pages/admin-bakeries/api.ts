import { http } from '../../shared/api/http'
import type { Page } from '../../shared/types/page'

const PATH = '/api/admin/bakeries'

export interface SyncRun {
  startedAt: string
  finishedAt: string
  succeeded: boolean
  counts: { open: number; added: number; closed: number; merged: number; skipped: number }
  /** 성공했으면 null */
  error: string | null
}

export interface SyncStatus {
  /** 지금 받고 있는지 */
  running: boolean
  /** 최근 기록부터 */
  runs: SyncRun[]
}

export interface SkippedBakery {
  publicDataId: string
  name: string
  address: string
  reason: 'NO_NAME' | 'NO_ADDRESS' | 'NO_LOCATION'
}

export interface DuplicateCandidate {
  bakeryId: number
  name: string
  address: string
  phoneNumber: string | null
  publicDataId: string | null
  reviewCount: number
  courseCount: number
}

export interface DuplicatePair {
  /** 같은 가게로 본 까닭. 같은 건물에 이름이 비슷하거나, 가까운 곳에 이름이 같다. */
  clue: 'SAME_BUILDING' | 'SAME_NAME_NEARBY'
  candidates: [DuplicateCandidate, DuplicateCandidate]
}

export interface BakeryInput {
  name: string
  address: string
  /** 없으면 빈 문자열 */
  phoneNumber: string
  latitude: number
  longitude: number
  closed: boolean
}

export interface AdminBakery extends Omit<BakeryInput, 'phoneNumber'> {
  bakeryId: number
  phoneNumber: string | null
  /** 직접 고친 칸. 비어 있으면 모두 공공데이터 값이다. */
  correctedFields: ('name' | 'address' | 'phoneNumber' | 'location' | 'closed')[]
  correctedBy: string | null
  correctedAt: string | null
}

export async function getSyncStatus(signal?: AbortSignal): Promise<SyncStatus> {
  const { data } = await http.get<SyncStatus>(`${PATH}/sync`, { signal })
  return data
}

/** 서버가 뒤에서 받기 시작한다. 끝났는지는 getSyncStatus로 확인한다. */
export async function startSync() {
  await http.post(`${PATH}/sync`)
}

export async function getSkippedBakeries(page: number, signal?: AbortSignal): Promise<Page<SkippedBakery>> {
  const { data } = await http.get<Page<SkippedBakery>>(`${PATH}/skipped`, { params: { page }, signal })
  return data
}

export async function addSkippedBakery(publicDataId: string, input: BakeryInput) {
  await http.post(`${PATH}/skipped/${encodeURIComponent(publicDataId)}`, input)
}

export async function getDuplicates(signal?: AbortSignal): Promise<{ total: number; pairs: DuplicatePair[] }> {
  const { data } = await http.get<{ total: number; pairs: DuplicatePair[] }>(`${PATH}/duplicates`, { signal })
  return data
}

/** 옮기지 못한 기록이 남아 한쪽을 지우지 못했으면 false */
export async function mergeBakeries(keepId: number, removeId: number): Promise<boolean> {
  const { data } = await http.post<{ complete: boolean }>(`${PATH}/duplicates/merge`, { keepId, removeId })
  return data.complete
}

export async function keepBakeriesApart(oneId: number, otherId: number) {
  await http.post(`${PATH}/duplicates/keep-apart`, { oneId, otherId })
}

/** 목록에는 어느 칸을 고쳤는지 들어 있지 않다. */
export async function searchBakeries(keyword: string, signal?: AbortSignal): Promise<AdminBakery[]> {
  const { data } = await http.get<AdminBakery[]>(PATH, { params: { keyword }, signal })
  return data
}

export async function getBakery(bakeryId: number, signal?: AbortSignal): Promise<AdminBakery> {
  const { data } = await http.get<AdminBakery>(`${PATH}/${bakeryId}`, { signal })
  return data
}

export async function editBakery(bakeryId: number, input: BakeryInput): Promise<AdminBakery> {
  const { data } = await http.put<AdminBakery>(`${PATH}/${bakeryId}`, input)
  return data
}

/** 고친 값을 지운다. 다음에 받을 때 공공데이터 값으로 돌아온다. */
export async function resetBakery(bakeryId: number): Promise<AdminBakery> {
  const { data } = await http.delete<AdminBakery>(`${PATH}/${bakeryId}/correction`)
  return data
}
