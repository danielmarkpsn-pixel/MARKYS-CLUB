"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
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
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/callback?next=/auth/update-password`,
      });
      if (resetError) throw resetError;
      setMessage("Se o endereço estiver cadastrado, você receberá um link para redefinir sua senha.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Não foi possível enviar o e-mail.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-shell">
      <section className="auth-card">
        <Link className="auth-brand" href="/">MARKYS <span>CLUB</span></Link>
        <div className="section-kicker">ACCOUNT RECOVERY</div>
        <h1>Recupere seu acesso.</h1>
        <p className="auth-intro">Informe seu e-mail para receber as instruções de redefinição de senha.</p>
        <form className="auth-form" onSubmit={handleSubmit}>
          <label>E-mail
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" required />
          </label>
          {error && <p className="auth-error" role="alert">{error}</p>}
          {message && <p className="auth-message" role="status">{message}</p>}
          <button className="button auth-submit" type="submit" disabled={loading}>{loading ? "Enviando..." : "Enviar instruções"}</button>
        </form>
        <Link className="auth-back" href="/login">← Voltar para entrar</Link>
      </section>
    </main>
  );
}
