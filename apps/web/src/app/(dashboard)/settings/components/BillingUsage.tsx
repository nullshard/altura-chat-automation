'use client';
import Modal from '@/app/components/Modal/Modal';
import CardBg from './CardBg';
import BillingInfoForm from './BillingForm';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import PaymentInfoForm from './PaymentInfoForm';

export function BillingUsage() {
  const { t } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const usage = 420;
  const total = 2000;
  const percentage = (usage / total) * 100;

  return (
    <CardBg className="space-y-4">
      <div className="mb-4">
        <h2 className="text-xl font-bold text-black font-space-grotesk">Billing Usage</h2>
        <p className="text-sm text-gray-500 font-space-grotesk">
          Manage Your Subscription Plan And Billing Details.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Progress Card */}
        <CardBg className="p-8 flex flex-col justify-center">
          <div className="flex justify-between items-end mb-2">
            <div>
              <p className="text-sm font-semibold text-gray-500">Usage</p>
              <p className="text-3xl font-bold">{usage}</p>
            </div>
            <p className="text-sm text-gray-400 font-medium">/ {total.toLocaleString()}</p>
          </div>

          <div className="w-full bg-gray-100 rounded-full h-3 mb-2">
            <div
              className="bg-[#22C55E] h-3 rounded-full transition-all duration-500"
              style={{ width: `${percentage}%` }}
            />
          </div>

          <div className="flex justify-between text-xs font-bold text-gray-500 uppercase tracking-tight">
            <span>{percentage.toFixed(1)}% used</span>
            <span>{(total - usage).toLocaleString()} Chats Remaining</span>
          </div>
        </CardBg>

        {/* Info Column */}
        <div className="space-y-4 flex flex-col justify-center">
          {/* Card Info */}
          <CardBg className="p-4 flex justify-between items-center flex-1">
            <div className="flex items-center gap-3">
              <div className="w-10 h-6 bg-black rounded flex items-center justify-center text-[8px] text-white">
                CARD
              </div>
              <div>
                <p className="text-xs font-bold">Card 4242</p>
                <p className="text-[10px] text-gray-400 uppercase">expires 12/28</p>
              </div>
            </div>
            <button
              onClick={() => setIsPaymentModalOpen(true)}
              className="text-[#22C55E] text-sm font-semibold hover:underline"
            >
              Update
            </button>
          </CardBg>

          {/* Business Info */}
          <CardBg className="p-4 flex justify-between items-center flex-1">
            <div>
              <p className="text-xs font-bold">Acme Inc.</p>
              <p className="text-[10px] text-gray-400">123 Innovation Drive, Tech Valley</p>
              <p className="text-[10px] text-gray-400">Tax ID: US-123456789</p>
            </div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="text-[#22C55E] text-sm font-semibold hover:underline"
            >
              Edit
            </button>
          </CardBg>
        </div>
      </div>

      <Modal
        header={
          <div className="p-2 py-3">
            <h2 className="text-lg font-space-grotesk font-semibold">
              {t('actions.updateBillingInfo')}
            </h2>
          </div>
        }
        children={<BillingInfoForm />}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      <Modal
        header={
          <div className="p-2 py-3">
            <h2 className="text-lg font-space-grotesk font-semibold">{t('actions.addNewCard')}</h2>
          </div>
        }
        children={<PaymentInfoForm />}
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
      />
    </CardBg>
  );
}
