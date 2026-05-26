import { AreaChart, Area, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ComposedChart } from "recharts";

const data = [
  { month: "Jan", lastMonth: 3200, thisMonth: 2800 },
  { month: "Feb", lastMonth: 2800, thisMonth: 3100 },
  { month: "Mar", lastMonth: 3500, thisMonth: 2900 },
  { month: "Apr", lastMonth: 2600, thisMonth: 3400 },
  { month: "May", lastMonth: 3000, thisMonth: 3200 },
  { month: "Jun", lastMonth: 2400, thisMonth: 3800 },
  { month: "Jul", lastMonth: 3004, thisMonth: 4504 },
];

function CustomerSatisfaction() {
  return (
    <div className="bg-white rounded-2xl py-6 px-8 flex-1">
      <p className="text-[20px] font-bold text-gray-800 mb-6">Customer Satisfaction</p>
      <ResponsiveContainer width="100%" height={200}>
        <ComposedChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="month" tick={{ fontSize: 11 }} />
          <YAxis hide />
          <Tooltip />
          <Area type="monotone" dataKey="thisMonth" fill="#BFDBFE" stroke="#3B82F6" strokeWidth={2} fillOpacity={0.5} />
          <Line type="monotone" dataKey="lastMonth" stroke="#10B981" strokeWidth={2} dot={{ r: 4, fill: "#10B981" }} />
        </ComposedChart>
      </ResponsiveContainer>
      <div className="flex gap-6 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-0.5 bg-[#10B981]" style={{ borderTop: "2px dashed #10B981" }} />
          <span className="text-[13px] text-gray-500">Last Month</span>
          <span className="text-[13px] font-semibold text-gray-800">$3,004</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-0.5 bg-[#3B82F6]" />
          <span className="text-[13px] text-gray-500">This Month</span>
          <span className="text-[13px] font-semibold text-gray-800">$4,504</span>
        </div>
      </div>
    </div>
  );
}

export default CustomerSatisfaction;
