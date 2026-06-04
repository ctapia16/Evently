import { Link, useParams } from "react-router-dom";
import { ArrowLeft, BadgeCheck, CalendarPlus, Heart, MapPin, MessageCircle, Star } from "lucide-react";
import { providers } from "../lib/data";

export default function ProviderPage() {
  const { providerId } = useParams();
  const provider = providers.find((item) => item.id === providerId) ?? providers[0];

  return (
    <main>
      <section className="relative min-h-[420px] bg-cover bg-center" style={{ backgroundImage: `url(${provider.imageUrl})` }}>
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-transparent" />
        <div className="section relative flex min-h-[420px] flex-col justify-end text-white">
          <Link to="/marketplace" className="mb-8 inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-bold backdrop-blur">
            <ArrowLeft size={16} /> Back to marketplace
          </Link>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-bold text-aqua">{provider.category}</p>
              <h1 className="mt-2 text-5xl font-black">{provider.businessName}</h1>
              <p className="mt-3 flex items-center gap-2 text-cyan-50"><MapPin size={18} /> {provider.location}</p>
            </div>
            <div className="flex gap-3">
              <button className="secondary-button"><Heart size={18} /> Favorite</button>
              <button className="primary-button"><CalendarPlus size={18} /> Request booking</button>
            </div>
          </div>
        </div>
      </section>
      <section className="section grid gap-8 lg:grid-cols-[1fr_360px]">
        <div>
          <div className="flex flex-wrap gap-3">
            {provider.verified && <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-bold text-emerald"><BadgeCheck size={16} /> Verified provider</span>}
            <span className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-4 py-2 text-sm font-bold text-amber-700"><Star size={16} fill="currentColor" /> {provider.rating} from {provider.reviewCount} reviews</span>
          </div>
          <h2 className="mt-8 text-3xl font-black">Services</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {provider.specialties.map((specialty) => (
              <article key={specialty} className="rounded-3xl border border-cyan-100 bg-white p-5 shadow-sm">
                <h3 className="font-black">{specialty}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">Custom packages, transparent quotes, and availability-based booking requests.</p>
              </article>
            ))}
          </div>
          <h2 className="mt-10 text-3xl font-black">Reviews</h2>
          <div className="mt-4 grid gap-4">
            {["Beautiful execution and clear communication.", "Premium service with a calm planning process."].map((review) => (
              <article key={review} className="rounded-3xl border border-cyan-100 bg-white p-5">
                <p className="font-bold">"{review}"</p>
                <p className="mt-2 text-sm text-slate-500">Verified Evently client</p>
              </article>
            ))}
          </div>
        </div>
        <aside className="glass-panel h-fit p-5">
          <h2 className="text-2xl font-black">Request this provider</h2>
          <div className="mt-5 grid gap-3">
            <input className="field" type="date" />
            <input className="field" type="number" min={1} placeholder="Guest count" />
            <textarea className="field min-h-32" placeholder="Share what you are planning" />
            <button className="primary-button"><MessageCircle size={18} /> Send request</button>
          </div>
        </aside>
      </section>
    </main>
  );
}
