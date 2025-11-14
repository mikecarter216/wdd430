import NavLinks from "../ui/dashboard/nav-links";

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
