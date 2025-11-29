import React from 'react';

const Row = ({ k, v }) => (
  <div className="py-1">
    <div className="text-[11px] text-slate-500 dark:text-slate-400">{k}</div>
    <div className="text-sm text-slate-900 dark:text-slate-100">{String(v)}</div>
  </div>
);

const DetailModal = ({ open, title = 'Details', item = null, onClose }) => {
  if (!open || !item) return null;

  // Flatten object keys for display
  const entries = Object.entries(item);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-6">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-lg shadow-lg overflow-auto max-h-[80vh]">
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 dark:border-slate-700">
          <h3 className="font-semibold text-sm text-slate-900 dark:text-slate-100">{title}</h3>
          <button onClick={onClose} className="text-sm text-slate-500">Close</button>
        </div>

        <div className="p-4 space-y-3">
          {entries.map(([k, v]) => (
            <Row key={k} k={k} v={typeof v === 'object' && v !== null ? JSON.stringify(v) : v} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default DetailModal;
