const products = [
  {
    rank: "01",
    name: "Home Decor Range",
    popularity: 45,
    barColor: "bg-[#4F81F1]",
    textColor: "text-[#4F81F1]",
    borderColor: "border-[#4F81F1]",
  },
  {
    rank: "02",
    name: "Disney Princess Pink Bag 18'",
    popularity: 29,
    barColor: "bg-[#10B981]",
    textColor: "text-[#10B981]",
    borderColor: "border-[#10B981]",
  },
  {
    rank: "03",
    name: "Bathroom Essentials",
    popularity: 18,
    barColor: "bg-[#8B5CF6]",
    textColor: "text-[#8B5CF6]",
    borderColor: "border-[#8B5CF6]",
  },
  {
    rank: "04",
    name: "Apple Smartwatches",
    popularity: 25,
    barColor: "bg-[#F59E0B]",
    textColor: "text-[#F59E0B]",
    borderColor: "border-[#F59E0B]",
  },
];

function TopProducts() {
  return (
    <div className="bg-white rounded-2xl py-6 px-8 flex-1">
      <p className="text-[20px] font-bold text-gray-800 mb-6">Top Products</p>
      <div className="flex text-[12px] text-gray-400 font-medium mb-3 px-1">
        <span className="w-8">#</span>
        <span className="flex-1">Name</span>
        <span className="w-32">Popularity</span>
        <span className="w-12 text-right">Sales</span>
      </div>
      <div className="flex flex-col gap-9">
        {products.map(({ rank, name, popularity, barColor, textColor, borderColor }) => (
          <div key={rank} className="flex items-center px-1">
            <span className="w-8 text-[13px] text-gray-400">{rank}</span>
            <span className="flex-1 text-[14px] text-gray-700 font-medium">
              {name}
            </span>
            <div className="w-32 h-1 bg-gray-100 rounded-full overflow-hidden">
              <div
                className={`h-full ${barColor} rounded-full`}
                style={{ width: `${popularity}%` }}
              />
            </div>
            <span
              className={`w-12 text-right text-[12px] font-semibold border rounded-lg px-2 py-0.5 ml-2 ${textColor} ${borderColor}`}
            >
              {popularity}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TopProducts;
