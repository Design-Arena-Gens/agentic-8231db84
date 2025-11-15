'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import PatientNav from '@/components/PatientNav';
import { useBookingStore } from '@/store/bookingStore';
import { format } from 'date-fns';
import { FaCheckCircle, FaDownload, FaCalendarPlus } from 'react-icons/fa';

export default function BookingSuccess() {
  const router = useRouter();
  const { selectedDoctor, selectedDate, selectedSlot, bookingAmount, resetBooking } =
    useBookingStore();

  useEffect(() => {
    // Auto redirect after 10 seconds
    const timer = setTimeout(() => {
      resetBooking();
      router.push('/patient/dashboard');
    }, 10000);

    return () => clearTimeout(timer);
  }, [router, resetBooking]);

  if (!selectedDoctor || !selectedDate || !selectedSlot) {
    router.push('/patient/dashboard');
    return null;
  }

  const bookingId = `BK${Date.now().toString().slice(-8)}`;

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <PatientNav />

      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="card text-center">
          <div className="bg-green-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
            <FaCheckCircle className="text-6xl text-green-500" />
          </div>

          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Booking Confirmed!
          </h1>
          <p className="text-gray-600 mb-8">
            Your appointment has been successfully booked
          </p>

          {/* Booking Details */}
          <div className="bg-gray-50 rounded-xl p-6 mb-8 text-left">
            <div className="flex items-center space-x-4 mb-6 pb-6 border-b">
              <img
                src={selectedDoctor.image}
                alt={selectedDoctor.name}
                className="w-16 h-16 rounded-lg"
              />
              <div>
                <h3 className="font-bold text-gray-800 text-lg">
                  {selectedDoctor.name}
                </h3>
                <p className="text-primary-600">{selectedDoctor.specialization}</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Booking ID:</span>
                <span className="font-bold text-gray-800">{bookingId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Date:</span>
                <span className="font-semibold text-gray-800">
                  {format(selectedDate, 'EEEE, MMMM d, yyyy')}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Time:</span>
                <span className="font-semibold text-gray-800">{selectedSlot}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Location:</span>
                <span className="font-semibold text-gray-800">
                  {selectedDoctor.hospital}
                </span>
              </div>
              <div className="flex justify-between pt-3 border-t">
                <span className="text-gray-600">Amount Paid:</span>
                <span className="text-xl font-bold text-green-600">
                  ₹{Math.round((bookingAmount + 50) * 1.18)}
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <button className="flex items-center justify-center space-x-2 btn-secondary">
              <FaDownload />
              <span>Download Receipt</span>
            </button>
            <button className="flex items-center justify-center space-x-2 btn-secondary">
              <FaCalendarPlus />
              <span>Add to Calendar</span>
            </button>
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

          <p className="text-sm text-gray-500 mt-6">
            A confirmation has been sent to your email and SMS
          </p>
        </div>

        {/* Important Instructions */}
        <div className="card mt-6">
          <h3 className="font-bold text-gray-800 mb-3">Important Instructions</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start">
              <span className="text-primary-600 mr-2">•</span>
              Please arrive 15 minutes before your scheduled appointment
            </li>
            <li className="flex items-start">
              <span className="text-primary-600 mr-2">•</span>
              Bring your ID proof and previous medical records if any
            </li>
            <li className="flex items-start">
              <span className="text-primary-600 mr-2">•</span>
              You can reschedule or cancel up to 2 hours before appointment
            </li>
            <li className="flex items-start">
              <span className="text-primary-600 mr-2">•</span>
              For any queries, contact us at support@avicure.com
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
