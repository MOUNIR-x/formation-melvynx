"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { addReviewSafeAction } from "./review.action";
import { useFormStatus } from "react-dom";
import { ComponentProps } from "react";
import { useAction } from "next-safe-action/hooks";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { ReviewFormSchema } from "./review.schema";

export const ReviewForm = () => {
  const form = useForm<z.infer<typeof ReviewFormSchema>>({
    resolver: zodResolver(ReviewFormSchema),
    defaultValues: {
      name: "",
      review: "",
    },
  });
  const { executeAsync } = useAction(addReviewSafeAction);

  const router = useRouter();

  async function onSubmit(values: z.infer<typeof ReviewFormSchema>) {
    await executeAsync(values);
    router.refresh();
    form.reset();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input placeholder="Mounir" {...field} />
              </FormControl>
              <FormDescription>The public name for the review</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="review"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Review</FormLabel>
              <FormControl>
                <Textarea placeholder="I love nextjs" {...field} />
              </FormControl>
              <FormDescription>Be honest</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <SubmitButton type="submit">Submit</SubmitButton>
      </form>
    </Form>
  );
};

const SubmitButton = (props: ComponentProps<typeof Button>) => {
  const { pending } = useFormStatus();
  return <Button {...props} disabled={props.disabled || pending} />;
};
