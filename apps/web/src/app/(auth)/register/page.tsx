'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useSignup } from '@/features/auth';
import Input from '@/app/components/Input/Input';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '@/app/components/LanguageSwitcher/LanguageSwitcher';
import { EyeIcon, EyeOffIcon } from 'lucide-react';

export default function RegisterPage() {
  const router = useRouter();
  const signupMutation = useSignup();
  const { t } = useTranslation();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    fullName: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [apiError, setApiError] = useState('');

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.email) {
      newErrors.email = t('register.emailRequired') || 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = t('register.emailInvalid') || 'Email is invalid';
    }

    if (!formData.password) {
      newErrors.password = t('register.passwordRequired') || 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = t('register.passwordLength') || 'Password must be at least 8 characters';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword =
        t('register.confirmPasswordRequired') || 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = t('register.passwordsDontMatch') || 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError('');

    if (!validateForm()) return;

    try {
      await signupMutation.mutateAsync({
        email: formData.email,
        password: formData.password,
        name: formData.fullName || undefined,
      });
      // Signup succeeds - backend sends verification email
      router.push('/login?registered=1');
    } catch (error: unknown) {
      const err = error as { message?: string; response?: { data?: { message?: string } } };
      setApiError(
        err?.response?.data?.message ||
          err?.message ||
          t('register.registrationFailed') ||
          'Registration failed'
      );
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-secondary-50 py-12 px-4 sm:px-6 lg:px-8">
      {/* Language switcher - top right */}
      <div className="absolute top-4 right-4">
        <LanguageSwitcher className="px-4 py-2 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow" />
      </div>

      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            {t('register.title')}
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            {t('register.title') === 'Create Account'
              ? 'Create your account and get started'
              : 'Crea tu cuenta y comienza'}
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm space-y-4">
            <Input
              label={t('register.name') || 'Full Name'}
              name="fullName"
              type="text"
              value={formData.fullName}
              onChange={handleChange}
              error={errors.fullName}
              placeholder={t('register.name') === 'Full Name' ? 'John Doe' : 'Juan Pérez'}
            />

            <Input
              label={t('register.email')}
              name="email"
              type="email"
              autoComplete="email"
              required
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
              placeholder="you@example.com"
            />

            <div>
              <Input
                label={t('register.password')}
                name="password"
                type={showPassword ? 'text' : 'password'}
                required
                value={formData.password}
                onChange={handleChange}
                error={errors.password}
                placeholder="••••••••"
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? (
                  <EyeIcon className="w-4 h-4" />
                ) : (
                  <EyeOffIcon className="w-4 h-4" />
                )}
              </button>
            </div>

            <div>
              <Input
                label={t('register.confirmPassword')}
                name="confirmPassword"
                type={showConfirmPassword ? 'text' : 'password'}
                required
                value={formData.confirmPassword}
                onChange={handleChange}
                error={errors.confirmPassword}
                placeholder="••••••••"
              />
              <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                {showConfirmPassword ? (
                  <EyeIcon className="w-4 h-4" />
                ) : (
                  <EyeOffIcon className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {apiError && (
            <div className="rounded-md bg-red-50 p-4">
              <div className="flex">
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-red-800">{apiError}</h3>
                </div>
              </div>
            </div>
          )}

          <div>
            <button
              type="submit"
              disabled={signupMutation.isPending}
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {signupMutation.isPending
                ? t('common.loading') || 'Creating account...'
                : t('register.createAccount') || 'Create Account'}
            </button>
          </div>

          <div className="text-center">
            <p className="text-sm text-gray-600">
              {t('register.haveAccount')}{' '}
              <Link href="/login" className="font-medium text-primary-600 hover:text-primary-500">
                {t('register.signIn')}
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
