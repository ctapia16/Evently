import { Link } from "react-router-dom";
import { ArrowRight, Bot, CalendarCheck, CheckCircle2, Heart, ShieldCheck, Sparkles, Star, Users } from "lucide-react";
import { motion } from "framer-motion";
import { categories, providers } from "../lib/data";

const steps = [
  { title: "Share your vision", text: "Tell Evently the occasion, date, guest count, budget, and mood." },
  { title: "Compare trusted providers", text: "Browse verified venues, catering, decor, entertainment, and staff." },
  { title: "Book and manage", text: "Request bookings, message vendors, save favorites, and track every detail." },
];

const testimonials = [
  { name: "Sofia Martinez", quote: "Evently helped us plan a Riviera Maya welcome dinner in one afternoon.", role: "Destination bride" },
  { name: "Daniel Ruiz", quote: "Provider verification and booking workflows made our launch party feel effortless.", role: "Brand manager" },
  { name: "Valeria Chen", quote: "The AI planner gave us a budget and timeline our whole team could trust.", role: "Corporate planner" },
];

export default function LandingPage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,rgba(103,232,249,0.42),rgba(16,185,129,0.24),rgba(255,255,255,0.9)),url('https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=2400&q=85')] bg-cover bg-center">
        <div className="absolute inset-0 bg-gradient-to-b from-white/15 via-white/30 to-[#f8fffd]" />
        <div className="section relative grid min-h-[760px] items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="eyebrow">Luxury tropical event planning</p>
            <h1 className="mt-5 max-w-4xl text-5xl font-black leading-[1.04] text-ink sm:text-6xl lg:text-7xl">
              Plan Your Perfect Event Effortlessly
            </h1>
            <p className="mt-6 max-w-2xl text-lg font-medium leading-8 text-slate-700">
              Discover venues, catering, entertainment and everything you need in one place.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/register" className="primary-button">
                Get Started <ArrowRight size={18} />
              </Link>
              <Link to="/login" className="secondary-button">
                Login
              </Link>
            </div>
          </motion.div>
          <motion.div className="glass-panel p-5" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }}>
            <div className="rounded-[1.5rem] bg-white p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-lagoon">AI event draft</p>
                  <h2 className="text-2xl font-black">Tulum sunset celebration</h2>
                </div>
                <Sparkles className="text-emerald" />
              </div>
              <div className="mt-5 grid gap-3">
                {["Venue shortlist approved", "Budget allocation generated", "Provider messages ready"].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl bg-cyan-50 p-4 text-sm font-semibold text-slate-700">
                    <CheckCircle2 className="text-emerald" size={18} />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section">
        <p className="eyebrow">How it works</p>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => (
            <article key={step.title} className="rounded-[1.75rem] border border-cyan-100 bg-white p-6 shadow-sm">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-cyan-100 text-lg font-black text-ocean">{index + 1}</span>
              <h2 className="mt-5 text-xl font-black">{step.title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white">
        <div className="section">
          <p className="eyebrow">Event categories</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.slice(0, 8).map((category) => (
              <Link key={category.id} to="/marketplace" className="rounded-3xl border border-cyan-100 bg-[#f8fffd] p-5 transition hover:-translate-y-1 hover:shadow-lg">
                <Heart className="text-coral" size={22} />
                <h3 className="mt-4 font-black">{category.name}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{category.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="eyebrow">AI event planner</p>
          <h2 className="mt-4 text-4xl font-black">From vision to vendor-ready plan.</h2>
          <p className="mt-4 leading-7 text-slate-600">
            Evently sends your event details to Claude and returns a complete plan, budget allocation, checklist, timeline, and provider recommendations.
          </p>
          <Link to="/planner" className="primary-button mt-6">
            Try the wizard <Bot size={18} />
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {["Complete event plan", "Budget allocation", "Checklist", "Timeline", "Recommended providers", "Booking handoff"].map((item) => (
            <div key={item} className="rounded-3xl border border-cyan-100 bg-white p-5 shadow-sm">
              <CalendarCheck className="text-lagoon" />
              <p className="mt-4 font-bold">{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-r from-ocean via-lagoon to-emerald text-white">
        <div className="section">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-cyan-100">Featured providers</p>
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {providers.map((provider) => (
              <Link key={provider.id} to={`/providers/${provider.id}`} className="overflow-hidden rounded-[1.5rem] bg-white/15 shadow-xl backdrop-blur transition hover:-translate-y-1">
                <img src={provider.imageUrl} alt={provider.businessName} className="h-40 w-full object-cover" />
                <div className="p-4">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-black">{provider.businessName}</h3>
                    {provider.verified && <ShieldCheck size={18} />}
                  </div>
                  <p className="mt-2 text-sm text-cyan-50">{provider.category} in {provider.location}</p>
                  <p className="mt-3 flex items-center gap-1 text-sm font-bold"><Star size={15} fill="currentColor" /> {provider.rating} ({provider.reviewCount})</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <p className="eyebrow">Testimonials</p>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article key={testimonial.name} className="rounded-[1.5rem] border border-cyan-100 bg-white p-6 shadow-sm">
              <Users className="text-emerald" />
              <p className="mt-5 text-lg font-bold leading-7">"{testimonial.quote}"</p>
              <p className="mt-5 text-sm font-black">{testimonial.name}</p>
              <p className="text-sm text-slate-500">{testimonial.role}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="rounded-[2rem] bg-ink p-8 text-white shadow-glow md:p-12">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-aqua">Ready when you are</p>
          <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 className="max-w-2xl text-4xl font-black">Create a smarter event plan and book your best-fit providers.</h2>
            <Link to="/register" className="primary-button bg-none">
              Start planning <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-cyan-100 bg-white py-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 text-sm text-slate-500 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p className="font-black text-ocean">EVENTLY</p>
          <p>AI-powered event planning marketplace for clients, providers, and admins.</p>
        </div>
      </footer>
    </main>
  );
}
