const stats = [
  {
    value: "$1k",
    label: "Total Sales",
    change: "+8% from yesterday",
    bg: "bg-[#FFE2E5]",
    iconBg: "bg-[#FA5A7D]",
    changeColor: "text-[#FA5A7D]",
    icon: "/Today Sales/Icon1.png",
  },
  {
    value: "300",
    label: "Total Order",
    change: "+5% from yesterday",
    bg: "bg-[#FFF4DE]",
    iconBg: "bg-[#FF947A]",
    changeColor: "text-[#FF947A]",
    icon: "/Today Sales/Icon2.png",
  },
  {
    value: "5",
    label: "Product Sold",
    change: "+1.2% from yesterday",
    bg: "bg-[#DCFCE7]",
    iconBg: "bg-[#3CD856]",
    changeColor: "text-[#3CD856]",
    icon: "/Today Sales/Icon3.png",
  },
  {
    value: "8",
    label: "New Customers",
    change: "0.5% from yesterday",
    bg: "bg-[#F3E8FF]",
    iconBg: "bg-[#BF83FF]",
    changeColor: "text-[#BF83FF]",
    icon: "/Today Sales/Icon4.png",
  },
];

function TodaysSales() {
  return (
    <div className="bg-white rounded-2xl py-6 px-8 w-full max-w-[877px]">
      <div className="flex items-start justify-between mb-1">
        <div>
          <p className="text-[20px] font-bold text-gray-800">Today's Sales</p>
          <p className="text-[14px] text-gray-400">Sales Summary</p>
        </div>
        <button className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2 text-[14px] text-gray-600 hover:bg-gray-50">
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
            <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z" />
          </svg>
          Export
        </button>
      </div>

      <div className="flex gap-8 mt-6">
        {stats.map(
          ({ value, label, change, bg, iconBg, changeColor, icon }) => (
            <div
              key={label}
              className={`${bg} rounded-2xl p-4 flex-1 max-w-45 h-45`}
            >
              <div
                className={`${iconBg} w-10 h-10 rounded-full flex items-center justify-center mb-4`}
              >
                <img src={icon} alt={label} className="w-full h-full" />  
              </div>
              <p className="text-[24px] font-bold text-gray-800">{value}</p>
              <p className="text-[16px] text-gray-500 mt-1">{label}</p>
              <p className={`text-[12px] mt-1 font-medium ${changeColor}`}>
                {change}
              </p>
            </div>
          ),
        )}
      </div>
    </div>
  );
}

export default TodaysSales;
