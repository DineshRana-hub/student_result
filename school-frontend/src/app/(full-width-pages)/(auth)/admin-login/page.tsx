import LayoutAuth from "@/components/layout/admin/LayoutAuth";
import AuthCard from "@/components/layout/admin/AuthCard";
import LoginForm from "@/form/AdminLoginForm";

export default function LoginPage() {
  return (
    <LayoutAuth>
      <AuthCard title="Admin Login">
        <LoginForm />
      </AuthCard>
    </LayoutAuth>
  );
}
