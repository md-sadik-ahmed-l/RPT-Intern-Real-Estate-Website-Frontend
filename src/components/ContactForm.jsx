"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { Button } from "@heroui/react";
import { contactSchema } from "@/lib/validations";

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 1000));
    toast.success("Message sent successfully! We'll get back to you soon.");
    reset();
  };

  const inputClass =
    "w-full rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 px-4 py-3 text-sm text-text dark:text-white outline-none focus:border-primary focus:ring-2 focus:ring-primary/20";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-text dark:text-gray-200">
            Full Name
          </label>
          <input {...register("name")} placeholder="John Doe" className={inputClass} />
          {errors.name && <p className="mt-1 text-sm text-primary">{errors.name.message}</p>}
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-text dark:text-gray-200">
            Email
          </label>
          <input {...register("email")} type="email" placeholder="john@example.com" className={inputClass} />
          {errors.email && <p className="mt-1 text-sm text-primary">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-text dark:text-gray-200">
            Phone (Optional)
          </label>
          <input {...register("phone")} placeholder="+1 (555) 000-0000" className={inputClass} />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-text dark:text-gray-200">
            Subject
          </label>
          <input {...register("subject")} placeholder="Property inquiry" className={inputClass} />
          {errors.subject && <p className="mt-1 text-sm text-primary">{errors.subject.message}</p>}
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-text dark:text-gray-200">
          Message
        </label>
        <textarea
          {...register("message")}
          rows={5}
          placeholder="Tell us how we can help..."
          className={`${inputClass} resize-none`}
        />
        {errors.message && <p className="mt-1 text-sm text-primary">{errors.message.message}</p>}
      </div>

      <Button
        type="submit"
        color="primary"
        className="bg-primary text-white font-medium w-full sm:w-auto px-8"
        isDisabled={isSubmitting}
      >
        {isSubmitting ? "Sending..." : "Send Message"}
      </Button>
    </form>
  );
}
