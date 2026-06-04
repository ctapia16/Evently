import { handleOptions, jsonResponse } from "../_shared/cors.ts";
import { serviceClient } from "../_shared/supabase.ts";

Deno.serve(async (request) => {
  const options = handleOptions(request);
  if (options) return options;

  try {
    const { category, location, limit = 6 } = await request.json();
    const supabase = serviceClient();
    const query = supabase
      .from("providers")
      .select("id,business_name,slug,description,location,verified,rating,review_count,services(title,base_price,categories(name))")
      .eq("verified", true)
      .order("rating", { ascending: false })
      .limit(limit);

    if (location) {
      query.ilike("location", `%${location}%`);
    }

    const { data, error } = await query;
    if (error) throw error;

    const providers = category
      ? data?.filter((provider) => provider.services?.some((service) => service.categories?.name === category))
      : data;

    return jsonResponse({ providers: providers ?? [] });
  } catch (error) {
    return jsonResponse({ error: error instanceof Error ? error.message : "Unexpected error" }, 500);
  }
});
