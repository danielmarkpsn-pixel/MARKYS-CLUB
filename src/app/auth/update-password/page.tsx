"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function UpdatePasswordPage() {
  const router = useRouter();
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
      const { error: updateError } = await supabase.auth.updateUser({ password });
      if (updateError) throw updateError;
      setMessage("Senha atualizada. Você já pode acessar sua conta.");
      window.setTimeout(() => router.push("/member"), 1200);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Não foi possível atualizar a senha.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-shell">
      <section className="auth-card">
        <Link className="auth-brand" href="/">MARKYS <span>CLUB</span></Link>
        <div className="section-kicker">NEW PASSWORD</div>
        <h1>Crie uma nova senha.</h1>
        <p className="auth-intro">Use pelo menos 8 caracteres.</p>
        <form className="auth-form" onSubmit={handleSubmit}>
          <label>Nova senha
            <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="new-password" minLength={8} required />
          </label>
          {error && <p className="auth-error" role="alert">{error}</p>}
          {message && <p className="auth-message" role="status">{message}</p>}
          <button className="button auth-submit" type="submit" disabled={loading}>{loading ? "Salvando..." : "Atualizar senha"}</button>
        </form>
      </section>
    </main>
  );
}
