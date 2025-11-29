import React, { useState, useContext, useMemo } from "react";
import DetailModal from "../../components/common/DetailModal";
import UIContext from "../../context/UIContext";

const AdminRecordTable = ({ records }) => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  const handleRowClick = (rec) => { setSelected(rec); setOpen(true); };
  const close = () => { setOpen(false); setSelected(null); };
  const { searchQuery } = useContext(UIContext);

  const filtered = useMemo(() => {
    const list = records || [];
    if (!searchQuery || !searchQuery.trim()) return list;
    const q = searchQuery.toLowerCase();
    return list.filter((rec) => {
      const hay = `${rec.id || ''} ${rec.patientName || ''} ${rec.doctorName || ''} ${rec.diagnosis || ''}`.toLowerCase();
      return hay.includes(q);
    });
  }, [records, searchQuery]);

  return (
    <div className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden">
      <table className="min-w-full text-sm">
        <thead className="bg-slate-50 text-slate-600">
          <tr>
            <th className="px-4 py-3 text-left font-medium">Record ID</th>
            <th className="px-4 py-3 text-left font-medium">Patient</th>
            <th className="px-4 py-3 text-left font-medium">Doctor</th>
            <th className="px-4 py-3 text-left font-medium">Diagnosis</th>
            <th className="px-4 py-3 text-left font-medium">Date</th>
            <th className="px-4 py-3 text-left font-medium">Emergency</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((rec) => (
            <tr
              key={rec.id}
              onClick={() => handleRowClick(rec)}
              className="border-t border-slate-100 hover:bg-slate-50 cursor-pointer"
            >
              <td className="px-4 py-3">{rec.id}</td>
              <td className="px-4 py-3">{rec.patientName}</td>
              <td className="px-4 py-3">{rec.doctorName}</td>
              <td className="px-4 py-3">{rec.diagnosis}</td>
              <td className="px-4 py-3">{rec.date}</td>
              <td className="px-4 py-3">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    rec.emergencyLevel === "HIGH"
                      ? "bg-red-100 text-red-700"
                      : rec.emergencyLevel === "MEDIUM"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {rec.emergencyLevel}
                </span>
              </td>
            </tr>
          ))}

          {filtered.length === 0 && (
            <tr>
              <td colSpan={6} className="py-8 text-center text-slate-500">
                No records found
              </td>
            </tr>
          )}
        </tbody>
      </table>
      <DetailModal open={open} item={selected} title={selected?.id ? `Record ${selected.id}` : 'Record Details'} onClose={close} />
    </div>
  );
};

export default AdminRecordTable;
