'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';

const schema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  email: z.string().email('Enter a valid email'),
  message: z.string().min(10, 'Message should be at least 10 characters'),
});

type FormValues = z.infer<typeof schema>;

type ActionState = { ok?: boolean; error?: string } | undefined;

export function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const [feedback, setFeedback] = React.useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const onSubmit = async (values: FormValues) => {
    setFeedback(null);
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values),
    });
    let data: ActionState;
    try {
      data = await res.json();
    } catch {
      data = { error: 'Unexpected response' };
    }
    if (!res.ok || !data?.ok) {
      setFeedback({ type: 'error', message: data?.error || 'Failed to send. Please try again.' });
      return;
    }
    reset();
    setFeedback({ type: 'success', message: '✅ Message sent successfully!' });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {feedback ? (
        <div
          role="status"
          className={
            feedback.type === 'success'
              ? 'rounded-md border border-emerald-700/40 bg-emerald-900/30 px-3 py-2 text-sm text-emerald-200'
              : 'rounded-md border border-red-700/40 bg-red-900/30 px-3 py-2 text-sm text-red-200'
          }
        >
          {feedback.message}
        </div>
      ) : null}
      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-medium">
          Name
        </label>
        <Input id="name" {...register('name')} aria-invalid={!!errors.name} aria-describedby="name-error" />
        {errors.name && (
          <p id="name-error" className="mt-1 text-sm text-destructive">
            {errors.name.message}
          </p>
        )}
      </div>
      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-medium">
          Email
        </label>
        <Input id="email" type="email" {...register('email')} aria-invalid={!!errors.email} aria-describedby="email-error" />
        {errors.email && (
          <p id="email-error" className="mt-1 text-sm text-destructive">
            {errors.email.message}
          </p>
        )}
      </div>
      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium">
          Message
        </label>
        <Textarea id="message" rows={6} {...register('message')} aria-invalid={!!errors.message} aria-describedby="message-error" />
        {errors.message && (
          <p id="message-error" className="mt-1 text-sm text-destructive">
            {errors.message.message}
          </p>
        )}
      </div>
      <div className="flex items-center gap-3">
        <Button type="submit" disabled={isSubmitting} aria-label="Send message">
          {isSubmitting ? (
            <span className="inline-flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" /> Sending…
            </span>
          ) : (
            'Send'
          )}
        </Button>
      </div>
    </form>
  );
}


