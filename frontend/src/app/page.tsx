import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';

/**
 * Landing Page
 * 
 * Root page that redirects based on authentication status.
 * - Authenticated users → /tasks
 * - Unauthenticated users → /login
 * 
 * This is a Server Component for optimal performance.
 */

async function checkAuth(): Promise<boolean> {
  try {
    const cookieStore = await cookies();
    const hasSession =
      cookieStore.has('auth_session') ||
      cookieStore.has('better-auth.session_token');
    return hasSession;
  } catch {
    return false;
  }
}

export default async function LandingPage() {
  const isAuth = await checkAuth();
  
  if (isAuth) {
    redirect('/tasks');
  } else {
    redirect('/login');
  }
}
