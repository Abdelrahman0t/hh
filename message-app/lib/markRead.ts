// Saves a "read" row to the Supabase `responses` table (same table the cat app uses).
export async function markRead(): Promise<boolean> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    console.warn("Supabase env vars missing; read not saved.");
    return false;
  }

  try {
    const res = await fetch(`${url}/rest/v1/responses`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: key,
        Authorization: `Bearer ${key}`,
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        event: "read",
        value: new Date().toISOString(),
        metadata: { page: "message-app" },
      }),
    });
    if (!res.ok) console.error("Supabase error:", await res.text());
    return res.ok;
  } catch (err) {
    console.error("Could not reach Supabase:", err);
    return false;
  }
}
