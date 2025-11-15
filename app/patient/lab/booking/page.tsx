'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import PatientNav from '@/components/PatientNav';
import { useBookingStore } from '@/store/bookingStore';
import { format, addDays } from 'date-fns';
import { FaArrowLeft, FaHome, FaHospital } from 'react-icons/fa';

export default function LabBooking() {
  const router = useRouter();
  const { selectedLab, selectedTests, bookingAmount } = useBookingStore();
  const [collectionType, setCollectionType] = useState<'home' | 'lab'>('home');
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [address, setAddress] = useState('');

  if (!selectedLab || selectedTests.length === 0) {
    router.push('/patient/search?type=lab');
    return null;
  }

  const dates = Array.from({ length: 7 }, (_, i) => addDays(new Date(), i));

  const handleProceedToPayment = () => {
    if (collectionType === 'home' && !address.trim()) {
      alert('Please enter your address');
      return;
    }
    router.push('/patient/lab/payment');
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

        {/* Lab Info */}
        <div className="card mb-6">
          <div className="flex items-center space-x-4">
            <img
              src={selectedLab.image}
              alt={selectedLab.name}
              className="w-16 h-16 rounded-lg"
            />
            <div>
              <h2 className="text-xl font-bold text-gray-800">
                {selectedLab.name}
              </h2>
              <p className="text-gray-600">{selectedLab.address}</p>
            </div>
          </div>
        </div>

        {/* Selected Tests */}
        <div className="card mb-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">
            Selected Tests
          </h3>
          <div className="space-y-2">
            {selectedLab.tests
              .filter((test: { name: string; price: number }) => selectedTests.includes(test.name))
              .map((test: { name: string; price: number }) => (
                <div key={test.name} className="flex justify-between py-2">
                  <span className="text-gray-700">{test.name}</span>
                  <span className="font-semibold text-gray-800">
                    ₹{test.price}
                  </span>
                </div>
              ))}
          </div>
        </div>

        {/* Collection Type */}
        <div className="card mb-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">
            Collection Type
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => setCollectionType('home')}
              className={`p-6 rounded-lg border-2 transition-all ${
                collectionType === 'home'
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <FaHome
                className={`text-4xl mx-auto mb-2 ${
                  collectionType === 'home'
                    ? 'text-primary-600'
                    : 'text-gray-600'
                }`}
              />
              <p
                className={`font-semibold ${
                  collectionType === 'home'
                    ? 'text-primary-600'
                    : 'text-gray-800'
                }`}
              >
                Home Collection
              </p>
              <p className="text-sm text-gray-600 mt-1">Sample collected at home</p>
            </button>

            <button
              onClick={() => setCollectionType('lab')}
              className={`p-6 rounded-lg border-2 transition-all ${
                collectionType === 'lab'
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <FaHospital
                className={`text-4xl mx-auto mb-2 ${
                  collectionType === 'lab' ? 'text-primary-600' : 'text-gray-600'
                }`}
              />
              <p
                className={`font-semibold ${
                  collectionType === 'lab' ? 'text-primary-600' : 'text-gray-800'
                }`}
              >
                Visit Lab
              </p>
              <p className="text-sm text-gray-600 mt-1">Visit lab center</p>
            </button>
          </div>
        </div>

        {/* Address (if home collection) */}
        {collectionType === 'home' && (
          <div className="card mb-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">
              Collection Address
            </h3>
            <textarea
              placeholder="Enter your complete address"
              className="input-field h-24 resize-none"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>
        )}

        {/* Date Selection */}
        <div className="card mb-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">
            Select Date
          </h3>
          <div className="grid grid-cols-7 gap-2">
            {dates.map((date) => {
              const isActive =
                format(date, 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd');
              return (
                <button
                  key={date.toString()}
                  onClick={() => setSelectedDate(date)}
                  className={`p-3 rounded-lg text-center transition-all ${
                    isActive
                      ? 'bg-primary-500 text-white'
                      : 'bg-white border border-gray-300 text-gray-800 hover:border-primary-500'
                  }`}
                >
                  <div className="text-xs font-medium">
                    {format(date, 'EEE')}
                  </div>
                  <div className="text-lg font-bold">{format(date, 'd')}</div>
                  <div className="text-xs">{format(date, 'MMM')}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Total & Continue */}
        <div className="card bg-primary-50 border-2 border-primary-500">
          <div className="flex items-center justify-between mb-4">
            <span className="text-gray-700 font-semibold">Total Amount:</span>
            <span className="text-3xl font-bold text-primary-600">
              ₹{bookingAmount}
            </span>
          </div>
          <button
            onClick={handleProceedToPayment}
            className="btn-primary w-full"
          >
            Proceed to Payment
          </button>
        </div>
      </div>
    </div>
  );
}
