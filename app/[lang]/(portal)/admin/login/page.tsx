import { LoginForm } from "@/components/portal/LoginForm";

export const metadata = { title: "Superadmin sign in" };

export default function AdminLoginPage() {
  return <LoginForm area="admin" />;
}
