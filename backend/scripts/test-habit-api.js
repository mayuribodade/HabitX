import assert from "assert";

const API_URL = process.env.API_URL || "http://localhost:8000";
const testEmail = `habit-test+${Date.now()}@example.com`;
const testUser = {
  name: "Habit API Tester",
  email: testEmail,
  password: "Password123",
};

const headers = {
  "Content-Type": "application/json",
};

const request = async (path, options = {}) => {
  const res = await fetch(`${API_URL}${path}`, {
    headers,
    credentials: "include",
    ...options,
  });
  const text = await res.text();
  const body = text ? JSON.parse(text) : {};
  return { status: res.status, body };
};

const run = async () => {
  console.log(`Testing Habit API at ${API_URL}`);

  const register = await request("/api/auth/register", {
    method: "POST",
    body: JSON.stringify(testUser),
  });
  assert.equal(register.status, 201, `Register failed: ${JSON.stringify(register.body)}`);
  console.log("✔ Registered user");

  assert(register.body.token, "Register response missing token");
  const token = register.body.token;
  const authHeaders = { ...headers, Authorization: `Bearer ${token}` };

  const create = await request("/api/habits", {
    method: "POST",
    headers: authHeaders,
    body: JSON.stringify({
      name: "Daily Test Habit",
      description: "A habit created by test script",
      category: "Productivity",
      frequency: "daily",
      targetDays: 7,
      color: "#34d399",
      icon: "✅",
    }),
  });
  assert.equal(create.status, 201, `Create habit failed: ${JSON.stringify(create.body)}`);
  console.log("✔ Created habit");

  const habitId = create.body._id || create.body.id;
  assert.ok(habitId, "Created habit missing id");

  const getAll = await request("/api/habits", {
    headers: authHeaders,
  });
  assert.equal(getAll.status, 200, `Get habits failed: ${JSON.stringify(getAll.body)}`);
  assert.ok(Array.isArray(getAll.body), "Get habits response should be an array");
  console.log("✔ Retrieved habits");

  const update = await request(`/api/habits/${habitId}`, {
    method: "PUT",
    headers: authHeaders,
    body: JSON.stringify({ name: "Daily Test Habit - Updated" }),
  });
  assert.equal(update.status, 200, `Update habit failed: ${JSON.stringify(update.body)}`);
  assert.equal(update.body.name, "Daily Test Habit - Updated");
  console.log("✔ Updated habit");

  const archive = await request(`/api/habits/${habitId}/archive`, {
    method: "PUT",
    headers: authHeaders,
  });
  assert.equal(archive.status, 200, `Archive habit failed: ${JSON.stringify(archive.body)}`);
  assert.equal(archive.body.isArchived, true, "Habit should be archived");
  console.log("✔ Archived habit");

  const reorder = await request("/api/habits/reorder", {
    method: "PUT",
    headers: authHeaders,
    body: JSON.stringify({ order: [habitId] }),
  });
  assert.equal(reorder.status, 200, `Reorder habits failed: ${JSON.stringify(reorder.body)}`);
  console.log("✔ Reordered habits");

  const remove = await request(`/api/habits/${habitId}`, {
    method: "DELETE",
    headers: authHeaders,
  });
  assert.equal(remove.status, 200, `Delete habit failed: ${JSON.stringify(remove.body)}`);
  console.log("✔ Deleted habit");

  console.log("All Habit API tests passed.");
};

run().catch((err) => {
  console.error("Habit API test failed:", err);
  process.exit(1);
});
