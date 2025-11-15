'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import PatientNav from '@/components/PatientNav';
import { useBookingStore } from '@/store/bookingStore';
import { format } from 'date-fns';
import {
  FaArrowLeft,
  FaCreditCard,
  FaWallet,
  FaUniversity,
  FaMoneyBillWave,
} from 'react-icons/fa';

export default function Payment() {
  const router = useRouter();
  const {
    selectedDoctor,
    selectedDate,
    selectedSlot,
    bookingAmount,
    resetBooking,
  } = useBookingStore();
  const [paymentMethod, setPaymentMethod] = useState<string>('card');

  if (!selectedDoctor || !selectedDate || !selectedSlot) {
    router.push('/patient/search');
    return null;
  }

  const paymentMethods = [
    { id: 'card', icon: FaCreditCard, label: 'Credit/Debit Card' },
    { id: 'upi', icon: FaWallet, label: 'UPI' },
    { id: 'netbanking', icon: FaUniversity, label: 'Net Banking' },
    { id: 'wallet', icon: FaMoneyBillWave, label: 'Wallet' },
  ];

  const handlePayment = () => {
    // Mock payment processing
    setTimeout(() => {
      router.push('/patient/booking/success');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <PatientNav />

      <div className="max-w-4xl mx-auto px-4 py-6">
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Booking Summary */}
          <div className="md:col-span-2">
            <div className="card mb-6">
              <h2 className="text-lg font-bold text-gray-800 mb-4">
                Booking Summary
              </h2>
              <div className="space-y-4">
                <div className="flex items-center space-x-4 pb-4 border-b">
                  <img
                    src={selectedDoctor.image}
                    alt={selectedDoctor.name}
                    className="w-16 h-16 rounded-lg"
                  />
                  <div>
                    <h3 className="font-bold text-gray-800">
                      {selectedDoctor.name}
                    </h3>
                    <p className="text-primary-600 text-sm">
                      {selectedDoctor.specialization}
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date:</span>
                    <span className="font-semibold text-gray-800">
                      {format(selectedDate, 'EEEE, MMMM d, yyyy')}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Time:</span>
                    <span className="font-semibold text-gray-800">
                      {selectedSlot}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Location:</span>
                    <span className="font-semibold text-gray-800">
                      {selectedDoctor.hospital}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Method Selection */}
            <div className="card">
              <h2 className="text-lg font-bold text-gray-800 mb-4">
                Select Payment Method
              </h2>
              <div className="space-y-3">
                {paymentMethods.map((method) => {
                  const Icon = method.icon;
                  const isActive = paymentMethod === method.id;
                  return (
                    <button
                      key={method.id}
                      onClick={() => setPaymentMethod(method.id)}
                      className={`w-full flex items-center space-x-4 p-4 rounded-lg border-2 transition-all ${
                        isActive
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <Icon
                        className={`text-2xl ${
                          isActive ? 'text-primary-600' : 'text-gray-600'
                        }`}
                      />
                      <span
                        className={`font-semibold ${
                          isActive ? 'text-primary-600' : 'text-gray-800'
                        }`}
                      >
                        {method.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {paymentMethod === 'card' && (
                <div className="mt-6 space-y-4">
                  <input
                    type="text"
                    placeholder="Card Number"
                    className="input-field"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="MM/YY"
                      className="input-field"
                    />
                    <input type="text" placeholder="CVV" className="input-field" />
                  </div>
                  <input
                    type="text"
                    placeholder="Cardholder Name"
                    className="input-field"
                  />
                </div>
              )}

              {paymentMethod === 'upi' && (
                <div className="mt-6">
                  <input
                    type="text"
                    placeholder="Enter UPI ID"
                    className="input-field"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Payment Summary */}
          <div className="md:col-span-1">
            <div className="card sticky top-20">
              <h2 className="text-lg font-bold text-gray-800 mb-4">
                Payment Summary
              </h2>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Consultation Fee</span>
                  <span className="font-semibold text-gray-800">
                    ₹{bookingAmount}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Platform Fee</span>
                  <span className="font-semibold text-gray-800">₹50</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">GST (18%)</span>
                  <span className="font-semibold text-gray-800">
                    ₹{Math.round((bookingAmount + 50) * 0.18)}
                  </span>
                </div>
                <div className="border-t pt-3">
                  <div className="flex justify-between">
                    <span className="font-bold text-gray-800">Total Amount</span>
                    <span className="text-2xl font-bold text-primary-600">
                      ₹{Math.round((bookingAmount + 50) * 1.18)}
                    </span>
                  </div>
                </div>
              </div>
              <button onClick={handlePayment} className="btn-primary w-full">
                Pay Now
              </button>
              <p className="text-xs text-gray-500 text-center mt-4">
                Secured by PayU. Your payment information is safe.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
