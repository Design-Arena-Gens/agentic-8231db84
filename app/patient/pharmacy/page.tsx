'use client';

import PatientNav from '@/components/PatientNav';
import { FaPills, FaSearch, FaShoppingCart } from 'react-icons/fa';

export default function Pharmacy() {
  const medicines = [
    { name: 'Paracetamol 500mg', price: 20, stock: 'In Stock' },
    { name: 'Ibuprofen 400mg', price: 35, stock: 'In Stock' },
    { name: 'Amoxicillin 250mg', price: 80, stock: 'Prescription Required' },
    { name: 'Vitamin D3', price: 150, stock: 'In Stock' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <PatientNav />

      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-2xl p-6 mb-6">
          <FaPills className="text-5xl mb-3" />
          <h1 className="text-3xl font-bold mb-2">Online Pharmacy</h1>
          <p className="text-lg">Order medicines & get home delivery</p>
        </div>

        <div className="mb-6">
          <div className="relative">
            <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search medicines..."
              className="input-field pl-12"
            />
          </div>
        </div>

        <div className="card mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Popular Medicines
          </h2>
          <div className="space-y-4">
            {medicines.map((medicine, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h3 className="font-bold text-gray-800">{medicine.name}</h3>
                  <p className={`text-sm mt-1 ${
                    medicine.stock === 'In Stock' ? 'text-green-600' : 'text-orange-600'
                  }`}>
                    {medicine.stock}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-primary-600">₹{medicine.price}</p>
                  <button className="btn-primary mt-2">
                    <FaShoppingCart className="inline mr-2" />
                    Add
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card bg-primary-50 border-2 border-primary-500">
          <h3 className="font-bold text-gray-800 mb-2">Upload Prescription</h3>
          <p className="text-gray-600 mb-4">Upload your prescription and we'll prepare your order</p>
          <button className="btn-primary">Upload Now</button>
        </div>
      </div>
    </div>
  );
}
