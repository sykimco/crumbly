import http from 'k6/http'
import { check } from 'k6'
import { Counter } from 'k6/metrics'

const base = __ENV.BASE_URL || 'http://backend:8080'
const targetHttpRps = Number(__ENV.RATE || 1)
// Weighted screen flows yield 2.32 HTTP requests per iteration on average.
const iterationsPerMinute = Math.max(1, Math.round(targetHttpRps * 60 / 2.32))
const duration = __ENV.DURATION || '1m'
const bakeryCount = Number(__ENV.BAKERY_COUNT || 19170)
const courseCount = Number(__ENV.COURSE_COUNT || 300)
const postCount = Number(__ENV.POST_COUNT || 200)
const token = __ENV.PERF_AUTH_TOKEN || ''
const failures = new Counter('response_validation_failed')
const routeRequests = new Counter('route_requests')

export const options = {
  summaryTrendStats: ['avg', 'med', 'p(95)', 'p(99)', 'max'],
  scenarios: {
    traffic: {
      executor: 'constant-arrival-rate',
      rate: iterationsPerMinute,
      timeUnit: '1m',
      duration,
      preAllocatedVUs: Math.max(10, Math.ceil(targetHttpRps * 2)),
      maxVUs: Math.max(30, Math.ceil(targetHttpRps * 10)),
    },
  },
  thresholds: {
    http_req_failed: ['rate<0.01'],
    response_validation_failed: ['count==0'],
    dropped_iterations: ['count==0'],
    'http_req_duration{flow:bakery_search}': ['p(99)<600000'],
    'http_req_duration{flow:bakery_detail}': ['p(99)<600000'],
    'http_req_duration{flow:course_list}': ['p(99)<600000'],
    'http_req_duration{flow:course_detail}': ['p(99)<600000'],
    'http_req_duration{flow:community}': ['p(99)<600000'],
    'http_req_duration{flow:route}': ['p(99)<600000'],
    'http_req_duration{flow:comment_write}': ['p(99)<600000'],
    'http_req_duration{endpoint:bakery_list}': ['p(99)<600000'],
    'http_req_duration{endpoint:bakery_regions}': ['p(99)<600000'],
    'http_req_duration{endpoint:bakery_detail}': ['p(99)<600000'],
    'http_req_duration{endpoint:bakery_reviews}': ['p(99)<600000'],
    'http_req_duration{endpoint:course_list}': ['p(99)<600000'],
    'http_req_duration{endpoint:course_detail}': ['p(99)<600000'],
    'http_req_duration{endpoint:course_comments}': ['p(99)<600000'],
    'http_req_duration{endpoint:post_list}': ['p(99)<600000'],
    'http_req_duration{endpoint:post_detail}': ['p(99)<600000'],
    'http_req_duration{endpoint:post_comments}': ['p(99)<600000'],
    'http_req_duration{endpoint:routes}': ['p(99)<600000'],
    'http_req_duration{endpoint:auth_me}': ['p(99)<600000'],
    'http_req_duration{endpoint:comment_create}': ['p(99)<600000'],
  },
}

function endpoint(path) {
  if (path === '/api/bakeries/regions') return 'bakery_regions'
  if (path === '/api/bakeries') return 'bakery_list'
  if (/^\/api\/bakeries\/\d+\/reviews$/.test(path)) return 'bakery_reviews'
  if (/^\/api\/bakeries\/\d+$/.test(path)) return 'bakery_detail'
  if (path === '/api/courses') return 'course_list'
  if (/^\/api\/courses\/\d+\/comments$/.test(path)) return 'course_comments'
  if (/^\/api\/courses\/\d+$/.test(path)) return 'course_detail'
  if (path === '/api/posts') return 'post_list'
  if (/^\/api\/posts\/\d+\/comments$/.test(path)) return 'post_comments'
  if (/^\/api\/posts\/\d+$/.test(path)) return 'post_detail'
  if (path === '/api/routes') return 'routes'
  return 'unknown'
}

function get(path, flow) {
  const response = http.get(`${base}${path}`, { tags: { flow, endpoint: endpoint(path.split('?')[0]) } })
  if (!check(response, { 'status 200': (r) => r.status === 200, 'JSON response': (r) => (r.headers['Content-Type'] || '').includes('json') })) {
    failures.add(1)
    console.error(`${flow} ${path} returned ${response.status}`)
  }
  return response
}

export default function () {
  const pick = __ENV.ONLY_WRITE === '1' ? 0.99 : Math.random()
  const bakery = 1 + Math.floor(Math.random() * bakeryCount)
  const course = 1 + Math.floor(Math.random() * courseCount)
  const post = 1 + Math.floor(Math.random() * postCount)
  if (pick < 0.25) {
    get(`/api/bakeries?region=${encodeURIComponent('대전')}`, 'bakery_search')
    get('/api/bakeries/regions', 'bakery_search')
  } else if (pick < 0.45) {
    get(`/api/bakeries/${bakery}`, 'bakery_detail')
    get(`/api/bakeries/${bakery}/reviews`, 'bakery_detail')
    get('/api/courses', 'bakery_detail')
  } else if (pick < 0.60) {
    get('/api/courses', 'course_list')
  } else if (pick < 0.77) {
    get(`/api/courses/${course}`, 'course_detail')
    get(`/api/courses/${course}/comments`, 'course_detail')
    get('/api/courses', 'course_detail')
  } else if (pick < 0.92) {
    get('/api/posts', 'community')
    get(`/api/posts/${post}`, 'community')
    get(`/api/posts/${post}/comments`, 'community')
  } else if (pick < 0.97) {
    if (__ENV.WARMUP === '1' && __ENV.CACHE_MODE === 'cold') return
    routeRequests.add(1)
    const from = __ENV.CACHE_MODE === 'cold' ? bakery : 1
    const to = __ENV.CACHE_MODE === 'cold' ? (bakery % bakeryCount + 1) : 2
    get(`/api/routes?from=${from}&to=${to}&transport=WALK`, 'route')
  } else {
    if (__ENV.WARMUP === '1') return
    // A write flow needs a real Spring CSRF token and a seeded test subject.
    const headers = { 'X-Perf-Subject': 'perf-1', 'X-Perf-Token': token }
    const session = http.get(`${base}/api/auth/me`, { headers, tags: { flow: 'comment_write', endpoint: 'auth_me' } })
    if (session.status !== 200) { failures.add(1); return }
    const csrf = session.json()
    headers[csrf.csrfHeader] = csrf.csrfToken
    headers['Content-Type'] = 'application/json'
    const response = http.post(`${base}/api/posts/${post}/comments`, JSON.stringify({ text: '성능 테스트 댓글' }), {
      headers, tags: { flow: 'comment_write', endpoint: 'comment_create' },
    })
    if (!check(response, { 'comment created': (r) => r.status === 201 || r.status === 200 })) failures.add(1)
  }
}
