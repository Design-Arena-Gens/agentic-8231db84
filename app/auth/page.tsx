'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { FaGoogle, FaApple, FaArrowLeft } from 'react-icons/fa';

export default function Auth() {
  const router = useRouter();
  const { selectedRole, login } = useAuthStore();
  const [isLogin, setIsLogin] = useState(true);
  const [authMethod, setAuthMethod] = useState<'email' | 'phone'>('email');
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    password: '',
    name: '',
  });

  if (!selectedRole) {
    router.push('/role-selection');
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!isLogin) {
      // Signup flow - go to OTP verification
      router.push('/otp-verification');
    } else {
      // Login flow - directly login (mock)
      const mockUser = {
        id: Math.random().toString(36).substr(2, 9),
        name: formData.name || 'User',
        email: formData.email,
        phone: formData.phone,
        role: selectedRole,
        profileComplete: false,
      };
      login(mockUser);
      router.push('/profile-setup');
    }
  };

  const handleSocialAuth = (provider: string) => {
    // Mock social authentication
    const mockUser = {
      id: Math.random().toString(36).substr(2, 9),
      name: `${provider} User`,
      email: `user@${provider}.com`,
      phone: '',
      role: selectedRole,
      profileComplete: false,
    };
    login(mockUser);
    router.push('/profile-setup');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8">
        <button
          onClick={() => router.back()}
          className="mb-6 flex items-center text-gray-600 hover:text-gray-800"
        >
          <FaArrowLeft className="mr-2" />
          Back
        </button>

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h1>
          <p className="text-gray-600">
            {isLogin ? 'Login' : 'Sign up'} as {selectedRole}
          </p>
        </div>

        {/* Auth Method Tabs */}
        <div className="flex mb-6 bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => setAuthMethod('email')}
            className={`flex-1 py-2 rounded-md font-medium transition-colors ${
              authMethod === 'email'
                ? 'bg-white text-primary-600 shadow'
                : 'text-gray-600'
            }`}
          >
            Email
          </button>
          <button
            onClick={() => setAuthMethod('phone')}
            className={`flex-1 py-2 rounded-md font-medium transition-colors ${
              authMethod === 'phone'
                ? 'bg-white text-primary-600 shadow'
                : 'text-gray-600'
            }`}
          >
            Phone
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <input
              type="text"
              placeholder="Full Name"
              className="input-field"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          )}

          {authMethod === 'email' ? (
            <input
              type="email"
              placeholder="Email Address"
              className="input-field"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          ) : (
            <input
              type="tel"
              placeholder="Phone Number"
              className="input-field"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              required
            />
          )}

          {authMethod === 'email' && (
            <input
              type="password"
              placeholder="Password"
              className="input-field"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
            />
          )}

          {isLogin && (
            <div className="text-right">
              <button
                type="button"
                onClick={() => router.push('/forgot-password')}
                className="text-primary-600 hover:text-primary-700 text-sm"
              >
                Forgot Password?
              </button>
            </div>
          )}

          <button type="submit" className="btn-primary w-full">
            {isLogin ? 'Login' : authMethod === 'phone' ? 'Send OTP' : 'Sign Up'}
          </button>
        </form>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">Or continue with</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <button
            onClick={() => handleSocialAuth('google')}
            className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <FaGoogle className="mr-2 text-red-500" />
            Google
          </button>
          <button
            onClick={() => handleSocialAuth('apple')}
            className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <FaApple className="mr-2" />
            Apple
          </button>
        </div>

        <div className="text-center">
          <p className="text-gray-600">
            {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-primary-600 hover:text-primary-700 font-semibold"
            >
              {isLogin ? 'Sign Up' : 'Login'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
