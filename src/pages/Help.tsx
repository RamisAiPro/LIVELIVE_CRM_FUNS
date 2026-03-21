import React, { useState } from 'react';
import { Book, Code, RefreshCw, MessageCircle, ChevronRight, ArrowLeft, X } from 'lucide-react';

type HelpSection = null | 'knowledge' | 'api' | 'updates' | 'support';

const KNOWLEDGE_ARTICLES = [
  { title: 'Как создать заказ', content: 'Перейдите в раздел "Заказы" и нажмите кнопку "Создать". Заполните данные клиента, укажите устройство, неисправность и тип заказа. После сохранения заказ появится в списке со статусом "Новый".' },
  { title: 'Как принять оплату', content: 'Откройте карточку заказа → вкладка "Работы и материалы". Нажмите кнопку "Оплата" внизу панели. Укажите сумму и способ оплаты. Средства будут зачислены в кассу автоматически.' },
  { title: 'Как сделать продажу', content: 'Перейдите в "Продажи". Найдите товар или работу через поиск или вкладки. Нажмите "+" чтобы добавить в чек. Укажите контрагента (опционально) и нажмите "Оплата".' },
  { title: 'Как провести кассовую операцию', content: 'Перейдите в "Финансы → Кассы". На карточке кассы нажмите "Внесение", "Выдача" или "Перевод". Укажите сумму и статью.' },
  { title: 'Роли и ограничения', content: 'Система поддерживает 9 ролей: Владелец, Администратор, Менеджер, Мастер, Кассир, Маркетолог, Бухгалтер, Оператор, Наблюдатель. Каждая роль имеет свой набор доступных модулей и действий.' },
  { title: 'Задачи и Kanban', content: 'Раздел "Задачи" реализован как Kanban-доска с колонками: Новые, В работе, Отложенные, Завершенные. Перетаскивайте карточки между колонками для изменения статуса.' },
];

const UPDATES = [
  { version: '2.4.0', date: '21.03.2026', changes: ['Добавлена рабочая аналитика с отчетами', 'Улучшены звонки с фильтрацией', 'Добавлена реклама с отчетом по источникам', 'Глобальный поиск по всем сущностям', 'Доработаны уведомления с типами'] },
  { version: '2.3.0', date: '19.03.2026', changes: ['Реализован Kanban для задач', 'Добавлен POS-модуль продаж', 'Кассовые операции с модальными окнами', 'Зарплата с начислениями по сотрудникам'] },
  { version: '2.2.0', date: '17.03.2026', changes: ['Полная карточка заказа с правым drawer', 'История событий в заказе', 'Работы и материалы', 'Создание и редактирование контрагентов'] },
];

export default function Help() {
  const [section, setSection] = useState<HelpSection>(null);
  const [expandedArticle, setExpandedArticle] = useState<number | null>(null);

  if (section === 'knowledge') {
    return (
      <div>
        <div className="flex items-center gap-2 mb-4">
          <button onClick={() => setSection(null)} className="p-1 hover:bg-muted rounded"><ArrowLeft size={16} /></button>
          <h1 className="page-header">База знаний</h1>
        </div>
        <div className="space-y-2 max-w-2xl">
          {KNOWLEDGE_ARTICLES.map((a, i) => (
            <div key={i} className="card-widget">
              <button onClick={() => setExpandedArticle(expandedArticle === i ? null : i)} className="flex items-center justify-between w-full text-left">
                <span className="text-sm font-medium">{a.title}</span>
                <ChevronRight size={14} className={`transition-transform ${expandedArticle === i ? 'rotate-90' : ''}`} />
              </button>
              {expandedArticle === i && (
                <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{a.content}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (section === 'api') {
    return (
      <div>
        <div className="flex items-center gap-2 mb-4">
          <button onClick={() => setSection(null)} className="p-1 hover:bg-muted rounded"><ArrowLeft size={16} /></button>
          <h1 className="page-header">API документация</h1>
        </div>
        <div className="card-widget max-w-2xl space-y-3">
          <p className="text-sm">Для интеграции с внешними системами используйте REST API.</p>
          <div className="bg-muted p-3 rounded text-xs font-mono space-y-1">
            <div>GET /api/v1/orders — список заказов</div>
            <div>POST /api/v1/orders — создать заказ</div>
            <div>GET /api/v1/counterparties — список контрагентов</div>
            <div>POST /api/v1/payments — провести оплату</div>
            <div>GET /api/v1/cashboxes — состояние касс</div>
            <div>GET /api/v1/reports/orders — отчет по заказам</div>
          </div>
          <p className="text-xs text-muted-foreground">Авторизация: Bearer token в заголовке Authorization.</p>
        </div>
      </div>
    );
  }

  if (section === 'updates') {
    return (
      <div>
        <div className="flex items-center gap-2 mb-4">
          <button onClick={() => setSection(null)} className="p-1 hover:bg-muted rounded"><ArrowLeft size={16} /></button>
          <h1 className="page-header">История обновлений</h1>
        </div>
        <div className="space-y-4 max-w-2xl">
          {UPDATES.map(u => (
            <div key={u.version} className="card-widget">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold">v{u.version}</span>
                <span className="text-xs text-muted-foreground">{u.date}</span>
              </div>
              <ul className="space-y-1">
                {u.changes.map((c, i) => <li key={i} className="text-xs text-muted-foreground">• {c}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (section === 'support') {
    return (
      <div>
        <div className="flex items-center gap-2 mb-4">
          <button onClick={() => setSection(null)} className="p-1 hover:bg-muted rounded"><ArrowLeft size={16} /></button>
          <h1 className="page-header">Поддержка</h1>
        </div>
        <div className="card-widget max-w-lg space-y-3">
          <p className="text-sm font-medium">Свяжитесь с нами</p>
          <div className="text-xs space-y-1">
            <div><span className="text-muted-foreground">Email:</span> support@livesklad.com</div>
            <div><span className="text-muted-foreground">Телефон:</span> +7 (800) 555-35-35</div>
            <div><span className="text-muted-foreground">Telegram:</span> @livesklad_support</div>
            <div><span className="text-muted-foreground">Время работы:</span> Пн-Пт 9:00-18:00 МСК</div>
          </div>
          <div className="border-t pt-3">
            <label className="text-xs text-muted-foreground">Опишите проблему</label>
            <textarea className="w-full border rounded px-2 py-1.5 text-sm bg-background mt-1" rows={4} placeholder="Опишите вашу проблему..." />
            <button className="btn-create mt-2">Отправить</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="page-header mb-4">Помощь</h1>
      <div className="grid grid-cols-2 gap-4 max-w-lg">
        <div onClick={() => setSection('knowledge')} className="card-widget flex items-start gap-3 cursor-pointer hover:shadow-sm transition-shadow">
          <Book size={20} className="text-primary mt-0.5" />
          <div><div className="text-sm font-medium">База знаний</div><div className="text-xs text-muted-foreground">Справочные материалы и руководства</div></div>
        </div>
        <div onClick={() => setSection('api')} className="card-widget flex items-start gap-3 cursor-pointer hover:shadow-sm transition-shadow">
          <Code size={20} className="text-primary mt-0.5" />
          <div><div className="text-sm font-medium">API документация</div><div className="text-xs text-muted-foreground">Интеграция с внешними системами</div></div>
        </div>
        <div onClick={() => setSection('updates')} className="card-widget flex items-start gap-3 cursor-pointer hover:shadow-sm transition-shadow">
          <RefreshCw size={20} className="text-primary mt-0.5" />
          <div><div className="text-sm font-medium">Обновления</div><div className="text-xs text-muted-foreground">История изменений и новые функции</div></div>
        </div>
        <div onClick={() => setSection('support')} className="card-widget flex items-start gap-3 cursor-pointer hover:shadow-sm transition-shadow">
          <MessageCircle size={20} className="text-primary mt-0.5" />
          <div><div className="text-sm font-medium">Поддержка</div><div className="text-xs text-muted-foreground">Связаться с технической поддержкой</div></div>
        </div>
      </div>
    </div>
  );
}
