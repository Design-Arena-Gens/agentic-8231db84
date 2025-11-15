'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import PatientNav from '@/components/PatientNav';
import { mockDoctors, mockLabs, cities, specializations } from '@/data/mockData';
import { FaStar, FaMapMarkerAlt, FaClock, FaFilter } from 'react-icons/fa';

function SearchContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const type = searchParams.get('type') || 'doctor';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedSpecialization, setSelectedSpecialization] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const filteredDoctors = mockDoctors.filter((doctor) => {
    const matchesQuery =
      searchQuery === '' ||
      doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doctor.specialization.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCity =
      selectedCity === '' || doctor.city === selectedCity;
    const matchesSpec =
      selectedSpecialization === '' ||
      doctor.specialization === selectedSpecialization;
    return matchesQuery && matchesCity && matchesSpec;
  });

  const filteredLabs = mockLabs.filter((lab) => {
    const matchesQuery =
      searchQuery === '' ||
      lab.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lab.city.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCity = selectedCity === '' || lab.city === selectedCity;
    return matchesQuery && matchesCity;
  });

  const results = type === 'doctor' ? filteredDoctors : filteredLabs;

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <PatientNav />

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Search Header */}
        <div className="mb-6">
          <div className="flex items-center space-x-2 mb-4">
            <button
              onClick={() => router.push(`/patient/search?type=doctor`)}
              className={`px-6 py-2 rounded-full font-semibold transition-colors ${
                type === 'doctor'
                  ? 'bg-primary-500 text-white'
                  : 'bg-white text-gray-700'
              }`}
            >
              Doctors
            </button>
            <button
              onClick={() => router.push(`/patient/search?type=lab`)}
              className={`px-6 py-2 rounded-full font-semibold transition-colors ${
                type === 'lab'
                  ? 'bg-primary-500 text-white'
                  : 'bg-white text-gray-700'
              }`}
            >
              Labs
            </button>
          </div>

          <div className="flex space-x-2">
            <input
              type="text"
              placeholder={`Search ${type === 'doctor' ? 'doctors' : 'labs'}...`}
              className="input-field flex-1"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="btn-secondary px-4"
            >
              <FaFilter />
            </button>
          </div>

          {/* Filters */}
          {showFilters && (
            <div className="mt-4 card">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    City
                  </label>
                  <select
                    className="input-field"
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                  >
                    <option value="">All Cities</option>
                    {cities.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                </div>

                {type === 'doctor' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Specialization
                    </label>
                    <select
                      className="input-field"
                      value={selectedSpecialization}
                      onChange={(e) => setSelectedSpecialization(e.target.value)}
                    >
                      <option value="">All Specializations</option>
                      {specializations.map((spec) => (
                        <option key={spec} value={spec}>
                          {spec}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="mb-4">
          <p className="text-gray-600">
            <span className="font-semibold">{results.length}</span> results found
          </p>
        </div>

        {/* Results List */}
        <div className="space-y-4">
          {type === 'doctor'
            ? filteredDoctors.map((doctor) => (
                <div
                  key={doctor.id}
                  onClick={() => router.push(`/patient/doctor/${doctor.id}`)}
                  className="card cursor-pointer hover:shadow-xl transition-all"
                >
                  <div className="flex space-x-4">
                    <img
                      src={doctor.image}
                      alt={doctor.name}
                      className="w-24 h-24 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-800 mb-1">
                        {doctor.name}
                      </h3>
                      <p className="text-primary-600 font-semibold mb-2">
                        {doctor.specialization}
                      </p>
                      <p className="text-sm text-gray-600 mb-2">
                        {doctor.qualification} • {doctor.experience} years exp.
                      </p>
                      <div className="flex items-center space-x-4 text-sm">
                        <div className="flex items-center text-yellow-500">
                          <FaStar className="mr-1" />
                          <span className="font-semibold">{doctor.rating}</span>
                          <span className="text-gray-600 ml-1">
                            ({doctor.reviews})
                          </span>
                        </div>
                        <div className="flex items-center text-gray-600">
                          <FaMapMarkerAlt className="mr-1" />
                          {doctor.city}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-primary-600">
                        ₹{doctor.consultationFee}
                      </p>
                      <p className="text-sm text-gray-600">Consultation</p>
                    </div>
                  </div>
                </div>
              ))
            : filteredLabs.map((lab) => (
                <div
                  key={lab.id}
                  onClick={() => router.push(`/patient/lab/${lab.id}`)}
                  className="card cursor-pointer hover:shadow-xl transition-all"
                >
                  <div className="flex space-x-4">
                    <img
                      src={lab.image}
                      alt={lab.name}
                      className="w-24 h-24 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-800 mb-1">
                        {lab.name}
                      </h3>
                      <p className="text-sm text-gray-600 mb-2">{lab.address}</p>
                      <div className="flex items-center space-x-4 text-sm mb-2">
                        <div className="flex items-center text-yellow-500">
                          <FaStar className="mr-1" />
                          <span className="font-semibold">{lab.rating}</span>
                          <span className="text-gray-600 ml-1">
                            ({lab.reviews})
                          </span>
                        </div>
                        <div className="flex items-center text-gray-600">
                          <FaClock className="mr-1" />
                          {lab.reportTime}
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        {lab.accreditation.map((acc) => (
                          <span
                            key={acc}
                            className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full font-semibold"
                          >
                            {acc}
                          </span>
                        ))}
                        {lab.homeCollection && (
                          <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full font-semibold">
                            Home Collection
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
        </div>
      </div>
    </div>
  );
}

export default function Search() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-500"></div></div>}>
      <SearchContent />
    </Suspense>
  );
}
