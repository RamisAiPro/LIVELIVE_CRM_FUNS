import React, { useState } from 'react';
import { Sun, Moon, Monitor } from 'lucide-react';

export default function Settings() {
  const [theme, setTheme] = useState<'light' | 'dark' | 'auto'>('light');

  const applyTheme = (t: 'light' | 'dark' | 'auto') => {
    setTheme(t);
    document.documentElement.classList.remove('dark');
    if (t === 'dark') document.documentElement.classList.add('dark');
    if (t === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches) document.documentElement.classList.add('dark');
  };

  return (
    <div>
      <h1 className="page-header mb-4">Настройки интерфейса</h1>
      <div className="card-widget max-w-lg space-y-4">
        <div>
          <label className="text-sm font-medium">Тема оформления</label>
          <div className="flex gap-2 mt-2">
            {([['light', Sun, 'Светлая'], ['dark', Moon, 'Тёмная'], ['auto', Monitor, 'Авто']] as const).map(([key, Icon, label]) => (
              <button key={key} onClick={() => applyTheme(key)} className={`flex items-center gap-2 px-4 py-2 rounded border text-sm ${theme === key ? 'border-primary bg-primary/5 text-primary' : 'hover:bg-muted'}`}>
                <Icon size={16} /> {label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="text-sm font-medium">Шрифт</label>
          <select className="w-full border rounded px-2 py-1.5 text-sm mt-1 bg-background">
            <option>Inter (по умолчанию)</option>
            <option>System UI</option>
            <option>Roboto</option>
          </select>
        </div>
        <div>
          <label className="text-sm font-medium">Расположение меню</label>
          <select className="w-full border rounded px-2 py-1.5 text-sm mt-1 bg-background">
            <option>Слева</option>
            <option>Сверху</option>
          </select>
        </div>
      </div>
    </div>
  );
}
