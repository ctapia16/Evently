import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { BadgeCheck, Filter, Heart, MapPin, Search, SlidersHorizontal, Star } from "lucide-react";
import { categories, providers } from "../lib/data";

export default function MarketplacePage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  const filteredProviders = useMemo(() => {
    return providers.filter((provider) => {
      const matchesQuery = [provider.businessName, provider.category, provider.location, ...provider.specialties]
        .join(" ")
        .toLowerCase()
        .includes(query.toLowerCase());
      const matchesCategory = category === "All" || provider.category === category;
      const matchesVerified = !verifiedOnly || provider.verified;
      return matchesQuery && matchesCategory && matchesVerified;
    });
  }, [category, query, verifiedOnly]);

  return (
    <main>
      <section className="bg-gradient-to-br from-cyan-100 via-white to-emerald-50">
        <div className="section">
          <p className="eyebrow">Marketplace</p>
          <h1 className="mt-4 max-w-3xl text-5xl font-black">Find the providers that fit your event style, budget, and location.</h1>
          <div className="glass-panel mt-8 grid gap-4 p-4 md:grid-cols-[1fr_auto_auto]">
            <label className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input className="field pl-11" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search venues, catering, DJs, photographers..." />
            </label>
            <label className="relative">
              <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <select className="field min-w-56 pl-11" value={category} onChange={(event) => setCategory(event.target.value)}>
                <option>All</option>
                {categories.map((item) => (
                  <option key={item.id}>{item.name}</option>
                ))}
              </select>
            </label>
            <button className={`secondary-button ${verifiedOnly ? "border-emerald text-emerald" : ""}`} onClick={() => setVerifiedOnly((value) => !value)}>
              <SlidersHorizontal size={18} />
              Verified
            </button>
          </div>
        </div>
      </section>

      <section className="section grid gap-8 lg:grid-cols-[280px_1fr]">
        <aside className="space-y-3">
          <h2 className="text-lg font-black">Categories</h2>
          {categories.map((item) => (
            <button key={item.id} onClick={() => setCategory(item.name)} className="flex w-full items-center justify-between rounded-2xl border border-cyan-100 bg-white p-4 text-left text-sm font-bold transition hover:border-lagoon">
              {item.name}
              <span className="text-slate-400">›</span>
            </button>
          ))}
        </aside>
        <div>
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl font-black">{filteredProviders.length} providers</h2>
            <p className="text-sm text-slate-500">Sorted by relevance and rating</p>
          </div>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {filteredProviders.map((provider) => (
              <article key={provider.id} className="overflow-hidden rounded-[1.5rem] border border-cyan-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <img src={provider.imageUrl} alt={provider.businessName} className="h-56 w-full object-cover" />
                <div className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-xl font-black">{provider.businessName}</h3>
                        {provider.verified && <BadgeCheck className="text-emerald" size={20} />}
                      </div>
                      <p className="mt-2 flex items-center gap-1 text-sm text-slate-600"><MapPin size={15} /> {provider.location}</p>
                    </div>
                    <button className="icon-button" aria-label="Save favorite">
                      <Heart size={18} />
                    </button>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {provider.specialties.map((tag) => (
                      <span key={tag} className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-bold text-ocean">{tag}</span>
                    ))}
                  </div>
                  <div className="mt-5 flex items-center justify-between">
                    <p className="flex items-center gap-1 text-sm font-bold"><Star className="text-amber-400" size={16} fill="currentColor" /> {provider.rating} ({provider.reviewCount})</p>
                    <p className="text-sm font-black">From ${provider.startingPrice.toLocaleString()}</p>
                  </div>
                  <Link to={`/providers/${provider.id}`} className="primary-button mt-5 w-full">
                    View profile
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
