import { Link, useLocation } from "react-router-dom";

const navItems = [
  { label: "Dashboard", icon: "/dashboard.png", href: "/" },
  { label: "Leaderboard", icon: "/leaderboard.png", href: "/leaderboard" },
  { label: "Order", icon: "/order.png", href: "/order" },
  { label: "Products", icon: "/products.png", href: "/products" },
  { label: "Sales Report", icon: "/salesReport.png", href: "/sales-report" },
  { label: "Messages", icon: "/messages.png", href: "/messages" },
  { label: "Settings", icon: "/settings.png", href: "/settings" },
  { label: "Sign out", icon: "/signOut.png", href: "/sign-out" },
];

function Sidebar() {
  const { pathname } = useLocation();

  return (
    <aside className="h-dvh w-[345px] py-[50px] px-[46px] flex flex-col">
      <div className="flex items-center gap-6 shrink-0">
        <img src="/icon.png" alt="Dabang icon" className="w-14 h-14" />
        <span className="text-[30px] font-semibold">Dabang</span>
      </div>

      <div className="mt-12 flex flex-col gap-4 overflow-y-auto">
        {navItems.map(({ label, icon, href }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={label}
              to={href}
              className={`flex items-center gap-6 px-6 py-4 rounded-2xl ${isActive ? "bg-[#5D5FEF]" : ""}`}
            >
              <img src={icon} alt={label} className="w-8 h-8" />
              <span className="text-[18px] font-normal">{label}</span>
            </Link>
          );
        })}
      </div>
    </aside>
  );
}

export default Sidebar;
