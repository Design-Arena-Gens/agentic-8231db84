'use client';

import PatientNav from '@/components/PatientNav';
import { FaCalendarAlt, FaFlask } from 'react-icons/fa';

export default function Bookings() {
  const appointments = [
    {
      id: 1,
      type: 'doctor',
      doctor: 'Dr. Rajesh Kumar',
      specialization: 'Cardiologist',
      date: 'Tomorrow',
      time: '10:00 AM',
      status: 'upcoming',
    },
    {
      id: 2,
      type: 'doctor',
      doctor: 'Dr. Priya Sharma',
      specialization: 'Dermatologist',
      date: 'Dec 25, 2024',
      time: '02:00 PM',
      status: 'completed',
    },
  ];

  const labTests = [
    {
      id: 1,
      lab: 'PathLabs Diagnostic',
      tests: ['Complete Blood Count', 'Lipid Profile'],
      date: 'Dec 22, 2024',
      status: 'report_ready',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <PatientNav />

      <div className="max-w-7xl mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">My Bookings</h1>

        {/* Doctor Appointments */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
            <FaCalendarAlt className="mr-2 text-primary-600" />
            Doctor Appointments
          </h2>
          <div className="space-y-4">
            {appointments.map((appointment) => (
              <div key={appointment.id} className="card">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">
                      {appointment.doctor}
                    </h3>
                    <p className="text-primary-600 mb-2">
                      {appointment.specialization}
                    </p>
                    <p className="text-gray-600">
                      {appointment.date} • {appointment.time}
                    </p>
                  </div>
                  <span
                    className={`px-4 py-2 rounded-full text-sm font-semibold ${
                      appointment.status === 'upcoming'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {appointment.status === 'upcoming' ? 'Upcoming' : 'Completed'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Lab Tests */}
        <div>
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
            <FaFlask className="mr-2 text-purple-600" />
            Lab Tests
          </h2>
          <div className="space-y-4">
            {labTests.map((test) => (
              <div key={test.id} className="card">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">{test.lab}</h3>
                    <div className="mt-2">
                      {test.tests.map((t) => (
                        <span
                          key={t}
                          className="inline-block bg-purple-50 text-purple-700 px-3 py-1 rounded-full text-sm mr-2 mb-2"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <p className="text-gray-600 mt-2">{test.date}</p>
                  </div>
                  <button className="btn-primary">View Report</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
