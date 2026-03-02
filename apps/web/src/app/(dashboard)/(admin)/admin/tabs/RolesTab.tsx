import Table from '@/app/components/Table/Table';
import { Ellipsis, Plus, Search } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Chip from '../components/Chip';
import Button from '@/app/components/Buttons';

export function RolesTab() {
  const { t } = useTranslation();
  const data = Array.from({ length: 3 }).map((_, i) => ({
    id: String(i),
    name: (
      <span className="flex gap-7">
        <Ellipsis />
        <Chip title="Super Admin" />
      </span>
    ),
    createdAt: '10 Dec',
    status: 'active',
  }));

  const columns = [
    { key: 'name', header: t('roles.name') },
    { key: 'createdAt', header: t('roles.created') },
    {
      key: 'status',
      header: t('roles.status'),
      render: () => (
        <span className="px-2 py-0.5 rounded-full bg-green-100 text-green-800 text-xs">
          {t('common.active')}
        </span>
      ),
    },
  ];

  return (
    <div className="">
      <div className="flex justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold">{t('roles.role')}</h2>
          <p className="text-sm text-gray-500">{t('roles.desc')}</p>
        </div>
        <Button className="bg-primary-800 !rounded-xl text-green-400 !font-manrope flex gap-2">
          <Plus size={16} /> {t('actions.createRole')}
        </Button>
      </div>

      <div className="mb-4 flex items-center">
        <Search className="absolute ml-3 text-gray-400" size={16} />
        <input
          type="text"
          placeholder={'Search users by name, email, role or company...'}
          className="pl-10 pr-4 py-2 rounded-md bg-gray-200/60 w-full focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
      </div>
      <Table<any> columns={columns} data={data} keyExtractor={(r) => r.id} />
    </div>
  );
}
