'use client';

import { useState, useMemo } from 'react';
import ChannelCard from '../../../components/card/ChannelCard';
import Image from 'next/image';
import { emailIcon, gearIcon2, instagramIcon, messengerIcon, whatsappIcon } from '@/app/assets';
import Link from 'next/link';
import Modal from '@/app/components/Modal/Modal';
import WhatsAppConnectionForm from './WhatsAppForm';
import MessengerConnectionForm from './MessengerForm';
import InstagramConnectionForm from './InstagramForm';
import EmailConnectionForm from './EmailForm';
import {
  useChannels,
  useChannel,
  useCreateChannel,
  useUpdateChannel,
  useDeleteChannel,
} from '@/features/channels';
import type { Channel, ChannelType } from '@/lib/api/channels';

interface ChannelTypes {
  title: string;
  channelType: 'whatsapp' | 'instagram' | 'messenger' | 'email';
  icon?: React.ReactNode;
  modalTitle?: string;
  modalSubTitle?: string;
}

const availableChannel: ChannelTypes[] = [
  {
    title: 'whatsapp',
    channelType: 'whatsapp',
    icon: <Image src={whatsappIcon} alt="WhatsApp Icon" className="w-6 h-6" />,
    modalTitle: 'WhatsApp Credentials',
    modalSubTitle: 'Connect your WhatsApp Business API Account',
  },
  {
    title: 'instagram',
    channelType: 'instagram',
    icon: <Image src={instagramIcon} alt="Instagram Icon" className="w-6 h-6" />,
    modalTitle: 'Instagram Credentials',
    modalSubTitle: 'Connect your Meta App Credentials',
  },
  {
    title: 'messenger',
    channelType: 'messenger',
    icon: <Image src={messengerIcon} alt="Messenger Icon" className="w-6 h-6" />,
    modalTitle: 'Messenger Credentials',
    modalSubTitle: 'Connect your Meta App Credentials',
  },
  {
    title: 'email',
    channelType: 'email',
    icon: <Image src={emailIcon} alt="Email Icon" className="w-6 h-6" />,
    modalTitle: 'Email Credentials',
    modalSubTitle: 'Connect your email account',
  },
];

const ChannelPage = () => {
  const [activePlan, setActivePlan] = useState<'Basic' | 'Pro' | 'Enterprise'>('Basic');

  const [activeChannel, setActiveChannel] = useState<ChannelTypes | null>(null);
  const [editingChannel, setEditingChannel] = useState<Channel | null>(null);

  const { data: channels = [], isLoading } = useChannels();
  const { data: channelDetail, isLoading: isLoadingDetail } = useChannel(
    editingChannel?.id ?? null
  );
  const createChannel = useCreateChannel();
  const updateChannel = useUpdateChannel();
  const deleteChannel = useDeleteChannel();

  const handleClose = () => {
    setActiveChannel(null);
    setEditingChannel(null);
  };

  const mapUiTypeToChannelType = (uiType: ChannelTypes['channelType']): ChannelType => {
    switch (uiType) {
      case 'whatsapp':
        return 'WHATSAPP';
      case 'email':
        return 'EMAIL';
      case 'instagram':
        return 'INSTAGRAM';
      case 'messenger':
        return 'FACEBOOK_MESSENGER';
      default:
        return 'WEBHOOK';
    }
  };

  const isEdit = !!editingChannel?.id;
  const formKey = isEdit ? editingChannel.id : 'new';

  const whatsAppInitial = useMemo(() => {
    if (!channelDetail || activeChannel?.channelType !== 'whatsapp') return undefined;
    const c = channelDetail.config as Record<string, unknown>;
    return {
      connectionName: channelDetail.name,
      accessToken: String(c?.accessToken ?? ''),
      businessAccountId: String(c?.businessAccountId ?? ''),
      clientId: '',
      clientSecret: '',
    };
  }, [channelDetail, activeChannel?.channelType]);

  const messengerInitial = useMemo(() => {
    if (!channelDetail || activeChannel?.channelType !== 'messenger') return undefined;
    const c = channelDetail.config as Record<string, unknown>;
    return {
      connectionName: channelDetail.name,
      pageId: String(c?.pageId ?? ''),
      accessToken: String(c?.accessToken ?? ''),
      verifyToken: String(c?.verifyToken ?? ''),
    };
  }, [channelDetail, activeChannel?.channelType]);

  const instagramInitial = useMemo(() => {
    if (!channelDetail || activeChannel?.channelType !== 'instagram') return undefined;
    const c = channelDetail.config as Record<string, unknown>;
    return {
      connectionName: channelDetail.name,
      pageId: String(c?.instagramAccountId ?? ''),
      accessToken: String(c?.accessToken ?? ''),
      verifyToken: String(c?.verifyToken ?? ''),
    };
  }, [channelDetail, activeChannel?.channelType]);

  const emailInitial = useMemo(() => {
    if (!channelDetail || activeChannel?.channelType !== 'email') return undefined;
    const c = channelDetail.config as Record<string, unknown>;
    return {
      connectionName: channelDetail.name,
      emailProvider: String(c?.host ?? ''),
      redirectUrl: String(c?.from ?? ''),
      clientId: String(c?.username ?? ''),
      clientSecret: String(c?.password ?? ''),
    };
  }, [channelDetail, activeChannel?.channelType]);

  const renderForm = () => {
    if (!activeChannel) return null;

    if (isEdit && isLoadingDetail) {
      return <p className="text-sm text-gray-500 py-4">Loading channel...</p>;
    }

    switch (activeChannel.channelType) {
      case 'whatsapp':
        return (
          <WhatsAppConnectionForm
            key={formKey}
            initialData={whatsAppInitial}
            onSubmit={async (data) => {
              const body = {
                name: data.connectionName || 'WhatsApp',
                type: mapUiTypeToChannelType('whatsapp'),
                config: {
                  accessToken: data.accessToken,
                  phoneNumberId: data.businessAccountId,
                  businessAccountId: data.businessAccountId,
                },
              };
              if (editingChannel?.id) {
                await updateChannel.mutateAsync({ id: editingChannel.id, body });
              } else {
                await createChannel.mutateAsync(body);
              }
            }}
            onSuccess={handleClose}
            onCancel={handleClose}
          />
        );
      case 'messenger':
        return (
          <MessengerConnectionForm
            key={formKey}
            initialData={messengerInitial}
            onSubmit={async (data) => {
              const body = {
                name: data.connectionName || 'Messenger',
                type: mapUiTypeToChannelType('messenger'),
                config: {
                  accessToken: data.accessToken,
                  pageId: data.pageId,
                  verifyToken: data.verifyToken,
                },
              };
              if (editingChannel?.id) {
                await updateChannel.mutateAsync({ id: editingChannel.id, body });
              } else {
                await createChannel.mutateAsync(body);
              }
            }}
            onSuccess={handleClose}
            onCancel={handleClose}
          />
        );
      case 'instagram':
        return (
          <InstagramConnectionForm
            key={formKey}
            initialData={instagramInitial}
            onSubmit={async (data) => {
              const body = {
                name: data.connectionName || 'Instagram',
                type: mapUiTypeToChannelType('instagram'),
                config: {
                  accessToken: data.accessToken,
                  instagramAccountId: data.pageId,
                  verifyToken: data.verifyToken,
                },
              };
              if (editingChannel?.id) {
                await updateChannel.mutateAsync({ id: editingChannel.id, body });
              } else {
                await createChannel.mutateAsync(body);
              }
            }}
            onSuccess={handleClose}
            onCancel={handleClose}
          />
        );
      case 'email':
        return (
          <EmailConnectionForm
            key={formKey}
            initialData={emailInitial}
            onSubmit={async (data) => {
              const body = {
                name: data.connectionName || 'Email',
                type: mapUiTypeToChannelType('email'),
                config: {
                  host: data.emailProvider,
                  port: 587,
                  secure: true,
                  username: data.clientId,
                  password: data.clientSecret,
                  from: data.redirectUrl,
                },
              };
              if (editingChannel?.id) {
                await updateChannel.mutateAsync({ id: editingChannel.id, body });
              } else {
                await createChannel.mutateAsync(body);
              }
            }}
            onSuccess={handleClose}
            onCancel={handleClose}
          />
        );
      default:
        return null;
    }
  };

  const modalHeader = activeChannel ? (
    <div className="px-2 py-3 pb-0 flex flex-col gap-1 font-space-grotesk">
      {activeChannel.icon}
      <h2 className="text-xl pt-2 font-bold text-gray-800 leading-tight">
        {activeChannel.modalTitle}
      </h2>
      <p className="text-sm text-gray-500 font-medium">{activeChannel.modalSubTitle}</p>
    </div>
  ) : null;

  return (
    <div>
      <div className="flex gap-12 items-center w-full shadow-sm p-4 bg-surface mt-6 border rounded-lg border-gray-300">
        <div className="flex flex-col gap-2 flex-1">
          <p>Active Channels</p>
          <div className="w-full rounded-full bg-gray-200 overflow-clip">
            <p className="bg-primary rounded-full h-4 w-[60%]"></p>
          </div>
          <p className="font-space-grotesk font-bold">Plan Limit Info</p>
        </div>
        <Link
          href={`/settings#plans`}
          className="px-8 py-1.5 bg-primary rounded-md cursor-pointer text-btn-color"
        >
          Upgrade For More
        </Link>
      </div>

      <div className="space-y-4 w-full mt-4">
        {isLoading ? (
          <p className="text-sm text-gray-500">Loading channels...</p>
        ) : channels.length === 0 ? (
          <p className="text-sm text-gray-500">No channels connected yet.</p>
        ) : (
          channels.map((channel) => (
            <ChannelCard
              key={channel.id}
              title={channel.name}
              channelType={
                channel.type === 'WHATSAPP'
                  ? 'whatsapp'
                  : channel.type === 'EMAIL'
                    ? 'email'
                    : channel.type === 'INSTAGRAM'
                      ? 'instagram'
                      : 'messenger'
              }
              isConnected={channel.isActive && channel.status === 'ACTIVE'}
              onSettingsClick={() => {
                const uiType =
                  channel.type === 'WHATSAPP'
                    ? 'whatsapp'
                    : channel.type === 'EMAIL'
                      ? 'email'
                      : channel.type === 'INSTAGRAM'
                        ? 'instagram'
                        : 'messenger';
                const template = availableChannel.find((c) => c.channelType === uiType);
                if (template) {
                  setEditingChannel(channel);
                  setActiveChannel(template);
                }
              }}
              onDeleteClick={() => deleteChannel.mutate(channel.id)}
            />
          ))
        )}
      </div>

      <div className="flex gap-4 mt-4">
        {availableChannel.map((channel) => (
          <div
            key={channel.channelType}
            className="flex flex-1 bg-surface hover:bg-gray-100/80 duration-300 shadow-sm justify-between items-start gap-2 p-4 border border-dashed border-gray-300 rounded-xl cursor-pointer transition-all active:scale-95"
            onClick={() => {
              setEditingChannel(null);
              setActiveChannel(channel);
            }}
          >
            <div>
              {channel.icon}
              <p className="capitalize text-gray-600 pt-3 font-space-grotesk">{channel.title}</p>
            </div>
            <Image src={gearIcon2} alt="Settings Icon" className="w-5 h-5" />
          </div>
        ))}
      </div>

      <Modal isOpen={!!activeChannel} onClose={handleClose} header={modalHeader}>
        <div className="p-2">{renderForm()}</div>
      </Modal>
    </div>
  );
};

export default ChannelPage;
