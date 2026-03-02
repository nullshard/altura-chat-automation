'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { facebookLogo, googleLogo, logoGreen, microsoftLogo } from '@/app/assets';
import { Eye, EyeOff } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useLogin, useForgotPassword } from '@/features/auth';

const apiUrl =
  process.env.NEXT_PUBLIC_API_URL || 'https://1c84-103-72-212-133.ngrok-free.app/api/v1/api/v1';

const handleGoogleLogin = () => {
  window.location.href = `${apiUrl}/auth/oauth/google`;
};

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loginMutation = useLogin();
  const forgotPasswordMutation = useForgotPassword();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await loginMutation.mutateAsync({ email, password });
      router.replace('/dashboard');
    } catch (err: unknown) {
      setError((err as Error)?.message || 'Login failed');
    }
  };

  const handleForgotPassword = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!email) {
      setError('Enter your email to reset password');
      return;
    }
    setError(null);
    try {
      await forgotPasswordMutation.mutateAsync({ email });
      setError(null);
      alert('If an account exists, a password reset link has been sent to your email.');
    } catch {
      // Backend always returns success to prevent email enumeration
      alert('If an account exists, a password reset link has been sent to your email.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-6">
      <div className="w-full max-w-4xl">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <Image src={logoGreen} alt="Altura Logo" />
        </div>

        {/* Header */}
        <h1 className="text-center text-2xl font-semibold mb-2 font-space-grotesk">
          Welcome back to Altura Platform
        </h1>
        <p className="text-center text-gray-500 mb-10">Enter your email and password to continue</p>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>
          </div>

          {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

          {/* Options */}
          <div className="flex items-center justify-between mb-6">
            <label className="flex items-center gap-2 text-sm text-gray-600">
              <input type="checkbox" className="rounded border-gray-300" />
              Remember me
            </label>
            <button
              type="button"
              onClick={handleForgotPassword}
              className="text-sm text-gray-800 font-medium hover:underline"
            >
              Forgot Password
            </button>
          </div>

          {/* Sign in button */}
          <button
            type="submit"
            disabled={loginMutation.isPending}
            className="w-full bg-primary-400 hover:bg-primary-500 disabled:opacity-50 text-black font-medium py-3 rounded-lg mb-8 flex items-center justify-center gap-2"
          >
            {loginMutation.isPending ? 'Signing in...' : 'Sign in'} <span>›</span>
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-4 mb-8">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="text-sm text-gray-400">or login with</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        {/* Social logins */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <button
            type="button"
            onClick={handleGoogleLogin}
            className="flex items-center justify-center gap-3 border rounded-lg py-3 hover:bg-gray-50 transition-colors"
          >
            <Image height={20} width={20} src={googleLogo} alt="Google Logo" /> Sign in with Google
          </button>
          <button
            type="button"
            disabled
            className="flex items-center justify-center gap-3 border rounded-lg py-3 opacity-50 cursor-not-allowed"
          >
            <Image height={20} width={20} src={facebookLogo} alt="Facebook Logo" /> Sign in with
            Facebook
          </button>
          <button
            type="button"
            disabled
            className="flex items-center justify-center gap-3 border rounded-lg py-3 opacity-50 cursor-not-allowed"
          >
            <Image height={20} width={20} src={microsoftLogo} alt="Microsoft Logo" /> Sign in with
            Microsoft
          </button>
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500">
          Don&apos;t have an account?{' '}
          <Link href="/register" className="text-black font-medium hover:underline">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}
