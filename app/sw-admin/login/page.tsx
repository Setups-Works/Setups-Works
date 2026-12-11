import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/LoginForm";
import { configured, isAdmin } from "@/lib/admin/auth";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage({ searchParams }: PageProps<"/sw-admin/login">) {
  if (await isAdmin()) redirect("/sw-admin");
  const { next } = await searchParams;
  return (
    <div className="adm-login">
      <div className="adm-login-card">
        <p className="adm-brand-big"><b>Setups Works</b> Admin</p>
        {configured() ? (
          <LoginForm next={typeof next === "string" ? next : ""} showEmail={Boolean(process.env.ADMIN_EMAIL)} />
        ) : (
          <div className="adm-flash error" role="alert">
            <b>The admin panel is not set up yet.</b>
            <p>Add <code>ADMIN_EMAIL</code>, <code>ADMIN_PASSWORD</code> and a long random <code>ADMIN_SECRET</code> to the server&apos;s environment, for example in <code>.env.local</code>, then restart.</p>
          </div>
        )}
      </div>
    </div>
  );
}
