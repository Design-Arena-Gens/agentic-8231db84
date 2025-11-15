'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { FaArrowLeft } from 'react-icons/fa';

export default function OTPVerification() {
  const router = useRouter();
  const { selectedRole, login } = useAuthStore();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleOTPChange = (index: number, value: string) => {
    if (value.length > 1) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    const otpCode = otp.join('');
    if (otpCode.length === 6) {
      // Mock verification
      const mockUser = {
        id: Math.random().toString(36).substr(2, 9),
        name: 'New User',
        email: 'user@example.com',
        phone: '+91 9876543210',
        role: selectedRole!,
        profileComplete: false,
      };
      login(mockUser);
      router.push('/profile-setup');
    }
  };

  const handleResend = () => {
    alert('OTP resent successfully!');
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
            Verify OTP
          </h1>
          <p className="text-gray-600 mb-4">
            Enter the 6-digit code sent to your phone
          </p>
          <p className="text-primary-600 font-semibold">+91 98765****10</p>
        </div>

        <div className="flex justify-center gap-3 mb-8">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => {
                inputRefs.current[index] = el;
              }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleOTPChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              className="w-12 h-14 text-center text-2xl font-bold border-2 border-gray-300 rounded-lg focus:border-primary-500 focus:outline-none transition-colors"
            />
          ))}
        </div>

        <button
          onClick={handleVerify}
          disabled={otp.some((digit) => !digit)}
          className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Verify OTP
        </button>

        <div className="text-center mt-6">
          <p className="text-gray-600">
            Didn't receive the code?{' '}
            <button
              onClick={handleResend}
              className="text-primary-600 hover:text-primary-700 font-semibold"
            >
              Resend OTP
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
