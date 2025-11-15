'use client';

import { useRouter } from 'next/navigation';
import { useAuthStore, UserRole } from '@/store/authStore';
import { FaUserInjured, FaUserMd, FaFlask, FaHospital } from 'react-icons/fa';

export default function RoleSelection() {
  const router = useRouter();
  const setRole = useAuthStore((state) => state.setRole);

  const roles = [
    {
      id: 'patient' as UserRole,
      icon: FaUserInjured,
      title: 'Patient',
      description: 'Book appointments & manage health records',
      color: 'bg-blue-500',
    },
    {
      id: 'doctor' as UserRole,
      icon: FaUserMd,
      title: 'Doctor',
      description: 'Manage appointments & patient consultations',
      color: 'bg-green-500',
    },
    {
      id: 'lab' as UserRole,
      icon: FaFlask,
      title: 'Lab',
      description: 'Manage test bookings & reports',
      color: 'bg-purple-500',
    },
    {
      id: 'hospital' as UserRole,
      icon: FaHospital,
      title: 'Hospital',
      description: 'Manage facility operations & staff',
      color: 'bg-red-500',
    },
  ];

  const handleRoleSelect = (role: UserRole) => {
    setRole(role);
    router.push('/auth');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-primary-700 mb-4">
            Welcome to AviCure
          </h1>
          <p className="text-xl text-gray-600">
            Your Complete Healthcare Solution
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {roles.map((role) => {
            const Icon = role.icon;
            return (
              <button
                key={role.id}
                onClick={() => handleRoleSelect(role.id)}
                className="card hover:scale-105 transform transition-all duration-200 cursor-pointer"
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className={`${role.color} w-20 h-20 rounded-full flex items-center justify-center`}>
                    <Icon className="text-4xl text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">
                      {role.title}
                    </h2>
                    <p className="text-gray-600">{role.description}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
