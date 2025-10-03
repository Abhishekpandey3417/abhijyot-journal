// src/pages/admin/Home.tsx
import { Link } from "react-router-dom";
import { FaFileAlt, FaBookOpen, FaClipboardList, FaUsers } from "react-icons/fa";
import { AiOutlinePlus, AiOutlineSetting, AiOutlineEye } from "react-icons/ai";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

// Register Chart.js modules
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function AdminHome() {
  // Example chart data
  const chartData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Pages",
        data: [2, 3, 5, 4, 6, 12],
        backgroundColor: "rgba(59, 130, 246, 0.6)", // blue
      },
      {
        label: "Issues",
        data: [1, 1, 2, 2, 3, 8],
        backgroundColor: "rgba(34, 197, 94, 0.6)", // green
      },
      {
        label: "Submissions",
        data: [5, 7, 4, 6, 9, 34],
        backgroundColor: "rgba(139, 92, 246, 0.6)", // purple
      },
      {
        label: "Users",
        data: [15, 18, 20, 25, 30, 102],
        backgroundColor: "rgba(239, 68, 68, 0.6)", // red
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: { enabled: true },
    },
    scales: {
      x: { display: false },
      y: { display: false },
    },
  };

  return (
    <div className="p-6 space-y-8">
      {/* Welcome Card */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-6 rounded-lg shadow-md flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Welcome, Admin!</h1>
          <p className="text-lg">Manage all journal activities, track submissions, and update website content.</p>
        </div>
        <AiOutlineEye size={50} className="opacity-20" />
      </div>

      {/* Stats Cards with mini charts */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white shadow rounded-lg p-4 flex flex-col items-center justify-center gap-2">
          <FaFileAlt className="text-blue-500 text-4xl" />
          <h2 className="text-xl font-semibold text-gray-700">Pages</h2>
          <p className="text-3xl font-bold text-blue-600 mt-2">12</p>
          <div className="w-full h-20 mt-2">
            <Bar data={{
              labels: chartData.labels,
              datasets: [chartData.datasets[0]],
            }} options={chartOptions} />
          </div>
        </div>

        <div className="bg-white shadow rounded-lg p-4 flex flex-col items-center justify-center gap-2">
          <FaBookOpen className="text-green-500 text-4xl" />
          <h2 className="text-xl font-semibold text-gray-700">Issues</h2>
          <p className="text-3xl font-bold text-green-600 mt-2">8</p>
          <div className="w-full h-20 mt-2">
            <Bar data={{
              labels: chartData.labels,
              datasets: [chartData.datasets[1]],
            }} options={chartOptions} />
          </div>
        </div>

        <div className="bg-white shadow rounded-lg p-4 flex flex-col items-center justify-center gap-2">
          <FaClipboardList className="text-purple-500 text-4xl" />
          <h2 className="text-xl font-semibold text-gray-700">Submissions</h2>
          <p className="text-3xl font-bold text-purple-600 mt-2">34</p>
          <div className="w-full h-20 mt-2">
            <Bar data={{
              labels: chartData.labels,
              datasets: [chartData.datasets[2]],
            }} options={chartOptions} />
          </div>
        </div>

        <div className="bg-white shadow rounded-lg p-4 flex flex-col items-center justify-center gap-2">
          <FaUsers className="text-red-500 text-4xl" />
          <h2 className="text-xl font-semibold text-gray-700">Users</h2>
          <p className="text-3xl font-bold text-red-600 mt-2">102</p>
          <div className="w-full h-20 mt-2">
            <Bar data={{
              labels: chartData.labels,
              datasets: [chartData.datasets[3]],
            }} options={chartOptions} />
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-4">
        <Link to="/admin/pages">
          <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded shadow">
            <AiOutlinePlus /> Add/Edit Page
          </button>
        </Link>
        <Link to="/admin/pages">
          <button className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded shadow">
            <AiOutlinePlus /> Add New Issue
          </button>
        </Link>
        <Link to="/admin/pages">
          <button className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded shadow">
            <AiOutlineEye /> Review Submissions
          </button>
        </Link>
        <Link to="/admin/settings">
          <button className="flex items-center gap-2 bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded shadow">
            <AiOutlineSetting /> Site Settings
          </button>
        </Link>
        <Link to="/admin/users">
          <button className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded shadow">
            <FaUsers /> Manage Users
          </button>
        </Link>
      </div>

      {/* Pending Tasks / Recent Activity */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Pending Tasks</h2>
          <ul className="space-y-2">
            <li className="flex justify-between bg-yellow-100 p-2 rounded">
              <span>Review new submission #35</span>
              <span className="text-red-600 font-semibold">Pending</span>
            </li>
            <li className="flex justify-between bg-yellow-100 p-2 rounded">
              <span>Approve page "Mission & Vision"</span>
              <span className="text-green-600 font-semibold">Completed</span>
            </li>
            <li className="flex justify-between bg-yellow-100 p-2 rounded">
              <span>Update submission guidelines</span>
              <span className="text-purple-600 font-semibold">In Progress</span>
            </li>
          </ul>
        </div>

        <div className="bg-white shadow rounded-lg p-4">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Recent Activity</h2>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b">
                <th className="py-2 px-4 text-gray-600">Date</th>
                <th className="py-2 px-4 text-gray-600">Activity</th>
                <th className="py-2 px-4 text-gray-600">User</th>
                <th className="py-2 px-4 text-gray-600">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="py-2 px-4">2025-09-27</td>
                <td className="py-2 px-4">Page "About Journal" updated</td>
                <td className="py-2 px-4">Admin</td>
                <td className="py-2 px-4 text-green-600 font-semibold">Completed</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="py-2 px-4">2025-09-26</td>
                <td className="py-2 px-4">New submission received</td>
                <td className="py-2 px-4">Dr. Smith</td>
                <td className="py-2 px-4 text-purple-600 font-semibold">Pending</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="py-2 px-4">2025-09-25</td>
                <td className="py-2 px-4">Issue #8 published</td>
                <td className="py-2 px-4">Admin</td>
                <td className="py-2 px-4 text-green-600 font-semibold">Completed</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
