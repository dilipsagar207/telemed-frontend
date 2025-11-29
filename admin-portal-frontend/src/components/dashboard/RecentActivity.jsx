import React, { useState } from "react";
import { FiClock, FiCheckCircle, FiXCircle } from "react-icons/fi";
import DetailModal from "../common/DetailModal";

const statusMap = {
  SCHEDULED: { color: "text-blue-500", icon: <FiClock /> },
  COMPLETED: { color: "text-green-500", icon: <FiCheckCircle /> },
  CANCELLED: { color: "text-red-500", icon: <FiXCircle /> },
};

const ActivityItem = ({ item, onClick }) => {
  const meta = statusMap[item.status] || { color: "text-slate-400", icon: <FiClock /> };
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onClick && onClick(item)}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onClick && onClick(item)}
      className="flex items-center gap-3 rounded-xl bg-slate-50 dark:bg-slate-900 px-3 py-2 text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition border-l-4 border-transparent cursor-pointer"
    >
      <div className={`h-8 w-8 rounded-full flex items-center justify-center ${meta.color} bg-white dark:bg-slate-800 shadow-sm`}>
        {meta.icon}
      </div>
      <div className="flex-1">
        <div className="flex items-center justify-between">
          <span className="font-semibold text-xs text-slate-900 dark:text-slate-100">{item.patientName || item.name || item.title || '—'}</span>
          <span className="text-[11px] text-slate-400">{item.id}</span>
        </div>
        <div className="text-[11px] text-slate-500 dark:text-slate-400">{item.date || item.registeredOn || ''} {item.time ? `• ${item.time}` : ''} {item.doctorName ? `— ${item.doctorName}` : ''}</div>
      </div>
    </div>
  );
};

const RecentActivity = ({ items = [] }) => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  const handleClick = (it) => {
    setSelected(it);
    setOpen(true);
  };

  const close = () => { setOpen(false); setSelected(null); };

  return (
    <div className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-sm p-4">
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Recent Activity</p>
        <p className="text-xs text-slate-500">Latest</p>
      </div>

      <div className="space-y-3">
        {items.slice(0, 6).map((it) => (
          <ActivityItem key={it.id} item={it} onClick={handleClick} />
        ))}
      </div>

      <DetailModal open={open} item={selected} title={selected?.id || 'Details'} onClose={close} />
    </div>
  );
};

export default RecentActivity;
