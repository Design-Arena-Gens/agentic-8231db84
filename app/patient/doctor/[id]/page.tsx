'use client';

import { useRouter, useParams } from 'next/navigation';
import PatientNav from '@/components/PatientNav';
import { mockDoctors } from '@/data/mockData';
import { useBookingStore } from '@/store/bookingStore';
import {
  FaStar,
  FaMapMarkerAlt,
  FaGraduationCap,
  FaBriefcase,
  FaLanguage,
  FaHospital,
  FaArrowLeft,
} from 'react-icons/fa';

export default function DoctorProfile() {
  const router = useRouter();
  const params = useParams();
  const setSelectedDoctor = useBookingStore((state) => state.setSelectedDoctor);
  const setBookingAmount = useBookingStore((state) => state.setBookingAmount);

  const doctor = mockDoctors.find((d) => d.id === params.id);

  if (!doctor) {
    return <div>Doctor not found</div>;
  }

  const handleBookAppointment = () => {
    setSelectedDoctor(doctor);
    setBookingAmount(doctor.consultationFee);
    router.push('/patient/booking/slots');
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
          Back to Search
        </button>

        {/* Doctor Header */}
        <div className="card mb-6">
          <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-6">
            <img
              src={doctor.image}
              alt={doctor.name}
              className="w-32 h-32 rounded-lg object-cover"
            />
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                {doctor.name}
              </h1>
              <p className="text-xl text-primary-600 font-semibold mb-3">
                {doctor.specialization}
              </p>
              <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                <div className="flex items-center text-yellow-500">
                  <FaStar className="mr-1" />
                  <span className="font-bold text-gray-800">{doctor.rating}</span>
                  <span className="ml-1">({doctor.reviews} reviews)</span>
                </div>
                <div className="flex items-center">
                  <FaMapMarkerAlt className="mr-1" />
                  {doctor.city}
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-3xl font-bold text-primary-600">
                    ₹{doctor.consultationFee}
                  </p>
                  <p className="text-sm text-gray-600">Consultation Fee</p>
                </div>
                <button
                  onClick={handleBookAppointment}
                  className="btn-primary"
                >
                  Book Appointment
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* About */}
        <div className="card mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">About</h2>
          <p className="text-gray-700">{doctor.bio}</p>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Qualification */}
          <div className="card">
            <div className="flex items-start space-x-3">
              <FaGraduationCap className="text-2xl text-primary-600 mt-1" />
              <div>
                <h3 className="font-bold text-gray-800 mb-1">Qualification</h3>
                <p className="text-gray-700">{doctor.qualification}</p>
              </div>
            </div>
          </div>

          {/* Experience */}
          <div className="card">
            <div className="flex items-start space-x-3">
              <FaBriefcase className="text-2xl text-primary-600 mt-1" />
              <div>
                <h3 className="font-bold text-gray-800 mb-1">Experience</h3>
                <p className="text-gray-700">{doctor.experience} years</p>
              </div>
            </div>
          </div>

          {/* Languages */}
          <div className="card">
            <div className="flex items-start space-x-3">
              <FaLanguage className="text-2xl text-primary-600 mt-1" />
              <div>
                <h3 className="font-bold text-gray-800 mb-1">Languages</h3>
                <p className="text-gray-700">{doctor.languages.join(', ')}</p>
              </div>
            </div>
          </div>

          {/* Hospital */}
          <div className="card">
            <div className="flex items-start space-x-3">
              <FaHospital className="text-2xl text-primary-600 mt-1" />
              <div>
                <h3 className="font-bold text-gray-800 mb-1">Hospital</h3>
                <p className="text-gray-700">{doctor.hospital}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Availability */}
        <div className="card mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Availability</h2>
          <div className="flex flex-wrap gap-2">
            {doctor.availability.map((day) => (
              <span
                key={day}
                className="px-4 py-2 bg-green-100 text-green-700 rounded-full font-semibold"
              >
                {day}
              </span>
            ))}
          </div>
        </div>

        {/* Reviews Section */}
        <div className="card">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Patient Reviews
          </h2>
          <div className="space-y-4">
            {[1, 2, 3].map((_, index) => (
              <div key={index} className="border-b border-gray-200 pb-4 last:border-0">
                <div className="flex items-center mb-2">
                  <div className="flex text-yellow-500 mr-2">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} />
                    ))}
                  </div>
                  <span className="font-semibold text-gray-800">
                    Patient {index + 1}
                  </span>
                </div>
                <p className="text-gray-700">
                  Excellent doctor with great expertise. Very patient and thorough
                  in explaining the treatment plan.
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
