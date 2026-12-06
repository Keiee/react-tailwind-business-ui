import React, { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Checkbox } from '../components/ui/Checkbox';
import { Input } from '../components/ui/Input';

const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.54-1.14 2.85-2.4 3.72v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.22z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
    />
    <path
      fill="#FBBC05"
      d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
    />
  </svg>
);

export const LoginPage = ({
  brandName = 'Enixer',
  logoSrc = 'https://placehold.co/50x50',
  coverImageSrc = 'https://placehold.co/868x1117',
  quoteText = 'Success is doing ordinary things. The extraordinary thing that can be achieved is by doing ordinary things that are extraordinary.',
  copyrightText = '© Enixer 2024',
  onSubmit,
  onGoogleLogin,
  onForgotPassword,
  onSignUpClick,
  className = '',
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit({ email, password, rememberMe });
    }
  };

  return (
    <div
      className={`grid min-h-screen w-full grid-cols-1 bg-gray-50 lg:grid-cols-2 ${className}`}
    >
      {/* Left Column: Login Form */}
      <div className="flex min-h-screen flex-col justify-between bg-white px-6 py-8 sm:px-10 lg:px-16">
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-8">
          {/* Header */}
          <div className="flex flex-col items-center gap-6 text-center">
            <img
              src={logoSrc}
              alt={`${brandName} logo`}
              className="size-12 rounded-xl object-cover"
            />
            <div className="flex flex-col gap-2">
              <h1 className="text-3xl font-semibold leading-10 tracking-tight text-gray-900 sm:text-4xl">
                Log in to your account
              </h1>
              <p className="text-base font-normal leading-6 text-gray-500">
                Welcome back! Please enter your details.
              </p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-6">
            <div className="flex flex-col gap-5">
              <Input
                label="Email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />

              <Input
                label="Password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
              />
            </div>

            {/* Remember & Forgot Password */}
            <div className="flex items-center justify-between gap-2">
              <Checkbox
                size="sm"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                label="Remember for 30 days"
              />

              <button
                type="button"
                onClick={onForgotPassword}
                className="cursor-pointer rounded-lg text-sm font-semibold leading-5 text-amber-600 transition-colors hover:text-amber-700"
              >
                Forgot password
              </button>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-3">
              <Button type="submit" size="lg" hierarchy="primary" className="w-full">
                Sign in
              </Button>

              <Button
                type="button"
                size="lg"
                hierarchy="secondary-gray"
                iconLeading={<GoogleIcon />}
                onClick={onGoogleLogin}
                className="w-full"
              >
                Sign in with Google
              </Button>
            </div>
          </form>

          {/* Sign up prompt */}
          <div className="mt-6 flex items-center justify-center gap-1 text-sm leading-5 sm:text-base sm:leading-6">
            <span className="text-gray-500">Don’t have an account?</span>
            <button
              type="button"
              onClick={onSignUpClick}
              className="cursor-pointer rounded-lg font-semibold text-amber-600 transition-colors hover:text-amber-700"
            >
              Sign up
            </button>
          </div>
        </div>

        {/* Footer */}
        <footer className="pt-4 text-sm font-normal leading-5 text-gray-500 sm:text-base sm:leading-6">
          {copyrightText}
        </footer>
      </div>

      {/* Right Column: Cover Image & Quote */}
      <div className="relative hidden min-h-screen overflow-hidden bg-gray-900 lg:flex lg:items-center lg:justify-center">
        <img
          src={coverImageSrc}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 size-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gray-950/55"
        />
        <blockquote className="relative z-10 max-w-xl px-12 text-3xl font-medium leading-9 text-white">
          {quoteText}
        </blockquote>
      </div>
    </div>
  );
};

export default LoginPage;
