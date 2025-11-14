// Inline NavLinks component to avoid missing module import
function NavLinks() {
  return (
    <nav className="p-4">
      <ul className="space-y-2">
        <li>
          <a href="/dashboard" className="block px-3 py-2 rounded hover:bg-blue-100">
            Overview
          </a>
        </li>
        <li>
          <a href="/dashboard/reports" className="block px-3 py-2 rounded hover:bg-blue-100">
            Reports
          </a>
        </li>
        <li>
          <a href="/dashboard/settings" className="block px-3 py-2 rounded hover:bg-blue-100">
            Settings
          </a>
        </li>
      </ul>
    </nav>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-blue-50 border-r">
        <div className="p-6 bg-blue-600 text-white text-2xl font-bold">
          🌐 Acme Dashboard
        </div>
        <NavLinks />
      </aside>

      {/* Main content */}
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
