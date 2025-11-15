'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import PatientNav from '@/components/PatientNav';
import { useBookingStore } from '@/store/bookingStore';
import { timeSlots } from '@/data/mockData';
import { format, addDays } from 'date-fns';
import { FaArrowLeft, FaCalendar, FaClock } from 'react-icons/fa';

export default function SlotSelection() {
  const router = useRouter();
  const { selectedDoctor, setSelectedDate, setSelectedSlot } = useBookingStore();
  const [activeDate, setActiveDate] = useState<Date>(new Date());
  const [activeSlot, setActiveSlot] = useState<string>('');

  if (!selectedDoctor) {
    router.push('/patient/search');
    return null;
  }

  const dates = Array.from({ length: 7 }, (_, i) => addDays(new Date(), i));

  const handleContinue = () => {
    if (activeDate && activeSlot) {
      setSelectedDate(activeDate);
      setSelectedSlot(activeSlot);
      router.push('/patient/booking/payment');
    }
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

        {/* Doctor Info */}
        <div className="card mb-6">
          <div className="flex items-center space-x-4">
            <img
              src={selectedDoctor.image}
              alt={selectedDoctor.name}
              className="w-16 h-16 rounded-lg"
            />
            <div>
              <h2 className="text-xl font-bold text-gray-800">
                {selectedDoctor.name}
              </h2>
              <p className="text-primary-600">{selectedDoctor.specialization}</p>
            </div>
          </div>
        </div>

        {/* Date Selection */}
        <div className="card mb-6">
          <div className="flex items-center mb-4">
            <FaCalendar className="text-primary-600 mr-2" />
            <h3 className="text-lg font-bold text-gray-800">Select Date</h3>
          </div>
          <div className="grid grid-cols-7 gap-2">
            {dates.map((date) => {
              const isActive =
                format(date, 'yyyy-MM-dd') === format(activeDate, 'yyyy-MM-dd');
              return (
                <button
                  key={date.toString()}
                  onClick={() => setActiveDate(date)}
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

        {/* Time Slot Selection */}
        <div className="card mb-6">
          <div className="flex items-center mb-4">
            <FaClock className="text-primary-600 mr-2" />
            <h3 className="text-lg font-bold text-gray-800">Select Time Slot</h3>
          </div>

          {/* Morning */}
          <div className="mb-6">
            <h4 className="font-semibold text-gray-700 mb-3">Morning</h4>
            <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
              {timeSlots.morning.map((slot) => {
                const isActive = activeSlot === slot;
                const isAvailable = Math.random() > 0.3; // Random availability
                return (
                  <button
                    key={slot}
                    onClick={() => isAvailable && setActiveSlot(slot)}
                    disabled={!isAvailable}
                    className={`py-3 rounded-lg font-semibold transition-all ${
                      isActive
                        ? 'bg-primary-500 text-white'
                        : isAvailable
                        ? 'bg-white border border-gray-300 text-gray-800 hover:border-primary-500'
                        : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Afternoon */}
          <div className="mb-6">
            <h4 className="font-semibold text-gray-700 mb-3">Afternoon</h4>
            <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
              {timeSlots.afternoon.map((slot) => {
                const isActive = activeSlot === slot;
                const isAvailable = Math.random() > 0.3;
                return (
                  <button
                    key={slot}
                    onClick={() => isAvailable && setActiveSlot(slot)}
                    disabled={!isAvailable}
                    className={`py-3 rounded-lg font-semibold transition-all ${
                      isActive
                        ? 'bg-primary-500 text-white'
                        : isAvailable
                        ? 'bg-white border border-gray-300 text-gray-800 hover:border-primary-500'
                        : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Evening */}
          <div>
            <h4 className="font-semibold text-gray-700 mb-3">Evening</h4>
            <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
              {timeSlots.evening.map((slot) => {
                const isActive = activeSlot === slot;
                const isAvailable = Math.random() > 0.3;
                return (
                  <button
                    key={slot}
                    onClick={() => isAvailable && setActiveSlot(slot)}
                    disabled={!isAvailable}
                    className={`py-3 rounded-lg font-semibold transition-all ${
                      isActive
                        ? 'bg-primary-500 text-white'
                        : isAvailable
                        ? 'bg-white border border-gray-300 text-gray-800 hover:border-primary-500'
                        : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Continue Button */}
        <button
          onClick={handleContinue}
          disabled={!activeSlot}
          className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Continue to Payment
        </button>
      </div>
    </div>
  );
}
