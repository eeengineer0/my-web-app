import React from "react";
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
  Filler,
} from "chart.js";

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function GraphCard({ title, labels, data, color }) {
  const chartData = {
    labels: labels || [],
    datasets: [
      {
        label: title,
        data: data || [],
        borderColor: color || "#1e90ff",
        backgroundColor: (context) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 200);
          gradient.addColorStop(0, color + "66"); // 40% opacity
          gradient.addColorStop(1, color + "00"); // 0% opacity
          return gradient;
        },
        fill: true,
        tension: 0.4, // Smooth curves
        pointRadius: 2,
        pointHoverRadius: 5,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false, // Hide legend since we have a card title
      },
      tooltip: {
        mode: "index",
        intersect: false,
      },
    },
    scales: {
      x: {
        display: false, // Hide X axis labels for cleaner look (optional)
        grid: {
          display: false,
        },
      },
      y: {
        grid: {
          color: "#f0f0f0",
        },
        ticks: {
          font: {
            size: 10,
          },
        },
      },
    },
  };

  return (
    <div
      style={{
        background: "white",
        borderRadius: "18px",
        padding: "20px",
        margin: "20px",
        boxShadow: "0px 10px 25px rgba(0,0,0,0.05)",
        width: "360px",
        height: "250px", // Fixed height for consistency
        display: "flex",
        flexDirection: "column",
      }}
    >
      <h3 style={{ margin: "0 0 15px 0", fontSize: "16px", color: "#333" }}>
        {title}
      </h3>
      <div style={{ flex: 1, position: "relative" }}>
        <Line data={chartData} options={options} />
      </div>
    </div>
  );
}
