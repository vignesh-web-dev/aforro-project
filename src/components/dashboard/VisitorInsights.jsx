import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const data = [
  { month: "Jan", loyal: 200, new: 180, unique: 250 },
  { month: "Feb", loyal: 220, new: 210, unique: 270 },
  { month: "Mar", loyal: 260, new: 230, unique: 290 },
  { month: "Apr", loyal: 300, new: 260, unique: 310 },
  { month: "May", loyal: 280, new: 300, unique: 330 },
  { month: "Jun", loyal: 310, new: 320, unique: 350 },
  { month: "Jul", loyal: 350, new: 340, unique: 320 },
  { month: "Sept", loyal: 330, new: 310, unique: 300 },
  { month: "Oct", loyal: 290, new: 280, unique: 270 },
  { month: "Nov", loyal: 260, new: 250, unique: 240 },
  { month: "Dec", loyal: 230, new: 220, unique: 210 },
];

function VisitorInsights() {
  return (
    <div className="bg-white rounded-2xl py-6 px-8 flex-1">
      <p className="text-[20px] font-bold text-gray-800 mb-6">Visitor Insights</p>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="month" tick={{ fontSize: 12 }} />
          <YAxis domain={[0, 400]} ticks={[0, 100, 200, 300, 400]} tick={{ fontSize: 12 }} />
          <Tooltip />
          <Legend iconType="circle" iconSize={10} />
          <Line type="monotone" dataKey="loyal" name="Loyal Customers" stroke="#8B5CF6" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="new" name="New Customers" stroke="#EF4444" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="unique" name="Unique Customers" stroke="#10B981" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default VisitorInsights;
