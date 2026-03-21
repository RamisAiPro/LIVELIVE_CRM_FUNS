import React, { useState } from 'react';
import { mockTasks as initialTasks, mockUsers } from '@/data/mock-data';
import type { TaskStatus, Task } from '@/types';
import { TASK_STATUS_LABELS } from '@/types';
import { Plus, Search, Filter, MoreHorizontal, Clock, X, Send, User, Calendar, AlertTriangle } from 'lucide-react';
import { toast } from 'sonner';

const COLUMNS: TaskStatus[] = ['new', 'in_progress', 'deferred', 'completed'];
const COLUMN_COLORS: Record<TaskStatus, string> = {
  new: 'bg-card', in_progress: 'bg-blue-50', deferred: 'bg-amber-50', completed: 'bg-green-50',
};

export default function Tasks() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [search, setSearch] = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const [draggedTask, setDraggedTask] = useState<string | null>(null);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newAssignee, setNewAssignee] = useState('');
  const [newDeadline, setNewDeadline] = useState('');
  const [taskComment, setTaskComment] = useState('');

  const filteredTasks = (status: TaskStatus) => {
    let list = tasks.filter(t => t.status === status);
    if (search) {
      const s = search.toLowerCase();
      list = list.filter(t => t.title.toLowerCase().includes(s) || t.assignee_name.toLowerCase().includes(s));
    }
    return list;
  };

  const handleDragStart = (taskId: string) => setDraggedTask(taskId);
  const handleDrop = (targetStatus: TaskStatus) => {
    if (!draggedTask) return;
    const now = new Date().toISOString();
    setTasks(prev => prev.map(t => {
      if (t.id !== draggedTask) return t;
      const updated: Task = { ...t, status: targetStatus };
      if (targetStatus === 'completed') updated.completed_at = now;
      // Recalculate overdue
      if (targetStatus !== 'completed' && t.deadline) {
        const diff = Math.floor((Date.now() - new Date(t.deadline).getTime()) / (1000 * 60 * 60 * 24));
        updated.overdue_days = diff > 0 ? diff : undefined;
      }
      return updated;
    }));
    setDraggedTask(null);
    toast.success(`Задача перемещена в "${TASK_STATUS_LABELS[targetStatus]}"`);
  };

  const handleCreate = () => {
    if (!newTitle.trim()) { toast.error('Укажите название задачи'); return; }
    const assignee = mockUsers.find(u => u.id === newAssignee) || mockUsers[0];
    const deadline = newDeadline || undefined;
    let overdue_days: number | undefined;
    if (deadline) {
      const diff = Math.floor((Date.now() - new Date(deadline).getTime()) / (1000 * 60 * 60 * 24));
      overdue_days = diff > 0 ? diff : undefined;
    }
    const newTask: Task = {
      id: `t-${Date.now()}`,
      organization_id: 'org-1',
      title: newTitle.trim(),
      description: newDesc || undefined,
      status: 'new',
      assignee_id: assignee.id,
      assignee_name: assignee.full_name,
      watcher_ids: [],
      deadline,
      overdue_days,
      created_at: new Date().toISOString(),
    };
    setTasks(prev => [newTask, ...prev]);
    setShowCreate(false);
    setNewTitle('');
    setNewDesc('');
    setNewAssignee('');
    setNewDeadline('');
    toast.success('Задача создана');
  };

  const handleTaskFieldChange = (taskId: string, field: keyof Task, value: any) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, [field]: value } : t));
    if (selectedTask?.id === taskId) {
      setSelectedTask(prev => prev ? { ...prev, [field]: value } : prev);
    }
  };

  const handleStatusChange = (taskId: string, newStatus: TaskStatus) => {
    const now = new Date().toISOString();
    setTasks(prev => prev.map(t => {
      if (t.id !== taskId) return t;
      const updated: Task = { ...t, status: newStatus };
      if (newStatus === 'completed') updated.completed_at = now;
      return updated;
    }));
    if (selectedTask?.id === taskId) {
      setSelectedTask(prev => prev ? { ...prev, status: newStatus, completed_at: newStatus === 'completed' ? now : prev.completed_at } : prev);
    }
    toast.success(`Статус: ${TASK_STATUS_LABELS[newStatus]}`);
  };

  return (
    <div className="flex gap-4">
      <div className={`${selectedTask ? 'flex-1' : 'w-full'} min-w-0`}>
        <div className="flex items-center justify-between mb-4">
          <h1 className="page-header">Задачи</h1>
        </div>

        <div className="filter-bar mb-4">
          <button onClick={() => setShowCreate(true)} className="btn-create"><Plus size={16} /> Создать</button>
          <div className="flex items-center gap-1 border rounded-md px-2 py-1 bg-card">
            <Search size={14} className="text-muted-foreground" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Поиск..." className="search-input border-0 p-0" />
          </div>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-4">
          {COLUMNS.map(status => {
            const columnTasks = filteredTasks(status);
            return (
              <div
                key={status}
                className={`kanban-column ${COLUMN_COLORS[status]}`}
                onDragOver={e => e.preventDefault()}
                onDrop={() => handleDrop(status)}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium">{TASK_STATUS_LABELS[status]} — {columnTasks.length}</span>
                </div>
                <div className="space-y-2">
                  {columnTasks.map(task => (
                    <div
                      key={task.id}
                      className={`kanban-card ${task.overdue_days ? 'border-destructive border-l-4' : ''}`}
                      draggable
                      onDragStart={() => handleDragStart(task.id)}
                      onClick={() => setSelectedTask(task)}
                    >
                      <div className="text-xs font-medium">{task.title}</div>
                      <div className="flex items-center justify-between mt-2 text-[10px] text-muted-foreground">
                        <span className="flex items-center gap-1"><User size={10} /> {task.assignee_name}</span>
                        {task.overdue_days ? (
                          <span className="text-destructive font-medium flex items-center gap-0.5">
                            <AlertTriangle size={10} />
                            {task.deadline && new Date(task.deadline).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' })} (-{task.overdue_days} д.)
                          </span>
                        ) : task.deadline ? (
                          <span className="flex items-center gap-0.5"><Calendar size={10} /> {new Date(task.deadline).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' })}</span>
                        ) : task.completed_at ? (
                          <span>{new Date(task.completed_at).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' })}</span>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Task detail right panel */}
      {selectedTask && (
        <div className="w-[340px] card-widget flex-shrink-0 overflow-y-auto max-h-[calc(100vh-120px)]">
          <div className="flex items-center justify-between mb-3">
            <span className="font-semibold text-sm">Задача</span>
            <button onClick={() => setSelectedTask(null)}><X size={16} /></button>
          </div>

          <div className="space-y-3">
            <div>
              <label className="text-[10px] text-muted-foreground">Название</label>
              <input className="w-full border rounded px-2 py-1.5 text-sm bg-background" value={selectedTask.title} onChange={e => handleTaskFieldChange(selectedTask.id, 'title', e.target.value)} />
            </div>
            <div>
              <label className="text-[10px] text-muted-foreground">Описание</label>
              <textarea className="w-full border rounded px-2 py-1.5 text-sm bg-background" rows={3} value={selectedTask.description || ''} onChange={e => handleTaskFieldChange(selectedTask.id, 'description', e.target.value)} />
            </div>
            <div>
              <label className="text-[10px] text-muted-foreground">Статус</label>
              <select className="w-full border rounded px-2 py-1.5 text-sm bg-background" value={selectedTask.status} onChange={e => handleStatusChange(selectedTask.id, e.target.value as TaskStatus)}>
                {COLUMNS.map(s => <option key={s} value={s}>{TASK_STATUS_LABELS[s]}</option>)}
              </select>
            </div>
            <div>
              <label className="text-[10px] text-muted-foreground">Исполнитель</label>
              <select className="w-full border rounded px-2 py-1.5 text-sm bg-background" value={selectedTask.assignee_id} onChange={e => { const u = mockUsers.find(u => u.id === e.target.value); if (u) { handleTaskFieldChange(selectedTask.id, 'assignee_id', u.id); handleTaskFieldChange(selectedTask.id, 'assignee_name', u.full_name); } }}>
                {mockUsers.map(u => <option key={u.id} value={u.id}>{u.full_name}</option>)}
              </select>
            </div>
            <div>
              <label className="text-[10px] text-muted-foreground">Срок</label>
              <input type="date" className="w-full border rounded px-2 py-1.5 text-sm bg-background" value={selectedTask.deadline || ''} onChange={e => { handleTaskFieldChange(selectedTask.id, 'deadline', e.target.value); const diff = e.target.value ? Math.floor((Date.now() - new Date(e.target.value).getTime()) / (1000*60*60*24)) : 0; handleTaskFieldChange(selectedTask.id, 'overdue_days', diff > 0 ? diff : undefined); }} />
            </div>
            {selectedTask.overdue_days && (
              <div className="text-xs text-destructive flex items-center gap-1"><AlertTriangle size={12} /> Просрочено на {selectedTask.overdue_days} дн.</div>
            )}
            {selectedTask.completed_at && (
              <div className="text-xs text-success">Завершено: {new Date(selectedTask.completed_at).toLocaleDateString('ru-RU')}</div>
            )}
            <div className="text-[10px] text-muted-foreground">Создано: {new Date(selectedTask.created_at).toLocaleDateString('ru-RU')}</div>
          </div>
        </div>
      )}

      {/* Create task modal */}
      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-foreground/20" onClick={() => setShowCreate(false)} />
          <div className="relative bg-card rounded-lg shadow-2xl w-[500px] p-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-sm">Новая задача</h2>
              <button onClick={() => setShowCreate(false)}><X size={16} /></button>
            </div>
            <div className="space-y-3">
              <input placeholder="Название задачи *" className="w-full border rounded px-2 py-1.5 text-sm bg-background" value={newTitle} onChange={e => setNewTitle(e.target.value)} />
              <textarea placeholder="Описание" className="w-full border rounded px-2 py-1.5 text-sm bg-background" rows={3} value={newDesc} onChange={e => setNewDesc(e.target.value)} />
              <div className="grid grid-cols-2 gap-3">
                <select className="border rounded px-2 py-1.5 text-sm bg-background" value={newAssignee} onChange={e => setNewAssignee(e.target.value)}>
                  <option value="">Исполнитель</option>
                  {mockUsers.map(u => <option key={u.id} value={u.id}>{u.full_name}</option>)}
                </select>
                <input type="date" className="border rounded px-2 py-1.5 text-sm bg-background" value={newDeadline} onChange={e => setNewDeadline(e.target.value)} />
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-4">
              <button onClick={() => setShowCreate(false)} className="border px-3 py-1.5 rounded text-sm hover:bg-muted">Отмена</button>
              <button onClick={handleCreate} className="btn-create">Создать</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
