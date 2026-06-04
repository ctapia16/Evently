import { handleOptions, jsonResponse } from "../_shared/cors.ts";
import { serviceClient } from "../_shared/supabase.ts";

Deno.serve(async (request) => {
  const options = handleOptions(request);
  if (options) return options;

  try {
    const { providerId, verified } = await request.json();
    const supabase = serviceClient();
    const { data: provider, error } = await supabase.from("providers").update({ verified: Boolean(verified) }).eq("id", providerId).select("id,profile_id,business_name,verified").single();
    if (error) throw error;

    await supabase.from("notifications").insert({
      profile_id: provider.profile_id,
      type: "verification",
      title: provider.verified ? "Provider verified" : "Provider verification changed",
      body: provider.verified ? `${provider.business_name} is now verified on Evently.` : `${provider.business_name} verification was updated.`,
      metadata: { providerId },
    });

    return jsonResponse(provider);
  } catch (error) {
    return jsonResponse({ error: error instanceof Error ? error.message : "Unexpected error" }, 500);
  }
});
