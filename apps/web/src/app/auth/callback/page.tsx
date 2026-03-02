'use client';

import { useEffect, useState, useRef } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';

export default function AuthCallbackPage() {
  const router = useRouter();
  const [status, setStatus] = useState('Processing login...');
  const verifyStartedRef = useRef(false);

  useEffect(() => {
    let mounted = true;

    // Function to handle the verification with backend
    const verifySession = async (session: any) => {
      if (verifyStartedRef.current) return;
      verifyStartedRef.current = true; // Lock immediately

      try {
        setStatus('Verifying with backend...');
        const accessToken = session.access_token;
        const apiUrl =
          process.env.NEXT_PUBLIC_API_URL || 'https://1c84-103-72-212-133.ngrok-free.app/api/v1';

        const res = await fetch(`${apiUrl}/auth/supabase`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
          credentials: 'include', // Important for setting cookies
        });

        if (!res.ok) {
          const text = await res.text();
          console.error('Backend error:', text);
          throw new Error('Backend verification failed: ' + text);
        }

        // Successfully verified and cookies set
        // Sign out from Supabase (client-side only) so we don't persist their token
        await supabase.auth.signOut();

        if (mounted) {
          setStatus('Login successful! Redirecting...');
          router.replace('/dashboard');
        }
      } catch (err) {
        console.error(err);
        if (mounted) {
          setStatus('Login failed. Please try again.');
          verifyStartedRef.current = false; // Unlock on error to allow retry if needed
        }
      }
    };

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      console.log('Auth event:', event, session ? 'Session found' : 'No session');

      if (event === 'SIGNED_IN' || event === 'INITIAL_SESSION') {
        if (session) {
          verifySession(session);
        }
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-xl font-semibold mb-2">Logging in</h2>
        <p className="text-gray-500">{status}</p>
      </div>
    </div>
  );
}
