import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const data = [
  { day: "Monday", online: 12000, offline: 8000 },
  { day: "Tuesday", online: 18000, offline: 14000 },
  { day: "Wednesday", online: 10000, offline: 7000 },
  { day: "Thursday", online: 15000, offline: 11000 },
  { day: "Friday", online: 9000, offline: 6000 },
  { day: "Saturday", online: 20000, offline: 16000 },
  { day: "Sunday", online: 5000, offline: 3000 },
];

function TotalRevenue() {
  return (
    <div className="bg-white rounded-2xl py-6 px-8 flex-1">
      <p className="text-[20px] font-bold text-gray-800 mb-6">Total Revenue</p>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} barCategoryGap="30%" barGap={4}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
          <XAxis dataKey="day" tick={{ fontSize: 11 }} />
          <YAxis ticks={[0, 5000, 10000, 15000, 20000, 25000]} tickFormatter={(v) => `${v / 1000}k`} tick={{ fontSize: 11 }} />
          <Tooltip formatter={(v) => `$${v.toLocaleString()}`} />
          <Legend iconType="circle" iconSize={10} />
          <Bar dataKey="online" name="Online Sales" fill="#4F81F1" radius={[4, 4, 0, 0]} />
          <Bar dataKey="offline" name="Offline Sales" fill="#3CD856" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default TotalRevenue;
