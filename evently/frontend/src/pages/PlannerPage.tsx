import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Bot, CalendarDays, CheckCircle2, Coins, MapPin, PartyPopper, Sparkles, Users } from "lucide-react";
import type { EventPlan, PlannerInput } from "../types/domain";
import { fallbackPlan } from "../lib/data";
import { generateEventPlan, plannerSchema } from "../lib/planner";

const steps = [
  { name: "Event Type", icon: PartyPopper },
  { name: "Event Date", icon: CalendarDays },
  { name: "Guest Count", icon: Users },
  { name: "Location", icon: MapPin },
  { name: "Budget", icon: Coins },
  { name: "Preferences", icon: Sparkles },
];

export default function PlannerPage() {
  const [plan, setPlan] = useState<EventPlan | null>(fallbackPlan);
  const form = useForm<PlannerInput>({
    resolver: zodResolver(plannerSchema),
    defaultValues: {
      eventType: "Beach wedding",
      eventDate: "",
      guestCount: 80,
      location: "Tulum, Quintana Roo",
      budget: 18000,
      preferences: "Elegant tropical dinner, ocean view, live music, premium cocktails, soft emerald and aqua palette.",
    },
  });

  const mutation = useMutation({
    mutationFn: generateEventPlan,
    onSuccess: setPlan,
  });

  return (
    <main>
      <section className="bg-gradient-to-br from-cyan-100 via-white to-emerald-50">
        <div className="section">
          <p className="eyebrow">AI event planner</p>
          <h1 className="mt-4 max-w-3xl text-5xl font-black">Generate a complete event plan with budget, timeline, checklist, and provider matches.</h1>
        </div>
      </section>

      <section className="section grid gap-8 lg:grid-cols-[420px_1fr]">
        <form className="glass-panel h-fit p-5" onSubmit={form.handleSubmit((values) => mutation.mutate(values))}>
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-aqua to-emerald text-white">
              <Bot />
            </span>
            <div>
              <h2 className="text-2xl font-black">Planning Wizard</h2>
              <p className="text-sm text-slate-500">Six steps, one provider-ready plan.</p>
            </div>
          </div>

          <div className="mt-6 grid gap-3">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.name} className="flex items-center gap-3 rounded-2xl bg-white p-3">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-cyan-50 text-ocean"><Icon size={17} /></span>
                  <span className="text-sm font-bold">{index + 1}. {step.name}</span>
                </div>
              );
            })}
          </div>

          <div className="mt-6 grid gap-4">
            <input className="field" {...form.register("eventType")} placeholder="Event type" />
            <input className="field" {...form.register("eventDate")} type="date" />
            <input className="field" {...form.register("guestCount")} type="number" min={1} placeholder="Guest count" />
            <input className="field" {...form.register("location")} placeholder="Location" />
            <input className="field" {...form.register("budget")} type="number" min={100} placeholder="Budget" />
            <textarea className="field min-h-32" {...form.register("preferences")} placeholder="Preferences" />
          </div>
          {Object.values(form.formState.errors).length > 0 && (
            <p className="mt-4 rounded-2xl bg-rose-50 p-3 text-sm font-semibold text-rose-700">
              {Object.values(form.formState.errors)[0]?.message}
            </p>
          )}
          <button className="primary-button mt-5 w-full" disabled={mutation.isPending}>
            <Sparkles size={18} />
            {mutation.isPending ? "Generating..." : "Generate event plan"}
          </button>
        </form>

        <div className="space-y-5">
          {mutation.isError && (
            <div className="rounded-3xl border border-rose-100 bg-rose-50 p-5 text-sm font-semibold text-rose-700">
              Claude planning failed in this environment. The saved sample plan remains visible so the workflow can still be reviewed.
            </div>
          )}
          {plan && (
            <>
              <article className="rounded-[1.75rem] bg-ink p-6 text-white shadow-glow">
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-aqua">Complete event plan</p>
                <h2 className="mt-4 text-3xl font-black">{plan.summary}</h2>
              </article>
              <div className="grid gap-5 md:grid-cols-2">
                <article className="rounded-[1.5rem] border border-cyan-100 bg-white p-5">
                  <h3 className="text-xl font-black">Budget allocation</h3>
                  <div className="mt-4 space-y-3">
                    {plan.budgetAllocation.map((item) => (
                      <div key={item.item} className="rounded-2xl bg-cyan-50 p-4">
                        <div className="flex justify-between gap-4 font-black">
                          <span>{item.item}</span>
                          <span>${item.amount.toLocaleString()}</span>
                        </div>
                        <p className="mt-2 text-sm text-slate-600">{item.note}</p>
                      </div>
                    ))}
                  </div>
                </article>
                <article className="rounded-[1.5rem] border border-cyan-100 bg-white p-5">
                  <h3 className="text-xl font-black">Checklist</h3>
                  <div className="mt-4 space-y-3">
                    {plan.checklist.map((item) => (
                      <p key={item} className="flex items-center gap-3 text-sm font-semibold"><CheckCircle2 className="text-emerald" size={18} /> {item}</p>
                    ))}
                  </div>
                </article>
              </div>
              <div className="grid gap-5 md:grid-cols-2">
                <article className="rounded-[1.5rem] border border-cyan-100 bg-white p-5">
                  <h3 className="text-xl font-black">Timeline</h3>
                  <div className="mt-4 space-y-3">
                    {plan.timeline.map((item) => (
                      <div key={`${item.time}-${item.task}`} className="rounded-2xl border border-cyan-100 p-4">
                        <p className="font-black text-ocean">{item.time}</p>
                        <p className="text-sm text-slate-600">{item.task}</p>
                      </div>
                    ))}
                  </div>
                </article>
                <article className="rounded-[1.5rem] border border-cyan-100 bg-white p-5">
                  <h3 className="text-xl font-black">Recommended providers</h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {plan.recommendedProviders.map((item) => (
                      <span key={item} className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-bold text-emerald">{item}</span>
                    ))}
                  </div>
                </article>
              </div>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
