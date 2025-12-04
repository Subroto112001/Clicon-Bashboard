import { LoginForm } from "@/components/login-form";
import {  Store } from "lucide-react";
export default function LoginPage() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="flex w-full max-w-md flex-col  gap-6">
        <a
          href="#"
          className="flex text-xl items-center gap-2 self-center font-medium"
        >
          <div className="bg-primary text-primary-foreground flex size-8 items-center justify-center rounded-md">
            <Store className="size-4" />
          </div>
          Clicon
        </a>
        <LoginForm />
      </div>
    </div>
  );
}
