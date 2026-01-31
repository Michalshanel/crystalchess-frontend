// src/features/admin/components/DashboardCharts.jsx
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const DashboardCharts = ({ stats }) => {
  // Sample data - replace with actual data from stats
  const data = [
    { month: "Jan", users: 400, events: 24, bookings: 120 },
    { month: "Feb", users: 500, events: 30, bookings: 150 },
    { month: "Mar", users: 600, events: 35, bookings: 180 },
    { month: "Apr", users: 750, events: 42, bookings: 220 },
    { month: "May", users: 890, events: 48, bookings: 260 },
    { month: "Jun", users: 1020, events: 55, bookings: 310 },
  ];

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line
          type="monotone"
          dataKey="users"
          stroke="#1890ff"
          strokeWidth={2}
        />
        <Line
          type="monotone"
          dataKey="events"
          stroke="#52c41a"
          strokeWidth={2}
        />
        <Line
          type="monotone"
          dataKey="bookings"
          stroke="#faad14"
          strokeWidth={2}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default DashboardCharts;
