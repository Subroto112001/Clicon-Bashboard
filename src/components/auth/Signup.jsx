import { GalleryVerticalEnd, Store } from "lucide-react";

import { SignupForm } from "@/components/signup-form";

export default function SignupPage() {
  return (
    <div className="bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="flex w-full max-w-md flex-col  gap-6">
        <a href="#" className="flex text-xl items-center gap-2 self-center font-medium">
          <div className="bg-primary text-primary-foreground flex size-8 items-center justify-center rounded-md">
            
            <Store className="size-4" />
          </div>
          Clicon
        </a>
        <SignupForm />
      </div>
    </div>
  );
}
