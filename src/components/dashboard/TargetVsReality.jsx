import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { month: "Jan", reality: 8000, target: 10000 },
  { month: "Feb", reality: 9000, target: 11000 },
  { month: "Mar", reality: 7500, target: 12000 },
  { month: "Apr", reality: 8823, target: 10500 },
  { month: "May", reality: 9500, target: 12122 },
  { month: "June", reality: 8200, target: 11000 },
  { month: "July", reality: 9800, target: 12500 },
];

function TargetVsReality() {
  return (
    <div className="bg-white rounded-2xl py-6 px-8 flex-1">
      <p className="text-[20px] font-bold text-gray-800 mb-6">Target vs Reality</p>
      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={data} barCategoryGap="30%" barGap={4}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
          <XAxis dataKey="month" tick={{ fontSize: 11 }} />
          <YAxis hide />
          <Tooltip />
          <Bar dataKey="reality" name="Reality Sales" fill="#3CD856" radius={[4, 4, 0, 0]} />
          <Bar dataKey="target" name="Target Sales" fill="#F9C74F" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
      <div className="mt-4 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#DCFCE7] flex items-center justify-center">
              <div className="w-3 h-3 rounded-sm bg-[#3CD856]" />
            </div>
            <div>
              <p className="text-[13px] font-semibold text-gray-800">Reality Sales</p>
              <p className="text-[11px] text-gray-400">Global</p>
            </div>
          </div>
          <span className="text-[14px] font-bold text-gray-800">8,823</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#FEF9C3] flex items-center justify-center">
              <div className="w-3 h-3 rounded-sm bg-[#F9C74F]" />
            </div>
            <div>
              <p className="text-[13px] font-semibold text-gray-800">Target Sales</p>
              <p className="text-[11px] text-gray-400">Commercial</p>
            </div>
          </div>
          <span className="text-[14px] font-bold text-gray-800">12,122</span>
        </div>
      </div>
    </div>
  );
}

export default TargetVsReality;
