'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { cities, specializations } from '@/data/mockData';
import { FaCamera } from 'react-icons/fa';

export default function ProfileSetup() {
  const router = useRouter();
  const { user, updateProfile } = useAuthStore();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    age: '',
    city: '',
    specialization: '',
    hospitalName: '',
    labName: '',
    accreditation: '',
  });

  if (!user) {
    router.push('/role-selection');
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: formData.name,
      age: formData.age ? parseInt(formData.age) : undefined,
      city: formData.city,
      specialization: formData.specialization || undefined,
      hospitalName: formData.hospitalName || undefined,
      labName: formData.labName || undefined,
      accreditation: formData.accreditation ? formData.accreditation.split(',').map(s => s.trim()) : undefined,
      profileComplete: true,
    });
    router.push(`/${user.role}/dashboard`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Complete Your Profile
          </h1>
          <p className="text-gray-600">
            Help us personalize your experience
          </p>
        </div>

        {/* Avatar Upload */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center">
              <FaCamera className="text-3xl text-gray-400" />
            </div>
            <button className="absolute bottom-0 right-0 bg-primary-500 text-white p-2 rounded-full hover:bg-primary-600">
              <FaCamera />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name *
              </label>
              <input
                type="text"
                className="input-field"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>

            {user.role === 'patient' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Age *
                </label>
                <input
                  type="number"
                  className="input-field"
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                  required
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                City *
              </label>
              <select
                className="input-field"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                required
              >
                <option value="">Select City</option>
                {cities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            {user.role === 'doctor' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Specialization *
                  </label>
                  <select
                    className="input-field"
                    value={formData.specialization}
                    onChange={(e) =>
                      setFormData({ ...formData, specialization: e.target.value })
                    }
                    required
                  >
                    <option value="">Select Specialization</option>
                    {specializations.map((spec) => (
                      <option key={spec} value={spec}>
                        {spec}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Hospital Name *
                  </label>
                  <input
                    type="text"
                    className="input-field"
                    value={formData.hospitalName}
                    onChange={(e) =>
                      setFormData({ ...formData, hospitalName: e.target.value })
                    }
                    required
                  />
                </div>
              </>
            )}

            {user.role === 'lab' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Lab Name *
                  </label>
                  <input
                    type="text"
                    className="input-field"
                    value={formData.labName}
                    onChange={(e) =>
                      setFormData({ ...formData, labName: e.target.value })
                    }
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Accreditation
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., NABL, CAP"
                    className="input-field"
                    value={formData.accreditation}
                    onChange={(e) =>
                      setFormData({ ...formData, accreditation: e.target.value })
                    }
                  />
                </div>
              </>
            )}

            {user.role === 'hospital' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Hospital Name *
                </label>
                <input
                  type="text"
                  className="input-field"
                  value={formData.hospitalName}
                  onChange={(e) =>
                    setFormData({ ...formData, hospitalName: e.target.value })
                  }
                  required
                />
              </div>
            )}
          </div>

          {user.role === 'patient' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Upload Previous Prescriptions (Optional)
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary-500 transition-colors cursor-pointer">
                <input type="file" multiple className="hidden" id="prescriptions" />
                <label htmlFor="prescriptions" className="cursor-pointer">
                  <div className="text-gray-600">
                    <p className="font-semibold mb-2">Click to upload files</p>
                    <p className="text-sm">PDF, JPG, PNG (Max 5MB each)</p>
                  </div>
                </label>
              </div>
            </div>
          )}

          <button type="submit" className="btn-primary w-full text-lg">
            Complete Setup
          </button>
        </form>
      </div>
    </div>
  );
}
