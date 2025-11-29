import React from "react";
import { EMERGENCY_LEVELS } from "../../utils/constants";

const PrescriptionForm = ({ form, onChange }) => {
  const handleTopLevelChange = (e) => {
    const { name, value } = e.target;
    onChange({ ...form, [name]: value });
  };

  const handleMedicineChange = (idx, field, value) => {
    const medicines = form.medicines ? [...form.medicines] : [];
    medicines[idx] = { ...medicines[idx], [field]: value };
    onChange({ ...form, medicines });
  };

  const addMedicine = () => {
    const medicines = form.medicines ? [...form.medicines] : [];
    medicines.push({ name: "", dosage: "", frequency: "", duration: "", instructions: "" });
    onChange({ ...form, medicines });
  };

  const removeMedicine = (idx) => {
    const medicines = form.medicines ? [...form.medicines] : [];
    medicines.splice(idx, 1);
    onChange({ ...form, medicines });
  };

  return (
    <div className="space-y-4 text-slate-700 dark:text-slate-200">
      <div>
        <label className="text-xs font-medium text-slate-600 dark:text-slate-300 block mb-1">
          Diagnosis / Visit Summary
        </label>
        <textarea
          name="diagnosis"
          value={form.diagnosis}
          onChange={handleTopLevelChange}
          rows={3}
          className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 placeholder-slate-400 dark:placeholder-slate-400"
          placeholder="Describe the diagnosis and key clinical notes..."
        />
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Medicines</label>
          <button type="button" onClick={addMedicine} className="text-xs text-blue-600 dark:text-blue-400">+ Add medicine</button>
        </div>

        {form.medicines && form.medicines.length > 0 ? (
          form.medicines.map((m, idx) => (
            <div key={idx} className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-3">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-medium text-slate-600 dark:text-slate-300 block mb-1">Name</label>
                  <input
                    value={m.name}
                    onChange={(e) => handleMedicineChange(idx, "name", e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-700 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-400"
                    placeholder="e.g., Metoprolol"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-600 dark:text-slate-300 block mb-1">Dosage</label>
                  <input
                    value={m.dosage}
                    onChange={(e) => handleMedicineChange(idx, "dosage", e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-700 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-400"
                    placeholder="e.g., 50mg"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-600 dark:text-slate-300 block mb-1">Frequency</label>
                  <input
                    value={m.frequency}
                    onChange={(e) => handleMedicineChange(idx, "frequency", e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-700 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-400"
                    placeholder="e.g., 2 times/day"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
                <div>
                  <label className="text-xs font-medium text-slate-600 dark:text-slate-300 block mb-1">Duration (days)</label>
                  <input
                    value={m.duration}
                    onChange={(e) => handleMedicineChange(idx, "duration", e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-700 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-400"
                    placeholder="e.g., 5"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-600 dark:text-slate-300 block mb-1">Instructions</label>
                  <input
                    value={m.instructions}
                    onChange={(e) => handleMedicineChange(idx, "instructions", e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-700 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-400"
                    placeholder="e.g., After food"
                  />
                </div>
              </div>

              <div className="mt-2 text-right">
                <button type="button" onClick={() => removeMedicine(idx)} className="text-xs text-red-600 dark:text-red-400">Remove</button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-xs text-slate-500 dark:text-slate-400">No medicines added yet.</p>
        )}
      </div>

      <div>
        <label className="text-xs font-medium text-slate-600 dark:text-slate-300 block mb-1">Emergency Level</label>
        <select
          name="emergencyLevel"
          value={form.emergencyLevel}
          onChange={handleTopLevelChange}
          className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 text-slate-700 dark:text-slate-200"
        >
          {EMERGENCY_LEVELS.map((level) => (
            <option key={level} value={level}>{level}</option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default PrescriptionForm;
