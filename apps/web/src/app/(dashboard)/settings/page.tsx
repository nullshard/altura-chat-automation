'use client';

import Button from '@/app/components/Buttons';
import { BillingUsage } from './components/BillingUsage';
import { Notifications } from './components/Notifications';
import ProfileCard from './components/ProfileCard';
import OrganizationsCard from './components/OrganizationsCard';
import SubscriptionPricing from './components/Subscription';
import { UsersSettings } from './components/UserSettings';
import Modal from '@/app/components/Modal/Modal';
import UserCreationForm from '../(admin)/admin/components/UserCreationForm';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useOrganizations } from '@/features/organizations';

export default function Page() {
  const { t } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { data: organizations } = useOrganizations();
  const organizationId = organizations?.[0]?.id ?? null;

  return (
    <div className="p-4 bg-[#fafafa] space-y-6">
      <div className="mb-4 font-space-grotesk">
        <h1 className="text-2xl font-black">Settings</h1>
        <p className="text-gray-400">Manage your account settings.</p>
      </div>

      <ProfileCard />
      <OrganizationsCard />
      <UsersSettings organizationId={organizationId} onOpenModal={() => setIsModalOpen(true)} />
      <SubscriptionPricing />
      <BillingUsage />
      {/* <Notifications /> */}

      <div className="ml-auto w-max pb-10">
        <Button className="">Save Changes</Button>
      </div>
      <Modal
        header={
          <div className="p-2 py-3">
            <h2 className="text-lg font-space-grotesk font-semibold">
              {t('actions.createNewUser')}
            </h2>
          </div>
        }
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      >
        <UserCreationForm
          organizations={organizations ?? []}
          initialOrganizationId={organizationId}
          onSuccess={() => setIsModalOpen(false)}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>
    </div>
  );
}
