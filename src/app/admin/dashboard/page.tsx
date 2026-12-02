import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import AdminDashboardClient from "./AdminDashboardClient";
import { API_BASE_URL, AdminUser } from "@/lib/api";

export const dynamic = "force-dynamic";

const ALLOWED_ADMIN_ROLES = new Set(["superadmin", "editor"]);
const SESSION_COOKIE_NAME = "rj_admin_session";

interface AuthMeResponse {
  success?: boolean;
  data?: {
    admin?: AdminUser;
  };
}

export default async function AdminDashboardPage() {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME)?.value?.trim();

  if (!sessionCookie) {
    redirect("/admin");
  }

  let verifiedAdmin: AdminUser | null = null;

  try {
    const res = await fetch(`${API_BASE_URL}/auth/me`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        Cookie: `${SESSION_COOKIE_NAME}=${sessionCookie}`,
      },
      cache: "no-store",
    });

    if (res.ok) {
      const json = (await res.json()) as AuthMeResponse;
      const admin = json?.data?.admin;
      if (json?.success && admin && ALLOWED_ADMIN_ROLES.has(admin.role)) {
        verifiedAdmin = admin;
      }
    }
  } catch {
    verifiedAdmin = null;
  }

  if (!verifiedAdmin) {
    redirect("/admin");
  }

  return <AdminDashboardClient initialAdmin={verifiedAdmin} />;
}
