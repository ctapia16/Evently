import type { ReactNode } from "react";
import { BarChart3, CalendarCheck, CheckCircle2, MessageCircle, ShieldCheck, Store, Users } from "lucide-react";

const clientItems = ["Saved favorites", "Booking requests", "Planner checklists", "Provider messages"];
const providerItems = ["Business profile", "Service listings", "Incoming bookings", "Reviews"];
const adminItems = ["User management", "Provider verification", "Listing moderation", "Analytics"];

export default function DashboardPage() {
  return (
    <main>
      <section className="bg-gradient-to-br from-cyan-100 via-white to-emerald-50">
        <div className="section">
          <p className="eyebrow">Role dashboards</p>
          <h1 className="mt-4 max-w-3xl text-5xl font-black">Manage events, services, bookings, messages, verification, and analytics.</h1>
        </div>
      </section>
      <section className="section grid gap-5 lg:grid-cols-3">
        <DashboardCard title="Client" icon={<CalendarCheck />} items={clientItems} metric="3 active events" />
        <DashboardCard title="Provider" icon={<Store />} items={providerItems} metric="12 booking requests" />
        <DashboardCard title="Admin" icon={<ShieldCheck />} items={adminItems} metric="8 providers pending" />
      </section>
      <section className="section pt-0">
        <div className="grid gap-5 md:grid-cols-3">
          <Metric icon={<Users />} label="Users" value="2,840" />
          <Metric icon={<MessageCircle />} label="Messages" value="18,420" />
          <Metric icon={<BarChart3 />} label="Booking GMV" value="$624K" />
        </div>
      </section>
    </main>
  );
}

function DashboardCard({ title, icon, items, metric }: { title: string; icon: ReactNode; items: string[]; metric: string }) {
  return (
    <article className="rounded-[1.75rem] border border-cyan-100 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-3">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-cyan-50 text-ocean">{icon}</span>
        <div>
          <h2 className="text-2xl font-black">{title}</h2>
          <p className="text-sm font-bold text-emerald">{metric}</p>
        </div>
      </div>
      <div className="mt-6 space-y-3">
        {items.map((item) => (
          <p key={item} className="flex items-center gap-3 rounded-2xl bg-[#f8fffd] p-3 text-sm font-semibold">
            <CheckCircle2 className="text-emerald" size={18} /> {item}
          </p>
        ))}
      </div>
    </article>
  );
}

function Metric({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <article className="rounded-[1.5rem] bg-ink p-6 text-white">
      <div className="text-aqua">{icon}</div>
      <p className="mt-5 text-sm font-bold uppercase tracking-[0.18em] text-cyan-100">{label}</p>
      <p className="mt-2 text-4xl font-black">{value}</p>
    </article>
  );
}
