import Link from "next/link";
import { Logo } from "@/components/logo";
import { LoginForm } from "@/components/login-form";

export const metadata = {
  title: "Sign In",
};

export default function LoginPage() {
  return (
    <div className="dot-grid flex min-h-screen flex-col">
      <header className="flex items-center justify-between px-6 py-5">
        <Logo />
        <Link href="/" className="text-sm text-secondary hover:text-primary">
          Back to home
        </Link>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 pb-16">
        <LoginForm />
      </main>
    </div>
  );
}
