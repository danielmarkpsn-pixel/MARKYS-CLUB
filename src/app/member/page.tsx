export const dynamic = "force-dynamic";

import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import SignOutButton from "./sign-out-button";

export default async function MemberPage() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims) redirect("/login");

  const email = typeof data.claims.email === "string" ? data.claims.email : "";

  return (
    <main className="member-shell">
      <header className="member-header">
        <Link className="auth-brand" href="/">MARKYS <span>CLUB</span></Link>
        <SignOutButton />
      </header>
      <section className="member-welcome">
        <div className="section-kicker">MEMBERS AREA</div>
        <h1>Bem-vindo ao seu espaço.</h1>
        <p>{email}</p>
        <div className="member-panel">
          <span className="coming-soon">YOUR MEMBERSHIP EXPERIENCE</span>
          <h2>Sua biblioteca está sendo preparada.</h2>
          <p>Em breve, seus artigos, vídeos e recursos exclusivos estarão reunidos aqui.</p>
        </div>
      </section>
    </main>
  );
}
