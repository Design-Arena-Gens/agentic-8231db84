'use client';

import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import PatientNav from '@/components/PatientNav';
import { mockLabs } from '@/data/mockData';
import { useBookingStore } from '@/store/bookingStore';
import {
  FaStar,
  FaMapMarkerAlt,
  FaClock,
  FaHome,
  FaArrowLeft,
  FaCheckCircle,
} from 'react-icons/fa';

export default function LabProfile() {
  const router = useRouter();
  const params = useParams();
  const { setSelectedLab, setSelectedTests, setBookingAmount } = useBookingStore();
  const [selectedTests, setSelectedTestsLocal] = useState<string[]>([]);

  const lab = mockLabs.find((l) => l.id === params.id);

  if (!lab) {
    return <div>Lab not found</div>;
  }

  const handleTestToggle = (testName: string) => {
    setSelectedTestsLocal((prev) =>
      prev.includes(testName)
        ? prev.filter((t) => t !== testName)
        : [...prev, testName]
    );
  };

  const handleBookTests = () => {
    const total = lab.tests
      .filter((test) => selectedTests.includes(test.name))
      .reduce((sum, test) => sum + test.price, 0);

    setSelectedLab(lab);
    setSelectedTests(selectedTests);
    setBookingAmount(total);
    router.push('/patient/lab/booking');
  };

  const totalAmount = lab.tests
    .filter((test) => selectedTests.includes(test.name))
    .reduce((sum, test) => sum + test.price, 0);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <PatientNav />

      <div className="max-w-4xl mx-auto px-4 py-6">
        <button
          onClick={() => router.back()}
          className="mb-4 flex items-center text-gray-600 hover:text-gray-800"
        >
          <FaArrowLeft className="mr-2" />
          Back to Search
        </button>

        {/* Lab Header */}
        <div className="card mb-6">
          <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-6">
            <img
              src={lab.image}
              alt={lab.name}
              className="w-32 h-32 rounded-lg object-cover"
            />
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">{lab.name}</h1>
              <p className="text-gray-600 mb-3">{lab.address}</p>
              <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                <div className="flex items-center text-yellow-500">
                  <FaStar className="mr-1" />
                  <span className="font-bold text-gray-800">{lab.rating}</span>
                  <span className="ml-1">({lab.reviews} reviews)</span>
                </div>
                <div className="flex items-center">
                  <FaClock className="mr-1" />
                  {lab.reportTime}
                </div>
              </div>
              <div className="flex space-x-2">
                {lab.accreditation.map((acc) => (
                  <span
                    key={acc}
                    className="px-3 py-1 bg-green-100 text-green-700 rounded-full font-semibold text-sm"
                  >
                    {acc}
                  </span>
                ))}
                {lab.homeCollection && (
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full font-semibold text-sm flex items-center">
                    <FaHome className="mr-1" />
                    Home Collection
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Available Tests */}
        <div className="card mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Available Tests
          </h2>
          <div className="space-y-3">
            {lab.tests.map((test) => {
              const isSelected = selectedTests.includes(test.name);
              return (
                <div
                  key={test.name}
                  onClick={() => handleTestToggle(test.name)}
                  className={`flex items-center justify-between p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    isSelected
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        isSelected
                          ? 'border-primary-500 bg-primary-500'
                          : 'border-gray-300'
                      }`}
                    >
                      {isSelected && <FaCheckCircle className="text-white" />}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">{test.name}</h3>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-primary-600">
                      ₹{test.price}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Booking Summary */}
        {selectedTests.length > 0 && (
          <div className="card bg-primary-50 border-2 border-primary-500 sticky bottom-24 md:bottom-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">
                  {selectedTests.length} test(s) selected
                </p>
                <p className="text-2xl font-bold text-primary-600">
                  ₹{totalAmount}
                </p>
              </div>
              <button onClick={handleBookTests} className="btn-primary">
                Book Tests
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
