function Layout({ children }) {
  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg p-5">
        <h1 className="text-xl font-bold mb-8">🏠 HouseAI</h1>

        <nav className="space-y-4">
          <a href="/dashboard" className="block hover:text-blue-600">
            Dashboard
          </a>

          <a
            href="/login"
            onClick={() => localStorage.removeItem("token")}
            className="block text-red-500 hover:text-red-700"
          >
            Logout
          </a>
        </nav>
      </div>

      {/* Main */}
      <div className="flex-1 p-8">
        {children}
      </div>

    </div>
  );
}

export default Layout;