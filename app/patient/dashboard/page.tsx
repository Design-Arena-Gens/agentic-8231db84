'use client';

import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import PatientNav from '@/components/PatientNav';
import {
  FaUserMd,
  FaFlask,
  FaAmbulance,
  FaPills,
  FaCalendarCheck,
  FaFileAlt,
} from 'react-icons/fa';

export default function PatientDashboard() {
  const router = useRouter();
  const { user } = useAuthStore();

  if (!user) {
    router.push('/role-selection');
    return null;
  }

  const quickActions = [
    {
      icon: FaUserMd,
      title: 'Book Doctor',
      subtitle: 'Consult specialists',
      color: 'bg-blue-500',
      path: '/patient/search?type=doctor',
    },
    {
      icon: FaFlask,
      title: 'Book Lab Test',
      subtitle: 'Home sample collection',
      color: 'bg-purple-500',
      path: '/patient/search?type=lab',
    },
    {
      icon: FaAmbulance,
      title: 'Emergency',
      subtitle: '24/7 available',
      color: 'bg-red-500',
      path: '/patient/emergency',
    },
    {
      icon: FaPills,
      title: 'Pharmacy',
      subtitle: 'Order medicines',
      color: 'bg-green-500',
      path: '/patient/pharmacy',
    },
  ];

  const recentActivity = [
    {
      icon: FaCalendarCheck,
      title: 'Upcoming Appointment',
      subtitle: 'Dr. Rajesh Kumar - Tomorrow 10:00 AM',
      color: 'text-blue-600',
    },
    {
      icon: FaFileAlt,
      title: 'Lab Report Ready',
      subtitle: 'Complete Blood Count - View Report',
      color: 'text-purple-600',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <PatientNav />

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl p-6 text-white mb-6">
          <h1 className="text-2xl font-bold mb-2">
            Welcome back, {user.name?.split(' ')[0]}! 👋
          </h1>
          <p className="opacity-90">How can we help you today?</p>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <button
                  key={index}
                  onClick={() => router.push(action.path)}
                  className="card text-center hover:scale-105 transform transition-all"
                >
                  <div className={`${action.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3`}>
                    <Icon className="text-2xl text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-1">
                    {action.title}
                  </h3>
                  <p className="text-xs text-gray-600">{action.subtitle}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Recent Activity
          </h2>
          <div className="space-y-3">
            {recentActivity.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="card flex items-center space-x-4 cursor-pointer"
                >
                  <Icon className={`text-3xl ${item.color}`} />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">{item.title}</h3>
                    <p className="text-sm text-gray-600">{item.subtitle}</p>
                  </div>
                  <button className="text-primary-600 hover:text-primary-700 font-semibold">
                    View
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Health Tips */}
        <div className="card bg-gradient-to-r from-green-50 to-blue-50 border-l-4 border-green-500">
          <h3 className="font-bold text-gray-800 mb-2">💡 Health Tip of the Day</h3>
          <p className="text-gray-700">
            Stay hydrated! Drink at least 8 glasses of water daily to maintain
            optimal health and boost your immune system.
          </p>
        </div>
      </div>
    </div>
  );
}
