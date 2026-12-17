const API = 'http://localhost:8000';
const testUser = {
  name: 'Habit API Tester',
  email: `habit-test+${Date.now()}@example.com`,
  password: 'Password123',
};
const defaultHeaders = { 'Content-Type': 'application/json' };
const req = async (path, options = {}) => {
  const res = await fetch(API + path, {
    ...options,
    headers: { ...defaultHeaders, ...(options.headers || {}) },
  });
  const text = await res.text();
  let body;
  try {
    body = text ? JSON.parse(text) : {};
  } catch (err) {
    body = text;
  }
  console.log(path, res.status, body);
  return { status: res.status, body };
};

console.log('Starting log API test');
const reg = await req('/api/auth/register', {
  method: 'POST',
  body: JSON.stringify(testUser),
});
if (!reg.body.token) throw new Error('Register failed or missing token');
const authHeaders = { Authorization: `Bearer ${reg.body.token}` };

const create = await req('/api/habits', {
  method: 'POST',
  headers: authHeaders,
  body: JSON.stringify({
    name: 'Test Habit',
    description: 'Created by test script',
    category: 'Health',
    frequency: 'daily',
    targetDays: 7,
    color: '#34d399',
    icon: '✅',
  }),
});
const habitId = create.body._id || create.body.id;
if (!habitId) throw new Error('Create habit failed: missing id');

await req('/api/logs', {
  method: 'POST',
  headers: authHeaders,
  body: JSON.stringify({ habitId }),
});
await req('/api/logs/today', { headers: authHeaders });
await req('/api/logs/range?start=2020-01-01&end=2030-12-31', { headers: authHeaders });
await req('/api/logs/heatmap', { headers: authHeaders });
await req('/api/logs/stats', { headers: authHeaders });
await req(`/api/logs/stats/${habitId}`, { headers: authHeaders });
await req('/api/logs', {
  method: 'DELETE',
  headers: authHeaders,
  body: JSON.stringify({ habitId }),
});
console.log('Log API test completed successfully');
