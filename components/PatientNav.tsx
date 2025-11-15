'use client';

import { useRouter, usePathname } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { FaHome, FaSearch, FaCalendar, FaUser, FaBars } from 'react-icons/fa';

export default function PatientNav() {
  const router = useRouter();
  const pathname = usePathname();
  const { user, logout } = useAuthStore();

  const navItems = [
    { icon: FaHome, label: 'Home', path: '/patient/dashboard' },
    { icon: FaSearch, label: 'Search', path: '/patient/search' },
    { icon: FaCalendar, label: 'Bookings', path: '/patient/bookings' },
    { icon: FaUser, label: 'Profile', path: '/patient/profile' },
  ];

  return (
    <>
      {/* Top Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="text-2xl font-bold text-primary-600">AviCure</div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right hidden md:block">
              <p className="text-sm font-semibold text-gray-800">{user?.name}</p>
              <p className="text-xs text-gray-500">{user?.city}</p>
            </div>
            <button
              onClick={() => {
                logout();
                router.push('/role-selection');
              }}
              className="text-sm text-red-600 hover:text-red-700 font-semibold"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 md:hidden">
        <div className="flex justify-around items-center py-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => router.push(item.path)}
                className={`flex flex-col items-center py-2 px-4 ${
                  isActive ? 'text-primary-600' : 'text-gray-600'
                }`}
              >
                <Icon className="text-xl mb-1" />
                <span className="text-xs">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
