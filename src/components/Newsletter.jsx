"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { Send } from "lucide-react";
import { Button } from "@heroui/react";
import { newsletterSchema } from "@/lib/validations";

export default function Newsletter() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(newsletterSchema),
  });

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 800));
    toast.success("Successfully subscribed to our newsletter!");
    reset();
  };

  return (
    <section className="bg-secondary py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className="flex flex-col items-center justify-between gap-8 rounded-2xl bg-white/5 p-8 sm:flex-row sm:p-12"
          data-aos="fade-up"
        >
          <div className="text-center sm:text-left">
            <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">
              Subscribe to Our Newsletter
            </h2>
            <p className="mt-2 text-gray-300">
              Get the latest property listings and market insights delivered to your inbox.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="flex w-full max-w-md flex-col gap-3 sm:flex-row">
            <input
              {...register("email")}
              type="email"
              placeholder="Enter your email"
              className="flex-1 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-gray-400 outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
            />
            <Button
              type="submit"
              className="bg-accent text-secondary font-medium px-6 h-auto py-3"
              isDisabled={isSubmitting}
            >
              <Send className="h-4 w-4 mr-2" />
              Subscribe
            </Button>
          </form>
          {errors.email && (
            <p className="text-sm text-primary w-full text-center sm:text-left">{errors.email.message}</p>
          )}
        </div>
      </div>
    </section>
  );
}
