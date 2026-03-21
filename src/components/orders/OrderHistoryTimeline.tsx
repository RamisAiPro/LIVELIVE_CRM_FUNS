import React from 'react';
import type { OrderEvent } from '@/types';

interface Props {
  events: OrderEvent[];
}

const EVENT_COLORS: Record<string, string> = {
  warning: 'bg-warning',
  success: 'bg-success',
  info: 'bg-primary',
  destructive: 'bg-destructive',
  closed: 'bg-[hsl(174,84%,32%)]',
  payment: 'bg-destructive',
};

export default function OrderHistoryTimeline({ events }: Props) {
  if (events.length === 0) {
    return <div className="text-xs text-muted-foreground text-center py-4">Нет событий</div>;
  }

  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-border" />
      
      <div className="space-y-4">
        {events.map((ev, i) => {
          const dotColor = EVENT_COLORS[ev.color || 'info'] || 'bg-muted-foreground';
          const isStatusBadge = ev.event_type === 'status_change' && (ev.description === 'Закрыт' || ev.description === 'Отказ' || ev.description === 'Ожидает');
          const time = new Date(ev.created_at).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
          
          return (
            <div key={ev.id} className="flex gap-3 relative">
              {/* Dot */}
              <div className={`w-4 h-4 rounded-full ${dotColor} flex-shrink-0 mt-0.5 z-10 flex items-center justify-center`}>
                {ev.event_type === 'payment' && <span className="text-[8px] text-white font-bold">₽</span>}
              </div>
              
              <div className="flex-1 min-w-0">
                {/* Status badge events */}
                {isStatusBadge ? (
                  <div className="flex items-center justify-between">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium text-white ${
                      ev.description === 'Закрыт' ? 'bg-[hsl(174,84%,32%)]' : 
                      ev.description === 'Отказ' ? 'bg-destructive' : 
                      'bg-warning'
                    }`}>
                      {ev.description}
                    </span>
                    <span className="text-[10px] text-muted-foreground">{time}</span>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium">{ev.description}</span>
                      <span className="text-[10px] text-muted-foreground">{time}</span>
                    </div>
                    {ev.details && (
                      <div className="text-[11px] text-muted-foreground mt-0.5 whitespace-pre-line">
                        {ev.details}
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          );
        })}

        {/* "Сейчас" button at bottom */}
        <div className="flex justify-center pt-2">
          <button className="bg-foreground text-background px-3 py-1 rounded text-xs font-medium">
            Сейчас
          </button>
        </div>
      </div>
    </div>
  );
}
