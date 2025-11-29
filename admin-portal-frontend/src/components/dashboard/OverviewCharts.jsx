import React, { useEffect, useState } from "react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { useColorModeValue } from "@chakra-ui/react";
import { adminAppointments } from "../../utils/adminMockData";

const generateWeeklyData = () => {
  // Simple mock: distribute appointment counts across 7 days
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const base = adminAppointments.length;
  return days.map((d, i) => ({ day: d, appointments: Math.max(0, Math.round(base / 2 + Math.sin(i) * 3)) }));
};

const OverviewCharts = ({ data: propData }) => {
  const [data, setData] = useState(propData || []);
  const [loading, setLoading] = useState(!propData || propData.length === 0);

  const textColor = useColorModeValue("#0f172a", "#e6eef8");
  const axisColor = useColorModeValue("#94a3b8", "#94a3b8");
  const gridColor = useColorModeValue("#eef2ff", "rgba(148,163,184,0.06)");
  const areaStroke = useColorModeValue("#2563eb", "#60a5fa");
  const areaFillStart = useColorModeValue("#dbeafe", "#0ea5e9");
  const areaFillEnd = useColorModeValue("#eff6ff", "#001e2f");
  const tooltipBg = useColorModeValue("#ffffff", "#0b1220");
  const tooltipColor = useColorModeValue("#0f172a", "#e6eef8");

  useEffect(() => {
    let mounted = true;
    (async () => {
      if (propData && propData.length) {
        setData(propData);
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        const d = generateWeeklyData();
        if (mounted) setData(d);
      } catch (err) {
        // ignore
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => (mounted = false);
  }, [propData]);

  return (
    <div className="relative rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-sm p-4 h-64">
      <p className="text-sm font-semibold mb-2 text-slate-900 dark:text-slate-100" style={{ color: textColor }}>
        Weekly Appointment Volume
      </p>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 12, left: -8, bottom: 0 }}>
          <defs>
            <linearGradient id="gradAppointmentsAdmin" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={areaFillStart} stopOpacity={0.9} />
              <stop offset="100%" stopColor={areaFillEnd} stopOpacity={0.12} />
            </linearGradient>
          </defs>

          <CartesianGrid stroke={gridColor} strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="day" stroke={axisColor} tick={{ fill: axisColor, fontSize: 12 }} />
          <YAxis stroke={axisColor} tick={{ fill: axisColor, fontSize: 12 }} />
          <Tooltip
            contentStyle={{ background: tooltipBg, borderRadius: 8, border: 'none', color: tooltipColor, boxShadow: '0 4px 14px rgba(2,6,23,0.2)' }}
            itemStyle={{ color: tooltipColor }}
            labelStyle={{ color: axisColor }}
          />
          <Area
            type="monotone"
            dataKey="appointments"
            stroke={areaStroke}
            fill="url(#gradAppointmentsAdmin)"
            strokeWidth={2}
            dot={{ r: 3, strokeWidth: 0, fill: areaStroke }}
            activeDot={{ r: 5 }}
          />
        </AreaChart>
      </ResponsiveContainer>
      {loading && <div className="absolute inset-0 flex items-center justify-center text-sm text-slate-700 dark:text-slate-200">Loading chart...</div>}
    </div>
  );
};

export default OverviewCharts;
