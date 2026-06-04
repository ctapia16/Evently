import { createClient } from "https://esm.sh/@supabase/supabase-js@2.48.1";

export function serviceClient() {
  const url = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

  if (!url || !serviceRoleKey) {
    throw new Error("SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are required");
  }

  return createClient(url, serviceRoleKey, {
    auth: { persistSession: false },
  });
}

export async function authUserId(request: Request) {
  const token = request.headers.get("Authorization")?.replace("Bearer ", "");

  if (!token) {
    return null;
  }

  const client = serviceClient();
  const { data, error } = await client.auth.getUser(token);

  if (error) {
    return null;
  }

  return data.user?.id ?? null;
}
