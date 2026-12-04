import type { Metadata } from "next";
import { isAdminAuthenticated, isAdminConfigured } from "@/lib/admin-auth";
import { readAnalytics } from "@/lib/analytics-store";
import { siteConfig } from "@/lib/site-config";
import AdminDashboard from "@/components/AdminDashboard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Panel de Estadísticas",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default async function AdminPage() {
  const authed = await isAdminAuthenticated();
  const initialData = authed ? await readAnalytics() : null;

  return (
    <AdminDashboard
      initialAuthenticated={authed}
      adminConfigured={isAdminConfigured()}
      initialData={initialData}
      siteUrl={siteConfig.siteUrl}
      isDemoMode={siteConfig.isDemoMode}
      businessName={siteConfig.businessName}
    />
  );
}
