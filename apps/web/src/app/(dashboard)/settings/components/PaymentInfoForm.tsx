'use client';

import React, { useState, ChangeEvent, FormEvent } from 'react';

export interface PaymentFormData {
  cardNumber: string;
  expires: string;
  cv: string;
  nameOnCard: string;
}

interface PaymentFormProps {
  onSuccess?: () => void;
  onCancel?: () => void;
}

export default function PaymentInfoForm({
  onSuccess = () => {},
  onCancel = () => {},
}: PaymentFormProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<PaymentFormData>({
    cardNumber: '',
    expires: '',
    cv: '',
    nameOnCard: '',
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      console.log('Processing Payment Data:', formData);
      // API Integration point: await fetch('/api/payments', { method: 'POST', body: JSON.stringify(formData) });
      alert('Payment info saved!');
      onSuccess();
    } catch (error) {
      console.error('Submission error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-4 bg-white rounded-xl shadow-sm border border-gray-100 font-manrope">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Card Number Row */}
        <div className="border border-gray-200 px-4 py-2 rounded-xl">
          <div className="flex flex-col gap-1">
            <label className="text-base font-medium text-gray-800">Card Number</label>
            <input
              type="text"
              name="cardNumber"
              placeholder="0000 0000 0000 0000"
              value={formData.cardNumber}
              onChange={handleChange}
              className="border border-green-400 rounded-lg px-2.5 py-1.5 outline-none focus:ring-2 focus:ring-green-100 transition-all"
            />
          </div>
        </div>

        {/* Details Row (Expires & CV) */}
        <div className="grid grid-cols-2 gap-4 border border-gray-200 px-4 py-2 rounded-xl">
          <div className="flex flex-col gap-1">
            <label className="text-base font-medium text-gray-800">Expires</label>
            <input
              type="text"
              name="expires"
              placeholder="MM/YY"
              value={formData.expires}
              onChange={handleChange}
              className="border border-green-400 rounded-lg px-2.5 py-1.5 outline-none focus:ring-2 focus:ring-green-100 transition-all"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-base font-medium text-gray-800">CV</label>
            <input
              type="text"
              name="cv"
              placeholder="123"
              value={formData.cv}
              onChange={handleChange}
              className="border border-green-400 rounded-lg px-2.5 py-1.5 outline-none focus:ring-2 focus:ring-green-100 transition-all"
            />
          </div>
        </div>

        {/* Name on Card Row */}
        <div className="border border-gray-200 px-4 py-2 rounded-xl">
          <div className="flex flex-col gap-1">
            <label className="text-base font-medium text-gray-800">Name on card</label>
            <input
              type="text"
              name="nameOnCard"
              value={formData.nameOnCard}
              onChange={handleChange}
              className="border border-green-400 rounded-lg px-2.5 py-1.5 outline-none focus:ring-2 focus:ring-green-100 transition-all"
            />
          </div>
        </div>

        {/* Action Footer */}
        <div className="flex justify-end items-center gap-3 pt-4">
          <button
            type="button"
            onClick={onCancel}
            className="px-10 py-2 border border-red-400 text-red-500 rounded-lg font-medium hover:bg-red-50 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-12 py-2 bg-primary text-btn-color rounded-lg font-semibold hover:opacity-90 transition-all shadow-md active:scale-95 disabled:opacity-50"
          >
            {loading ? 'Processing...' : 'Done'}
          </button>
        </div>
      </form>
    </div>
  );
}
