'use client';

import PatientNav from '@/components/PatientNav';
import { useAuthStore } from '@/store/authStore';
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaEdit } from 'react-icons/fa';

export default function Profile() {
  const { user } = useAuthStore();

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <PatientNav />

      <div className="max-w-4xl mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">My Profile</h1>

        {/* Profile Header */}
        <div className="card mb-6">
          <div className="flex items-center space-x-6">
            <div className="w-24 h-24 bg-primary-500 rounded-full flex items-center justify-center text-white text-4xl font-bold">
              {user.name?.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-800">{user.name}</h2>
              <p className="text-gray-600">{user.role}</p>
            </div>
            <button className="btn-secondary">
              <FaEdit className="mr-2" />
              Edit Profile
            </button>
          </div>
        </div>

        {/* Personal Information */}
        <div className="card mb-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">
            Personal Information
          </h3>
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <FaUser className="text-primary-600 text-xl" />
              <div>
                <p className="text-sm text-gray-600">Full Name</p>
                <p className="font-semibold text-gray-800">{user.name}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <FaEnvelope className="text-primary-600 text-xl" />
              <div>
                <p className="text-sm text-gray-600">Email</p>
                <p className="font-semibold text-gray-800">{user.email}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <FaPhone className="text-primary-600 text-xl" />
              <div>
                <p className="text-sm text-gray-600">Phone</p>
                <p className="font-semibold text-gray-800">{user.phone}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <FaMapMarkerAlt className="text-primary-600 text-xl" />
              <div>
                <p className="text-sm text-gray-600">City</p>
                <p className="font-semibold text-gray-800">{user.city}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Medical History */}
        <div className="card">
          <h3 className="text-lg font-bold text-gray-800 mb-4">
            Medical History
          </h3>
          <p className="text-gray-600">
            Upload and manage your medical records, prescriptions, and reports
          </p>
          <button className="btn-primary mt-4">Upload Documents</button>
        </div>
      </div>
    </div>
  );
}
