'use client';

import { useRouter } from 'next/navigation';
import PatientNav from '@/components/PatientNav';
import { useBookingStore } from '@/store/bookingStore';
import { FaArrowLeft, FaCreditCard } from 'react-icons/fa';

export default function LabPayment() {
  const router = useRouter();
  const { selectedLab, selectedTests, bookingAmount } = useBookingStore();

  if (!selectedLab || selectedTests.length === 0) {
    router.push('/patient/search?type=lab');
    return null;
  }

  const handlePayment = () => {
    setTimeout(() => {
      router.push('/patient/lab/success');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <PatientNav />

      <div className="max-w-2xl mx-auto px-4 py-6">
        <button
          onClick={() => router.back()}
          className="mb-4 flex items-center text-gray-600 hover:text-gray-800"
        >
          <FaArrowLeft className="mr-2" />
          Back
        </button>

        <h1 className="text-2xl font-bold text-gray-800 mb-6">
          Complete Payment
        </h1>

        <div className="card mb-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Payment Summary</h2>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Test Charges</span>
              <span className="font-semibold text-gray-800">₹{bookingAmount}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Collection Fee</span>
              <span className="font-semibold text-gray-800">₹100</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">GST (18%)</span>
              <span className="font-semibold text-gray-800">
                ₹{Math.round((bookingAmount + 100) * 0.18)}
              </span>
            </div>
            <div className="border-t pt-3">
              <div className="flex justify-between">
                <span className="font-bold text-gray-800">Total Amount</span>
                <span className="text-2xl font-bold text-primary-600">
                  ₹{Math.round((bookingAmount + 100) * 1.18)}
                </span>
              </div>
            </div>
          </div>
        </div>

        <button onClick={handlePayment} className="btn-primary w-full">
          <FaCreditCard className="inline mr-2" />
          Pay Now
        </button>
      </div>
    </div>
  );
}
