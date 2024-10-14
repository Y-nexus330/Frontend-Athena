import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  Title,
  CategoryScale,
} from "chart.js";

ChartJS.register(LineElement, PointElement, LinearScale, Title, CategoryScale);

const LineChart = ({ timeData, priceData, ticker }) => {
  // Function to reduce the number of labels
  const reduceLabels = (labels, interval) => {
    return labels.map((label, index) => (index % interval === 0 ? label : ""));
  };

  // Define the interval for displaying labels (e.g., every 7 days)
  const labelInterval = 5;
  const reducedTimeData = reduceLabels(timeData, labelInterval);

  const data = {
    labels: timeData,
    datasets: [
      {
        label: "Price",
        data: priceData,
        borderColor: "#000000",
        backgroundColor: "rgba(0,0,0,0.2)",
        pointBorderColor: "rgba(0,0,0,1)",
        pointBackgroundColor: "#fff",
      },
    ],
  };

  const options = {
    responsive: true,
    animation: {
      duration: 0, // General animation time
    },
    hover: {
      animationDuration: 0, // Duration of animations when hovering an item
    },
    responsiveAnimationDuration: 0,

    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: `Price Over Time ("${ticker}")`,
      },
    },
    scales: {
      x: {
        type: "category",
        ticks: {
          callback: function (value, index) {
            // Only display labels at the specified interval
            return reducedTimeData[index];
          },
          minRotation: 0,
          maxRotation: 0,
        },
      },
    },
  };

  return (
    <div>
      <Line data={data} options={options} />
    </div>
  );
};

export default LineChart;
