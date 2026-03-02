import HelloUser from '@/app/components/HelloUser/hello';
import ChannelPage from '@/app/(dashboard)/channels/components/ChannelPage';
import React from 'react';

const page = () => {
  return (
    <div className="p-4 bg-[#fafafa]">
      <HelloUser name={'Carlos'} subtitle={'Connect your communication channels'} />

      <ChannelPage />
    </div>
  );
};

export default page;
