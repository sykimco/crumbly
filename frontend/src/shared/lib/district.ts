export const DISTRICTS = ['중구', '서구', '유성구', '동구', '대덕구']

/** 빈 값은 모든 동네를 뜻한다. */
export const DISTRICT_OPTIONS = [{ value: '', label: '전체' }, ...DISTRICTS.map((name) => ({ value: name, label: name }))]
