import React, { useState, useContext, useMemo } from "react";
import DetailModal from "../../components/common/DetailModal";
import UIContext from "../../context/UIContext";

const PatientListTable = ({ patients }) => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  const handleRowClick = (p) => {
    setSelected(p);
    setOpen(true);
  };

  const close = () => { setOpen(false); setSelected(null); };
  const { searchQuery } = useContext(UIContext);

  const filtered = useMemo(() => {
    const list = patients || [];
    if (!searchQuery || !searchQuery.trim()) return list;
    const q = searchQuery.toLowerCase();
    return list.filter((p) => {
      const hay = `${p.name || ''} ${p.email || ''} ${p.id || ''}`.toLowerCase();
      return hay.includes(q);
    });
  }, [patients, searchQuery]);

  return (
    <div className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden">
      <table className="min-w-full text-sm">
        <thead className="bg-slate-50 text-slate-600">
          <tr>
            <th className="px-4 py-3 text-left font-medium">Name</th>
            <th className="px-4 py-3 text-left font-medium">Email</th>
            <th className="px-4 py-3 text-left font-medium">Status</th>
            <th className="px-4 py-3 text-left font-medium">Registered On</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((p) => (
            <tr
              key={p.id}
              onClick={() => handleRowClick(p)}
              className="border-t border-slate-100 hover:bg-slate-50 cursor-pointer"
            >
              <td className="px-4 py-3 font-medium">{p.name}</td>
              <td className="px-4 py-3 text-xs">{p.email}</td>
              <td className="px-4 py-3">
                <span className="px-3 py-1 rounded-full bg-green-100 text-xs text-green-700 font-semibold">
                  {p.status}
                </span>
              </td>
              <td className="px-4 py-3 text-xs">{p.registeredOn}</td>
            </tr>
          ))}

          {filtered.length === 0 && (
            <tr>
              <td colSpan={4} className="py-8 text-center text-slate-500">
                No patients found
              </td>
            </tr>
          )}
        </tbody>
      </table>
      <DetailModal open={open} item={selected} title={selected?.name || 'Patient Details'} onClose={close} />
    </div>
  );
};

export default PatientListTable;
