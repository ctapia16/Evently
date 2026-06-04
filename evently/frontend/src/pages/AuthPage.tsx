import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { LockKeyhole, Mail, UserPlus } from "lucide-react";
import { supabase } from "../lib/supabase";

const authSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).optional(),
  role: z.enum(["client", "provider", "admin"]).default("client"),
});

type AuthValues = z.infer<typeof authSchema>;

type Props = {
  mode: "login" | "register" | "forgot";
};

export default function AuthPage({ mode }: Props) {
  const navigate = useNavigate();
  const form = useForm<AuthValues>({ resolver: zodResolver(authSchema), defaultValues: { role: "client" } });

  async function submit(values: AuthValues) {
    if (!supabase) {
      navigate("/dashboard");
      return;
    }

    if (mode === "forgot") {
      await supabase.auth.resetPasswordForEmail(values.email);
      navigate("/login");
      return;
    }

    if (mode === "register") {
      await supabase.auth.signUp({
        email: values.email,
        password: values.password ?? "",
        options: { data: { role: values.role } },
      });
      navigate("/dashboard");
      return;
    }

    await supabase.auth.signInWithPassword({ email: values.email, password: values.password ?? "" });
    navigate("/dashboard");
  }

  const title = mode === "login" ? "Login" : mode === "register" ? "Create your account" : "Reset password";

  return (
    <main className="grid min-h-[calc(100vh-73px)] place-items-center bg-gradient-to-br from-cyan-100 via-white to-emerald-50 px-4 py-12">
      <form onSubmit={form.handleSubmit(submit)} className="glass-panel w-full max-w-md p-6">
        <div className="grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-aqua to-emerald text-white">
          {mode === "register" ? <UserPlus /> : <LockKeyhole />}
        </div>
        <h1 className="mt-5 text-3xl font-black">{title}</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">Use Supabase Auth to access Evently as a client, provider, or admin.</p>
        <div className="mt-6 grid gap-4">
          <label className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input className="field pl-11" {...form.register("email")} type="email" placeholder="Email" />
          </label>
          {mode !== "forgot" && <input className="field" {...form.register("password")} type="password" placeholder="Password" />}
          {mode === "register" && (
            <select className="field" {...form.register("role")}>
              <option value="client">Client</option>
              <option value="provider">Provider</option>
              <option value="admin">Admin</option>
            </select>
          )}
        </div>
        <button className="primary-button mt-5 w-full">{mode === "forgot" ? "Send reset link" : title}</button>
        <div className="mt-5 flex justify-between text-sm font-semibold text-ocean">
          <Link to={mode === "register" ? "/login" : "/register"}>{mode === "register" ? "Have an account?" : "Create account"}</Link>
          <Link to="/forgot-password">Forgot password?</Link>
        </div>
      </form>
    </main>
  );
}
