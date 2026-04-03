import type { Metadata } from 'next';
import { SignupForm } from '@/components/auth/signup-form';

/**
 * Signup Page
 * 
 * Server Component that renders the signup form.
 * Redirects authenticated users to /tasks via middleware.
 */

export const metadata: Metadata = {
  title: 'Sign Up',
  description: 'Create a new Task Manager account',
};

export default function SignupPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8">
        {/* Logo */}
        <div className="flex justify-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-600">
            <svg
              className="h-7 w-7 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
              />
            </svg>
          </div>
        </div>

        {/* Signup Form */}
        <div className="card">
          <SignupForm />
        </div>
      </div>
    </div>
  );
}
