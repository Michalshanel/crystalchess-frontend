// src/features/admin/components/RevenueChart.jsx
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const RevenueChart = ({ data }) => {
  // Sample data
  const chartData = data || [
    { month: "Jan", revenue: 45000 },
    { month: "Feb", revenue: 52000 },
    { month: "Mar", revenue: 61000 },
    { month: "Apr", revenue: 72000 },
    { month: "May", revenue: 68000 },
    { month: "Jun", revenue: 85000 },
  ];

  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
        <Bar dataKey="revenue" fill="#722ed1" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default RevenueChart;
