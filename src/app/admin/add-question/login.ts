'use server';

// Demo UI only. The API must authorize all writes independently.
export async function checkDemoLogin(username: string, password: string) {
  const expected = process.env.DEMO_ADMIN_PASSWORD;
  return Boolean(expected && username === 'admin' && password === expected);
}
