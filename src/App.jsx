import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Dashboard from "./pages/Dashboard";
import Leaderboard from "./pages/Leaderboard";
import Order from "./pages/Order";
import Products from "./pages/Products";
import SalesReport from "./pages/SalesReport";
import Messages from "./pages/Messages";
import Settings from "./pages/Settings";
import SignOut from "./pages/SignOut";

function App() {
  return (
    <BrowserRouter>
      <div className="flex">
        <Sidebar />
        <div className="flex flex-col flex-1 min-h-dvh bg-gray-50">
          <Topbar />
          <main className="px-10 pb-10 pt-6 flex flex-col gap-8 flex-1">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/leaderboard" element={<Leaderboard />} />
              <Route path="/order" element={<Order />} />
              <Route path="/products" element={<Products />} />
              <Route path="/sales-report" element={<SalesReport />} />
              <Route path="/messages" element={<Messages />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/sign-out" element={<SignOut />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
