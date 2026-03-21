import React from 'react';
import type { OrderStatus } from '@/types';
import { ORDER_STATUS_LABELS, ORDER_STATUS_COLORS } from '@/types';

interface Props {
  status: OrderStatus;
  overdueDays?: number;
  className?: string;
}

export default function StatusBadge({ status, overdueDays, className = '' }: Props) {
  return (
    <div className={`inline-flex flex-col items-start ${className}`}>
      <span className={`${ORDER_STATUS_COLORS[status]} px-2 py-0.5 rounded text-xs font-medium whitespace-nowrap`}>
        {ORDER_STATUS_LABELS[status]}
      </span>
      {overdueDays && overdueDays > 0 && (
        <span className="text-destructive text-[10px] font-medium mt-0.5">
          -{overdueDays} {overdueDays === 1 ? 'день' : overdueDays < 5 ? 'дня' : 'дней'}
        </span>
      )}
    </div>
  );
}
