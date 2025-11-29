import React, { useState, useContext, useMemo } from "react";
import DetailModal from "../../components/common/DetailModal";
import UIContext from "../../context/UIContext";

const DoctorListTable = ({ doctors }) => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  const handleRowClick = (doc) => {
    setSelected(doc);
    setOpen(true);
  };

  const close = () => {
    setOpen(false);
    setSelected(null);
  };

  const { searchQuery } = useContext(UIContext);

  const filtered = useMemo(() => {
    const list = doctors || [];
    if (!searchQuery || !searchQuery.trim()) return list;
    const q = searchQuery.toLowerCase();
    return list.filter((doc) => {
      const hay = `${doc.name || ''} ${doc.email || ''} ${doc.specialization || ''} ${doc.id || ''}`.toLowerCase();
      return hay.includes(q);
    });
  }, [doctors, searchQuery]);

  return (
    <div className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden">
      <table className="min-w-full text-sm">
        <thead className="bg-slate-50 text-slate-600">
          <tr>
            <th className="px-4 py-3 text-left font-medium">Doctor Name</th>
            <th className="px-4 py-3 text-left font-medium">Specialization</th>
            <th className="px-4 py-3 text-left font-medium">Email</th>
            <th className="px-4 py-3 text-left font-medium">Status</th>
            <th className="px-4 py-3 text-left font-medium">Registered On</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((doc) => (
            <tr
              key={doc.id}
              onClick={() => handleRowClick(doc)}
              className="border-t border-slate-100 hover:bg-slate-50 transition cursor-pointer"
            >
              <td className="px-4 py-3 font-medium">{doc.name}</td>
              <td className="px-4 py-3">{doc.specialization}</td>
              <td className="px-4 py-3 text-xs">{doc.email}</td>
              <td className="px-4 py-3">
                <span className="px-3 py-1 rounded-full bg-slate-100 text-xs font-semibold text-slate-700">
                  {doc.status}
                </span>
              </td>
              <td className="px-4 py-3 text-xs">{doc.registeredOn}</td>
            </tr>
          ))}

          {filtered.length === 0 && (
            <tr>
              <td
                colSpan={5}
                className="py-8 text-center text-slate-500 text-sm"
              >
                No doctors found
              </td>
            </tr>
          )}
        </tbody>
      </table>
      <DetailModal open={open} item={selected} title={selected?.name || 'Doctor Details'} onClose={close} />
    </div>
  );
};

export default DoctorListTable;
