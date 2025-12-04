import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
 
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
import { api } from "@/lib/axios";

export function OTPForm({ ...props }) {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const { register, handleSubmit, watch, setValue, reset } = useForm({
    defaultValues: {
      emailOrPhone: "",
      otp: "",
    },
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const phoneRegex = /^[0-9]{6,15}$/;

      const payload = { otp: data.otp };

      if (emailRegex.test(data.emailOrPhone)) {
        payload.email = data.emailOrPhone;
      } else if (phoneRegex.test(data.emailOrPhone)) {
        payload.phoneNumber = data.emailOrPhone;
      } else {
        toast.error("Please enter a valid email or phone number!");
        setLoading(false);
        return;
      }

      const res = await api.post("/auth/verify-contact", payload, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      console.log("Server Response:", res.data);
      setLoading(false);

      if (res.data.status === "OK") {
        toast.success("🎉 Verification successful!");
        reset();
        navigate("/signin");
      } else {
        toast.error(res.data.message || "Verification failed!");
      }
    } catch (error) {
      console.error("Error from Verification:", error);
      toast.error("Something went wrong. Please try again!");
      setLoading(false);
    }
  };

  return (
    <Card {...props}>
      <CardHeader className="text-center">
        <CardTitle className="text-xl">Verify Your Contact</CardTitle>
        <CardDescription>
          Enter your email or phone and the 6-digit code we sent.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <FieldGroup>
            {/* Email or Phone Field */}
            <Field>
              <FieldLabel>Email or Phone</FieldLabel>
              <input
                type="text"
                {...register("emailOrPhone")}
                placeholder="Enter email or phone"
                className="w-full rounded-md border px-3 py-2"
                required
              />
            </Field>

            {/* OTP Field */}
            <Field>
              <FieldLabel htmlFor="otp" className="sr-only">
                Verification code
              </FieldLabel>
              <InputOTP
                maxLength={6}
                id="otp"
                required
                value={watch("otp")}
                onChange={(val) => setValue("otp", val)}
              >
                <InputOTPGroup className="gap-2.5 *:data-[slot=input-otp-slot]:rounded-md *:data-[slot=input-otp-slot]:border">
                  <InputOTPSlot index={0} />
                  <InputOTPSlot index={1} />
                  <InputOTPSlot index={2} />
                  <InputOTPSlot index={3} />
                  <InputOTPSlot index={4} />
                  <InputOTPSlot index={5} />
                </InputOTPGroup>
              </InputOTP>
              <FieldDescription className="text-center">
                Enter the 6-digit code sent to your email or phone.
              </FieldDescription>
            </Field>

            {/* Submit Button */}
            <Button type="submit" disabled={loading}>
              {loading ? "Verifying..." : "Verify"}
            </Button>

            {/* Resend link */}
            <FieldDescription className="text-center">
              Didn&apos;t receive the code?{" "}
              <a href="#" className="text-blue-600 underline">
                Resend
              </a>
            </FieldDescription>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
