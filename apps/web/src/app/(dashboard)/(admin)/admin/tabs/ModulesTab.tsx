import { useTranslation } from 'react-i18next';

export function ModulesTab() {
  const { t } = useTranslation();

  const modules = [
    'AI Chat',
    'Administration',
    'Dashboard',
    'Payment Analysis',
    'Sales & Marketing',
    'AI Chat2',
    'Administration2',
    'Dashboard2',
    'Payment Analysis2',
    'Sales & Marketing2',
    'AI Chat3',
    'Administration3',
    'Dashboard3',
    'Payment Analysis3',
  ];

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {modules.map((m) => (
        <div key={m} className="bg-surface p-4 rounded-xl border-2 border-gray-100 flex flex-col">
          <div className="text-xs w-max ml-auto bg-green-100 font-black text-green-400 px-2 py-0.5 rounded-full">
            {t('common.active')}
          </div>
          <h4 className="font-medium font-space-grotesk">{m}</h4>
          <p className="text-xs text-gray-400 font-space-grotesk font-semibold">
            System administration and management
          </p>
          <div className="flex justify-between items-end my-2">
            <span className="text-xs font-semibold text-gray-400">
              ID: {m.toLowerCase().replace(/\s+/g, '')}
            </span>
            <button className="text-sm bg-primary-900 text-primary px-6 py-1.5 rounded-sm">
              {t('actions.configure')}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
