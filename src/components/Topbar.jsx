function Topbar() {
  return (
    <header className="py-9 px-10 flex items-center justify-between bg-white">
      <h1 className="text-[36px]  font-semibold">Dashboard</h1>
      <div className="mt-4 flex items-center gap-4 w-full max-w-128.25 h-15">
        <img
          src="/magnifier.png"
          alt="Profile"
          className="w-8 h-8 rounded-full"
        />
        <input
          type="text"
          placeholder="Search..."
          className="px-4 py-2 rounded-2xl  focus:outline-none focus:ring-2 focus:ring-blue-500 text-[18px] font-normal"
        />
      </div>
      <div className="flex items-center gap-4">
        <img src="/United.png" alt="United" className="w-6 h-6 rounded-full" />
        <p className="text-[18px] font-semibold">Eng (US)</p>
        <img
          src="/down.png"
          alt="down arrow"
          className="w-6 h-6 rounded-full"
        />
      </div>
      <div className="flex items-center gap-6">
        <img
          src="/Notifications.png"
          alt="Notifications arrow"
          className="w-12 h-12 rounded-full"
        />
        <img
          src="/profile.png"
          alt="Profile"
          className="w-12 h-12 rounded-full"
        />
        <div>
          <p className="text-[18px] font-semibold">Vignesh</p>
          <p className="text-[14px] text-gray-400">Admin</p>
        </div>
        <img
          src="/down-black.png"
          alt="down-black"
          className="w-4 h-4 rounded-full"
        />
      </div>
    </header>
  );
}

export default Topbar;
