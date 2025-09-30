"use client";

import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import {
  DashboardIcon,
  ChatBubbleIcon,
  PersonIcon,
  GearIcon,
} from "@radix-ui/react-icons";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard = () => {
  const stats = {
    totalChatbots: 24,
    totalUsers: 560,
    totalMessages: 13450,
    uptimePercentage: 99.9,
  };

  const chatbotUsageData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
    datasets: [
      {
        label: "Messages Sent",
        data: [400, 600, 750, 800, 1000, 1200, 1400],
        borderColor: "rgb(75, 192, 192)",
        backgroundColor: "rgba(75, 192, 192, 0.2)",
      },
    ],
  };

  const chatbotCreationData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
    datasets: [
      {
        label: "Chatbots Created",
        data: [2, 3, 4, 5, 6, 7, 8],
        borderColor: "rgb(255, 99, 132)",
        backgroundColor: "rgba(255, 99, 132, 0.2)",
      },
    ],
  };

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <div className="hidden md:flex flex-col bg-gray-800 text-white w-20 lg:w-64 h-full shadow-lg">
        <div className="flex flex-col items-center lg:items-start p-4">
          <h2 className="hidden lg:block text-xl font-bold mb-4">Dashboard</h2>
          <nav className="flex flex-col gap-4 w-full">
            <a
              href="#"
              className="flex items-center gap-2 p-2 rounded hover:bg-gray-700 transition"
            >
              <DashboardIcon className="w-6 h-6" />
              <span className="hidden lg:block">Overview</span>
            </a>
            <a
              href="#"
              className="flex items-center gap-2 p-2 rounded hover:bg-gray-700 transition"
            >
              <ChatBubbleIcon className="w-6 h-6" />
              <span className="hidden lg:block">Chatbots</span>
            </a>
            <a
              href="#"
              className="flex items-center gap-2 p-2 rounded hover:bg-gray-700 transition"
            >
              <PersonIcon className="w-6 h-6" />
              <span className="hidden lg:block">Users</span>
            </a>
            <a
              href="#"
              className="flex items-center gap-2 p-2 rounded hover:bg-gray-700 transition"
            >
              <GearIcon className="w-6 h-6" />
              <span className="hidden lg:block">Settings</span>
            </a>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 overflow-y-auto">
        <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white shadow-md rounded-lg p-6">
            <h3 className="text-lg font-semibold">Total Chatbots</h3>
            <p className="text-3xl font-bold">{stats.totalChatbots}</p>
          </div>
          <div className="bg-white shadow-md rounded-lg p-6">
            <h3 className="text-lg font-semibold">Total Users</h3>
            <p className="text-3xl font-bold">{stats.totalUsers}</p>
          </div>
          <div className="bg-white shadow-md rounded-lg p-6">
            <h3 className="text-lg font-semibold">Total Messages</h3>
            <p className="text-3xl font-bold">{stats.totalMessages}</p>
          </div>
          <div className="bg-white shadow-md rounded-lg p-6">
            <h3 className="text-lg font-semibold">Uptime</h3>
            <p className="text-3xl font-bold">{stats.uptimePercentage}%</p>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Chatbot Usage Chart */}
          <div className="bg-white shadow-md rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4">
              Chatbot Usage Over Time
            </h3>
            <Line data={chatbotUsageData} options={{ responsive: true }} />
          </div>

          {/* Chatbot Creation Chart */}
          <div className="bg-white shadow-md rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4">
              Chatbots Created Over Time
            </h3>
            <Line data={chatbotCreationData} options={{ responsive: true }} />
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mt-8">
          <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
          <div className="bg-white shadow-md rounded-lg p-6">
            <ul>
              <li className="mb-4">
                <strong>User123</strong> created a new chatbot{" "}
                <em>"Customer Support Bot"</em>.
              </li>
              <li className="mb-4">
                <strong>User456</strong> sent 150 messages in{" "}
                <em>"Sales Inquiry Bot"</em>.
              </li>
              <li className="mb-4">
                <strong>User789</strong> updated the settings of{" "}
                <em>"Feedback Collector"</em>.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;


