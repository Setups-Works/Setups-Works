import Link from "next/link";
import type { ReactNode } from "react";
import { SideNav, type NavItem } from "@/components/admin/SideNav";
import { requireAdmin } from "@/lib/admin/auth";
import { logoutAction } from "@/lib/admin/actions";
import { getApplications, getEnquiries } from "@/lib/admin/records";
import { getAllPosts } from "@/lib/content/blog";

export default async function PanelLayout({ children }: { children: ReactNode }) {
  await requireAdmin();
  const [enquiries, applications, posts] = await Promise.all([getEnquiries(), getApplications(), getAllPosts()]);
  const items: NavItem[] = [
    { href: "/sw-admin", label: "Dashboard", icon: "home" },
    { href: "/sw-admin/enquiries", label: "Enquiries", icon: "mail", count: enquiries.filter((e) => e.status === "new").length },
    { href: "/sw-admin/applications", label: "Applications", icon: "user", count: applications.filter((a) => a.status === "new").length },
    { href: "/sw-admin/blog", label: "Blog", icon: "pen", count: posts.filter((p) => p.status === "draft").length },
    { href: "/sw-admin/products", label: "Products", icon: "cube" },
    { href: "/sw-admin/apps", label: "Apps", icon: "phone" },
    { href: "/sw-admin/services", label: "Services", icon: "layers" },
    { href: "/sw-admin/projects", label: "Projects", icon: "briefcase" },
    { href: "/sw-admin/roles", label: "Internships", icon: "user" },
    { href: "/sw-admin/media", label: "Media", icon: "image" },
    { href: "/sw-admin/content", label: "Site content", icon: "grid" },
    { href: "/sw-admin/activity", label: "Activity", icon: "clock" },
    { href: "/sw-admin/settings", label: "Settings", icon: "gear" },
  ];
  return (
    <div className="adm-shell">
      <aside className="adm-side">
        <Link href="/sw-admin" className="adm-brand"><b>Setups Works</b><span>Admin</span></Link>
        <SideNav items={items} />
        <div className="adm-side-foot">
          <Link href="/" target="_blank" rel="noreferrer">View site ↗</Link>
          <form action={logoutAction}><button type="submit">Sign out</button></form>
        </div>
      </aside>
      <main className="adm-main">{children}</main>
    </div>
  );
}
