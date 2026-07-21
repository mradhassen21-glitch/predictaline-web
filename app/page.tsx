"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Activity, ShieldCheck, Wrench, HardHat, Lock, User } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { Role, ROLE_HOME, ROLE_LABELS } from "@/lib/auth";
import RobotCheck from "@/components/RobotCheck";

const ROLE_OPTIONS: { role: Role; icon: typeof ShieldCheck; desc: string }[] = [
  { role: "admin", icon: ShieldCheck, desc: "Gestion des machines, utilisateurs et rapports" },
  { role: "employee", icon: HardHat, desc: "Suivi de l'état des machines en ligne" },
  { role: "technician", icon: Wrench, desc: "Tickets de maintenance assignés" },
];

// roles that require the extra verification step before login
const ROLES_REQUIRING_CHECK: Role[] = ["admin", "technician"];

export default function LoginPage() {
  const router = useRouter();
  const { session, loading, login } = useAuth();
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<Role | null>(null);
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState("");

  // already logged in -> go straight to their dashboard
  useEffect(() => {
    if (!loading && session) {
      router.replace(ROLE_HOME[session.role]);
    }
  }, [loading, session, router]);

  function handleSelectRole(r: Role) {
    setRole(r);
    setVerified(false); // reset verification whenever the role changes
    setError("");
  }

  const needsCheck = role ? ROLES_REQUIRING_CHECK.includes(role) : false;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !password.trim()) {
      setError("Nom et mot de passe requis.");
      return;
    }
    if (!role) {
      setError("Sélectionnez un rôle pour continuer.");
      return;
    }
    if (needsCheck && !verified) {
      setError("Veuillez confirmer que vous n'êtes pas un robot.");
      return;
    }
    setError("");
    login(name.trim(), role);
    router.push(ROLE_HOME[role]);
  }

  if (loading || session) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-bg">
        <p className="font-mono text-xs text-text-muted">Chargement…</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-bg px-4">
      <div className="w-full max-w-md rounded-lg border border-border bg-panel p-8">
        <div className="mb-6 flex items-center gap-2">
          <Activity size={22} className="text-accent" />
          <span className="font-display text-lg font-semibold tracking-tight text-text">PredictaLine</span>
        </div>
        <h1 className="mb-1 font-display text-xl font-semibold text-text">Connexion</h1>
        <p className="mb-6 text-sm text-text-muted">Accédez à la plateforme de maintenance prédictive.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-text-muted">Nom</label>
            <div className="flex items-center gap-2 rounded-md border border-border bg-bg px-3 py-2.5 focus-within:border-accent">
              <User size={15} className="text-text-muted" />
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Votre nom"
                className="w-full bg-transparent text-sm text-text outline-none placeholder:text-text-muted"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-text-muted">Mot de passe</label>
            <div className="flex items-center gap-2 rounded-md border border-border bg-bg px-3 py-2.5 focus-within:border-accent">
              <Lock size={15} className="text-text-muted" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-transparent text-sm text-text outline-none placeholder:text-text-muted"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-medium text-text-muted">Rôle</label>
            <div className="grid grid-cols-1 gap-2">
              {ROLE_OPTIONS.map(({ role: r, icon: Icon, desc }) => {
                const active = role === r;
                return (
                  <button
                    type="button"
                    key={r}
                    onClick={() => handleSelectRole(r)}
                    className={`flex items-center gap-3 rounded-md border px-3 py-2.5 text-left transition-colors ${
                      active ? "border-accent bg-accent-dim/30" : "border-border bg-bg hover:border-border-soft"
                    }`}
                  >
                    <Icon size={18} className={active ? "text-accent" : "text-text-muted"} />
                    <div>
                      <p className="text-sm font-medium text-text">{ROLE_LABELS[r]}</p>
                      <p className="text-xs text-text-muted">{desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {needsCheck && (
            <div>
              <label className="mb-2 block text-xs font-medium text-text-muted">Vérification</label>
              <RobotCheck checked={verified} onVerified={setVerified} />
            </div>
          )}

          {error && (
            <p className="rounded-md border border-critical/40 bg-critical/10 px-3 py-2 text-xs text-critical">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-md bg-accent px-4 py-2.5 font-medium text-bg transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            disabled={needsCheck && !verified}
          >
            Se connecter
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-text-muted">
          Démo — tout nom / mot de passe est accepté
        </p>
      </div>
    </div>
  );
}
