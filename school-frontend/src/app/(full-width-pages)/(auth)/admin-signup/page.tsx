import LayoutAuth from "@/components/layout/admin/LayoutAuth";
import AuthCard from "@/components/layout/admin/AuthCard";
import SignupForm from "@/form/AdminSignupForm";

export default function SignupPage() {
  return (
    <LayoutAuth>
      <AuthCard title="Admin Signup">
        <SignupForm />
      </AuthCard>
    </LayoutAuth>
  );
}
