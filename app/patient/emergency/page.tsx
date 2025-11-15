'use client';

import PatientNav from '@/components/PatientNav';
import { FaAmbulance, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

export default function Emergency() {
  const emergencyServices = [
    { name: 'Ambulance', number: '108', color: 'bg-red-500' },
    { name: 'Police', number: '100', color: 'bg-blue-500' },
    { name: 'Fire', number: '101', color: 'bg-orange-500' },
    { name: 'Women Helpline', number: '1091', color: 'bg-pink-500' },
  ];

  const nearbyHospitals = [
    { name: 'City Hospital', distance: '2.3 km', time: '8 mins' },
    { name: 'Metro Emergency Care', distance: '3.1 km', time: '12 mins' },
    { name: 'Central Medical Center', distance: '4.5 km', time: '15 mins' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <PatientNav />

      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="bg-red-500 text-white rounded-2xl p-6 mb-6">
          <FaAmbulance className="text-5xl mb-3" />
          <h1 className="text-3xl font-bold mb-2">Emergency Services</h1>
          <p className="text-lg">24/7 Available</p>
        </div>

        {/* Emergency Numbers */}
        <div className="card mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Emergency Helpline Numbers
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {emergencyServices.map((service) => (
              <a
                key={service.number}
                href={`tel:${service.number}`}
                className={`${service.color} text-white p-6 rounded-xl hover:opacity-90 transition-opacity text-center`}
              >
                <FaPhone className="text-3xl mx-auto mb-2" />
                <h3 className="font-bold text-lg mb-1">{service.name}</h3>
                <p className="text-2xl font-bold">{service.number}</p>
              </a>
            ))}
          </div>
        </div>

        {/* Nearby Hospitals */}
        <div className="card">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Nearby Emergency Hospitals
          </h2>
          <div className="space-y-3">
            {nearbyHospitals.map((hospital, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h3 className="font-bold text-gray-800">{hospital.name}</h3>
                  <div className="flex items-center text-sm text-gray-600 mt-1">
                    <FaMapMarkerAlt className="mr-1" />
                    {hospital.distance} • {hospital.time} away
                  </div>
                </div>
                <button className="btn-primary">Navigate</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
