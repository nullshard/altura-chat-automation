import Link from 'next/link';
import React from 'react';

const page = () => {
  return (
    <div>
      <div className="flex flex-wrap justify-center items-center min-h-64">
        <Link
          href="/admin?tab=users"
          className="m-4 p-6 border border-gray-300 rounded-lg w-60 text-center hover:shadow-lg transition-shadow"
        >
          Admin
        </Link>
        <Link
          href="/agent-list"
          className="m-4 p-6 border border-gray-300 rounded-lg w-60 text-center hover:shadow-lg transition-shadow"
        >
          Agent List
        </Link>
      </div>
    </div>
  );
};

export default page;
