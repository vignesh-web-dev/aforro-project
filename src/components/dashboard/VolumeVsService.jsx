import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "A", volume: 800, service: 400 },
  { name: "B", volume: 1200, service: 700 },
  { name: "C", volume: 900, service: 500 },
  { name: "D", volume: 1400, service: 800 },
  { name: "E", volume: 600, service: 300 },
];

function VolumeVsService() {
  return (
    <div className="bg-white rounded-2xl py-6 px-8 flex-1">
      <p className="text-[20px] font-bold text-gray-800 mb-6">Volume vs Service Level</p>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} barCategoryGap="30%" barGap={4}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
          <XAxis hide />
          <YAxis hide />
          <Tooltip />
          <Bar dataKey="volume" name="Volume" fill="#4F81F1" radius={[4, 4, 0, 0]} />
          <Bar dataKey="service" name="Services" fill="#10B981" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
      <div className="flex gap-6 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#4F81F1]" />
          <span className="text-[13px] text-gray-500">Volume</span>
          <span className="text-[13px] font-bold text-gray-800">1,135</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#10B981]" />
          <span className="text-[13px] text-gray-500">Services</span>
          <span className="text-[13px] font-bold text-gray-800">635</span>
        </div>
      </div>
    </div>
  );
}

export default VolumeVsService;
