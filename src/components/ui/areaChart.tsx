import React from 'react';
import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';
import { groupedSubmissionType } from '@/restApi/utils/submission';

interface AreaChartProps {
  data: groupedSubmissionType[]; // groupedSubmissionType[]
  colors?: string[];
  chartStyles?: string;
}

const AreaChart: React.FC<AreaChartProps> = ({ data, colors, chartStyles }) => {
  const labels = data.map((item) => item.day);
  const counts = data.map((item) => item.items.length);

  const chartOptions: ApexOptions = {
    markers: {
      size: 4,
      colors: colors,
      strokeColors: '#fff',
      strokeWidth: 2,
      hover: {
        size: 7,
      },
    },
    xaxis: {
      categories: labels,
    },
    colors,
    tooltip: {
      fillSeriesColor: true,
    },
    dataLabels: {
      enabled: false,
    },
    legend: {
      position: 'bottom',
    },
    responsive: [
      {
        breakpoint: 140,
      },
    ],
  };

  const series = [
    {
      name: 'Submissions',
      data: counts,
    },
  ];

  return (
    <Chart
      options={chartOptions}
      series={series}
      width="100%"
      height="100%"
      type="area"
      className={chartStyles}
    />
  );
};

export default AreaChart;
