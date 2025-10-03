// src/pages/admin/DashboardLayout.tsx
import { Link, Outlet } from "react-router-dom";

export default function DashboardLayout() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md">
        <div className="p-6 font-bold text-xl border-b">Journal Admin</div>
        <nav className="p-4 space-y-2">
          <Link
            to="/admin"
            className="block px-4 py-2 rounded hover:bg-yellow-100 font-medium"
          >
            Dashboard Home
          </Link>
          <Link
            to="/admin/pages"
            className="block px-4 py-2 rounded hover:bg-yellow-100 font-medium"
          >
            Manage Pages
          </Link>
          <Link
            to="/admin/issues"
            className="block px-4 py-2 rounded hover:bg-yellow-100 font-medium"
          >
            Manage Issues
          </Link>
          <Link
            to="/admin/submissions"
            className="block px-4 py-2 rounded hover:bg-yellow-100 font-medium"
          >
            Submissions
          </Link>
          <Link
            to="/admin/settings"
            className="block px-4 py-2 rounded hover:bg-yellow-100 font-medium"
          >
            Settings
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  );
}
