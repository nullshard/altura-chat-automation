'use client';

import React, { useState, ChangeEvent, FormEvent } from 'react';

export interface BillingFormData {
  company: string;
  billingAddress: string;
  billingTaxId: string;
}

interface BillingFormProps {
  onSuccess?: () => void;
  onCancel?: () => void;
}

export default function BillingInfoForm({
  onSuccess = () => {},
  onCancel = () => {},
}: BillingFormProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<BillingFormData>({
    company: '',
    billingAddress: '',
    billingTaxId: '',
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      console.log('Submitting Billing Data:', formData);
      // API Integration point: await fetch('/api/billing', { method: 'POST', body: JSON.stringify(formData) });
      alert('Billing information updated!');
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
        {/* Company Row */}
        <div className="border border-gray-200 px-4 py-2 rounded-xl">
          <div className="flex flex-col gap-1">
            <label className="text-base font-medium text-gray-800">Company</label>
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
              className="border border-green-400 rounded-lg px-2.5 py-1.5 outline-none focus:ring-2 focus:ring-green-100 transition-all"
            />
          </div>
        </div>

        {/* Billing Address Row */}
        <div className="border border-gray-200 px-4 py-2 rounded-xl">
          <div className="flex flex-col gap-1">
            <label className="text-base font-medium text-gray-800">Billing Address</label>
            <input
              type="text"
              name="billingAddress"
              value={formData.billingAddress}
              onChange={handleChange}
              className="border border-green-400 rounded-lg px-2.5 py-1.5 outline-none focus:ring-2 focus:ring-green-100 transition-all"
            />
          </div>
        </div>

        {/* Billing Tax ID Row */}
        <div className="border border-gray-200 px-4 py-2 rounded-xl">
          <div className="flex flex-col gap-1">
            <label className="text-base font-medium text-gray-800">Billing Tax ID</label>
            <input
              type="text"
              name="billingTaxId"
              value={formData.billingTaxId}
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
