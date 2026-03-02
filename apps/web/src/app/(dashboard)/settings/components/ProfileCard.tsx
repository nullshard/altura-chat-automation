import React from 'react';
import CardBg from './CardBg';

export default function ProfileCard() {
  return (
    <CardBg>
      <h2 className="text-xl font-space-grotesk font-bold mb-6 text-black">Profile Information</h2>

      <div className="space-y-5">
        {/* Full Name */}
        <div>
          <label className="block text-sm font-medium mb-2 text-gray-700">Full Name</label>
          <input
            type="text"
            placeholder="Insert Full Name"
            className="w-full p-3 bg-[#F3F4F6] border-none rounded-lg placeholder:text-gray-400 focus:ring-2 focus:ring-black/5 outline-none transition-all"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium mb-2 text-gray-700">Email Address</label>
          <input
            type="email"
            defaultValue="superadmin@onesource.com.co"
            className="w-full p-3 bg-[#F3F4F6] border-none rounded-lg text-gray-800 outline-none"
          />
        </div>

        {/* Role Badge */}
        <div>
          <label className="block text-sm font-medium mb-2 text-gray-700">Your Role</label>
          <div className="inline-flex items-center px-4 py-1 border border-[#22C55E] text-[#22C55E] text-xs font-bold rounded-full bg-white tracking-wider uppercase">
            Superadmin
          </div>
          <p className="mt-3 text-sm text-gray-400 leading-relaxed">
            Your role determines your permissions across the platform. It can only be changed by a
            SuperAdmin.
          </p>
        </div>
      </div>
    </CardBg>
  );
}
