"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [nextPath, setNextPath] = useState("/member");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("mode") === "signup") setMode("signup");
    const next = params.get("next");
    if (next?.startsWith("/") && !next.startsWith("//")) setNextPath(next);
  }, []);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");

    try {
      const supabase = createClient();

      if (mode === "signup") {
        const { data, error: authError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { display_name: name.trim(), locale: "pt" },
            emailRedirectTo: `${window.location.origin}/auth/callback?next=/member`,
          },
        });
        if (authError) throw authError;
        if (data.session) {
          router.push("/member");
          router.refresh();
        } else {
          setMessage("Cadastro iniciado. Confira seu e-mail para confirmar a conta.");
        }
      } else {
        const { error: authError } = await supabase.auth.signInWithPassword({ email, password });
        if (authError) throw authError;
        router.push(nextPath);
        router.refresh();
      }
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Não foi possível concluir a solicitação.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-shell">
      <section className="auth-card">
        <Link className="auth-brand" href="/">MARKYS <span>CLUB</span></Link>
        <div className="section-kicker">MEMBERS AREA</div>
        <h1>{mode === "login" ? "Bem-vindo de volta." : "Faça parte do clube."}</h1>
        <p className="auth-intro">
          {mode === "login"
            ? "Entre para continuar sua jornada no MARKYS CLUB."
            : "Crie sua conta para acessar sua área de membro."}
        </p>
        <div className="auth-tabs">
          <button type="button" className={mode === "login" ? "active" : ""} onClick={() => setMode("login")}>Entrar</button>
          <button type="button" className={mode === "signup" ? "active" : ""} onClick={() => setMode("signup")}>Criar conta</button>
        </div>
        <form className="auth-form" onSubmit={handleSubmit}>
          {mode === "signup" && (
            <label>Nome
              <input value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" required maxLength={80} />
            </label>
          )}
          <label>E-mail
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" required />
          </label>
          <label>Senha
            <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete={mode === "login" ? "current-password" : "new-password"} minLength={8} required />
          </label>
          {mode === "login" && <Link className="auth-forgot" href="/forgot-password">Esqueci minha senha</Link>}
          {error && <p className="auth-error" role="alert">{error}</p>}
          {message && <p className="auth-message" role="status">{message}</p>}
          <button className="button auth-submit" type="submit" disabled={loading}>
            {loading ? "Aguarde..." : mode === "login" ? "Entrar na minha conta" : "Criar minha conta"}
          </button>
        </form>
        <Link className="auth-back" href="/">← Voltar para o site</Link>
        <p className="auth-legal">EXCLUSIVE CONTENT. UNLIMITED POSSIBILITIES.</p>
      </section>
    </main>
  );
}
