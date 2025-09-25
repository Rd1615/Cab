import {
  DollarSign,
  Wallet,
  Calendar,
  ArrowDownRight,
  ArrowUpRight,
} from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

export default function DriverEarningsPage() {
  const earningsData = [
    { day: "Mon", amount: 120 },
    { day: "Tue", amount: 180 },
    { day: "Wed", amount: 90 },
    { day: "Thu", amount: 200 },
    { day: "Fri", amount: 160 },
    { day: "Sat", amount: 220 },
    { day: "Sun", amount: 150 },
  ];

  const transactions = [
    {
      id: "TXN-1001",
      type: "Ride",
      date: "2025-09-02 14:20",
      amount: 25,
      status: "Completed",
    },
    {
      id: "TXN-1002",
      type: "Payout",
      date: "2025-09-04 10:00",
      amount: 100,
      status: "Transferred",
    },
    {
      id: "TXN-1003",
      type: "Ride",
      date: "2025-09-06 09:15",
      amount: 18,
      status: "Completed",
    },
    {
      id: "TXN-1004",
      type: "Ride",
      date: "2025-09-07 16:40",
      amount: 40,
      status: "Completed",
    },
  ];

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <Wallet className="text-indigo-600" /> Earnings
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Track your income, payouts, and ride earnings
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-5 rounded-xl shadow hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <h3 className="text-sm text-gray-500">Total Earnings</h3>
            <DollarSign className="text-indigo-600 w-5 h-5" />
          </div>
          <p className="text-2xl font-bold mt-2">$3,240</p>
          <span className="flex items-center text-green-600 text-xs mt-1">
            <ArrowUpRight size={14} /> 12% from last month
          </span>
        </div>

        <div className="bg-white p-5 rounded-xl shadow hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <h3 className="text-sm text-gray-500">Weekly Earnings</h3>
            <Calendar className="text-indigo-600 w-5 h-5" />
          </div>
          <p className="text-2xl font-bold mt-2">$920</p>
          <span className="flex items-center text-green-600 text-xs mt-1">
            <ArrowUpRight size={14} /> 8% higher than last week
          </span>
        </div>

        <div className="bg-white p-5 rounded-xl shadow hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <h3 className="text-sm text-gray-500">Pending Payouts</h3>
            <Wallet className="text-indigo-600 w-5 h-5" />
          </div>
          <p className="text-2xl font-bold mt-2">$150</p>
          <span className="flex items-center text-red-600 text-xs mt-1">
            <ArrowDownRight size={14} /> Awaiting transfer
          </span>
        </div>
      </div>

      {/* Earnings Chart */}
      <div className="bg-white p-6 rounded-xl shadow mb-8">
        <h3 className="font-semibold text-lg mb-4">Weekly Earnings Trend</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={earningsData}>
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="amount"
                stroke="#4F46E5"
                strokeWidth={3}
                dot={{ r: 5, fill: "#4F46E5" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Transactions */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h3 className="font-semibold text-lg mb-4">Recent Transactions</h3>
        <div className="space-y-4">
          {transactions.map((txn) => (
            <div
              key={txn.id}
              className="flex items-center justify-between border-b pb-3 last:border-b-0"
            >
              <div>
                <p className="font-medium text-gray-800">{txn.type}</p>
                <p className="text-sm text-gray-500">{txn.date}</p>
              </div>
              <div className="text-right">
                <p
                  className={`font-semibold ${
                    txn.type === "Payout"
                      ? "text-red-600"
                      : "text-green-600"
                  }`}
                >
                  {txn.type === "Payout" ? `- $${txn.amount}` : `+ $${txn.amount}`}
                </p>
                <p className="text-xs text-gray-400">{txn.status}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
