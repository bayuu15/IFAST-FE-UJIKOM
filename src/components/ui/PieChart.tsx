import React from 'react';
import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';

interface PieChartProps {
  series: number[];
  labels: string[];
  colors?: string[];
  className?: string;
}

const PieChart: React.FC<PieChartProps> = ({
  series,
  labels,
  colors,
  className,
}) => {
  const chartOptions: ApexOptions = {
    labels: labels,
    colors: colors,
    tooltip: {
      fillSeriesColor: true,
    },
    plotOptions: {
      pie: {
        expandOnClick: true,
      },
    },
    dataLabels: {
      enabled: false,
    },
    legend: {
      position: 'bottom',
      labels: {
        colors: colors,
      },
    },
    responsive: [
      {
        options: {
          legend: {
            position: 'bottom',
          },
        },
      },
    ],
  };

  return (
    <Chart
      options={chartOptions}
      series={series}
      type="pie"
      className={className}
    />
  );
};

export default PieChart;
