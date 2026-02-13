import { Line } from '@ant-design/plots'
import { getCssVar } from '../../../../../../utils';

// Helper function to generate random data
const generateRandomData = (numPoints: number) => {
  const data = [];
  const today = new Date();
  for (let i = 0; i < numPoints; i++) {
    // Create a date for each point (one per day)
    const date = new Date(today);
    date.setDate(today.getDate() - (numPoints - i - 1)); // Subtract days to go backwards
    const formattedDate = date.toLocaleDateString('en-CA'); // 'yyyy-mm-dd' format

    data.push({
      date: formattedDate,
      green: Math.floor(Math.random() * 2000000),  // Random value below 2 million
      yellow: Math.floor(Math.random() * 2000000),
      red: Math.floor(Math.random() * 2000000),
    });
  }
  return data;
};

const LineGraph = () => {
  const data = generateRandomData(365); // 365 days (1 year)

  // Transform the data into the correct format for Ant Design Charts
  const transformedData = data.flatMap((entry) => [
    { date: entry.date, type: 'green', value: entry.green },
    { date: entry.date, type: 'yellow', value: entry.yellow },
    { date: entry.date, type: 'red', value: entry.red },
  ]);

  const config = {
    data: transformedData,
    height: 250,
    xField: 'date',
    yField: 'value',
    seriesField: 'type', // This tells Ant Design Charts that 'type' will differentiate the lines
    colorField: 'type',
    lineStyle: {
      lineWidth: 2,
    },
    scale: {
      color: {
        range: [
          getCssVar('--data-success'),
          getCssVar('--data-warning'),
          getCssVar('--data-error'),
        ],
      },
    },
    areaStyle: {
      fill: 'type',
      fillOpacity: 0,
      stroke: 'type',
      lineWidth: 2,
    },
    point: {
      size: 4,
      shape: 'circle',
      color: 'type',
      style: {
        fill: 'type',
        stroke: null,
        lineWidth: 2,
      },
    },
    axis: {
      x: {
        grid: true,
        gridStroke: '#000',
        gridLineWidth: 1,
        tickCount: 6,
        label: true,
        labelFormatter: (datum: string) => {
          const split = datum.split('-')
          split[0] = split[0].slice(-2)
          return split.reverse().join('.')
        },
      },
      y: {
        label: false,
      }
    },
    legend: false,
    scrollbar: {
      x: { ratio: 0.05 },
    }
  };

  return (
    <div>
      <Line {...config} style={{ width: '300vw', maxHeight: '10rem' }} />
    </div>
  );
};

export default LineGraph;

