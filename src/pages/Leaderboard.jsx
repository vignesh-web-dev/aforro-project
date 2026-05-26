import { useState, useEffect, useMemo } from "react";

function Leaderboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  const [cityFilter, setCityFilter] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch users");
        return res.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const cities = useMemo(
    () => ["", ...new Set(users.map((u) => u.address.city))],
    [users]
  );

  const filtered = useMemo(() => {
    let result = users;

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (u) =>
          u.name.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q)
      );
    }

    if (cityFilter) {
      result = result.filter((u) => u.address.city === cityFilter);
    }

    result = [...result].sort((a, b) =>
      sortOrder === "asc"
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
    );

    return result;
  }, [users, search, cityFilter, sortOrder]);

  return (
    <div className="bg-white rounded-2xl py-6 px-8">
      <p className="text-[20px] font-bold text-gray-800 mb-6">Leaderboard</p>

      <div className="flex gap-4 mb-6 flex-wrap">
        <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-4 py-2.5 flex-1 min-w-[200px]">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-gray-400 shrink-0">
            <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" strokeLinecap="round" />
          </svg>
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="text-[14px] text-gray-700 outline-none w-full placeholder:text-gray-400"
          />
        </div>

        <select
          value={cityFilter}
          onChange={(e) => setCityFilter(e.target.value)}
          className="border border-gray-200 rounded-xl px-4 py-2.5 text-[14px] text-gray-700 outline-none cursor-pointer"
        >
          <option value="">All Cities</option>
          {cities.filter(Boolean).map((city) => (
            <option key={city} value={city}>{city}</option>
          ))}
        </select>

        <button
          onClick={() => setSortOrder((o) => (o === "asc" ? "desc" : "asc"))}
          className="flex items-center gap-2 border border-gray-200 rounded-xl px-4 py-2.5 text-[14px] text-gray-700 hover:bg-gray-50"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-gray-500">
            <path d="M3 18h6v-2H3v2zm0-5h12v-2H3v2zm0-7v2h18V6H3z" />
          </svg>
          Name: {sortOrder === "asc" ? "A → Z" : "Z → A"}
        </button>
      </div>

      {loading && (
        <div className="flex items-center justify-center py-16">
          <div className="w-8 h-8 border-4 border-[#5D5FEF] border-t-transparent rounded-full animate-spin" />
          <span className="ml-3 text-[15px] text-gray-400">Loading users...</span>
        </div>
      )}

      {error && (
        <div className="flex items-center gap-3 bg-[#FFE2E5] text-[#FA5A7D] px-4 py-3 rounded-xl text-[14px] font-medium">
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 shrink-0">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
          </svg>
          {error}
        </div>
      )}

      {!loading && !error && (
        <>
          <div className="grid grid-cols-4 text-[13px] text-gray-400 font-medium mb-2 px-4">
            <span>Name</span>
            <span>Email</span>
            <span>Company</span>
            <span>City</span>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-12 text-[14px] text-gray-400">
              No users match your search or filters.
            </div>
          ) : (
            <div className="flex flex-col gap-1">
              {filtered.map((user) => (
                <div
                  key={user.id}
                  className="grid grid-cols-4 items-center px-4 py-3 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#5D5FEF] flex items-center justify-center text-white text-[12px] font-semibold shrink-0">
                      {user.name.charAt(0)}
                    </div>
                    <span className="text-[14px] font-medium text-gray-800">{user.name}</span>
                  </div>
                  <span className="text-[14px] text-gray-500">{user.email}</span>
                  <span className="text-[14px] text-gray-700">{user.company.name}</span>
                  <span className="text-[14px] text-gray-500">{user.address.city}</span>
                </div>
              ))}
            </div>
          )}

          <p className="text-[13px] text-gray-400 mt-4">
            Showing {filtered.length} of {users.length} users
          </p>
        </>
      )}
    </div>
  );
}

export default Leaderboard;
