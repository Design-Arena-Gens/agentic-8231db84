'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import PatientNav from '@/components/PatientNav';
import { useBookingStore } from '@/store/bookingStore';
import { FaCheckCircle } from 'react-icons/fa';

export default function LabBookingSuccess() {
  const router = useRouter();
  const { selectedLab, selectedTests, resetBooking } = useBookingStore();

  useEffect(() => {
    const timer = setTimeout(() => {
      resetBooking();
      router.push('/patient/dashboard');
    }, 8000);

    return () => clearTimeout(timer);
  }, [router, resetBooking]);

  if (!selectedLab) {
    router.push('/patient/dashboard');
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <PatientNav />

      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="card text-center">
          <div className="bg-green-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
            <FaCheckCircle className="text-6xl text-green-500" />
          </div>

          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Lab Test Booked!
          </h1>
          <p className="text-gray-600 mb-8">
            Your lab test booking has been confirmed
          </p>

          <div className="bg-gray-50 rounded-xl p-6 mb-8 text-left">
            <h3 className="font-bold text-gray-800 mb-4">{selectedLab.name}</h3>
            <div className="space-y-2 mb-4">
              {selectedTests.map((test) => (
                <div key={test} className="flex items-center">
                  <FaCheckCircle className="text-green-500 mr-2" />
                  <span className="text-gray-700">{test}</span>
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-600">
              Sample will be collected at your preferred time. Report will be
              ready in {selectedLab.reportTime}.
            </p>
          </div>

          <button
            onClick={() => {
              resetBooking();
              router.push('/patient/dashboard');
            }}
            className="btn-primary w-full"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}
