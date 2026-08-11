import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';

// material-ui
import { useTheme } from '@mui/material/styles';

// third-party
import ReactApexChart from 'react-apexcharts';
import { useDispatch, useSelector } from 'react-redux';
import { getuserCount } from 'container/DashBoardContainer/UserCountsContainer/slice';
import getLast7Days from 'utils/getLast7Days';
// import { useDispatch, useSelector } from 'react-redux';

// chart options
const areaChartOptions = {
  chart: {
    height: 450,
    type: 'area',
    toolbar: {
      show: false
    }
  },
  dataLabels: {
    enabled: false
  },
  stroke: {
    curve: 'smooth',
    width: 2
  },
  grid: {
    strokeDashArray: 0
  }
};

// ==============================|| USER AREA CHART ||============================== //

const UserAreaChart2 = ({ slot }) => {
  const theme = useTheme();

  const { primary, secondary } = theme.palette.text;
  const line = theme.palette.divider;

  const [options, setOptions] = useState(areaChartOptions);

  const getDynamicWeekDays = () => {
    const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const today = new Date().getDay();

    return [...daysOfWeek.slice(today + 1), ...daysOfWeek.slice(0, today + 1)];
  };

  const getDynamicMonths = () => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const currentMonth = new Date().getMonth();

    return [...months.slice(currentMonth + 1), ...months.slice(0, currentMonth + 1)];
  };

  const [lastWeekCounts, setLastWeekCounts] = useState([]);
  const dispatch = useDispatch();

  const userCount = useSelector((state) => state.cardCounts.userCount || []);

  useEffect(() => {
    const lastWeekDays = getLast7Days();

    lastWeekDays.forEach(day => {
      dispatch(getuserCount({ createdOn: { like: "2024-07-25T09:33:39.509Z", options: 'i' } }));
    });
  }, [dispatch]);

  useEffect(() => {
    if (userCount.length > 0) {
      setLastWeekCounts(prevCounts => [...prevCounts, ...userCount]);
    }
  }, [userCount]);


  useEffect(() => {
    // dispatch(getuserTotalCount())
    setOptions((prevState) => ({
      ...prevState,
      colors: ['#1890ff', '#0050b3'],
      xaxis: {
        categories: slot === 'month' ? getDynamicMonths() : getDynamicWeekDays(),
        labels: {
          style: {
            colors: Array(slot === 'month' ? 12 : 7).fill(secondary)
          }
        },
        axisBorder: {
          show: true,
          color: line
        },
        tickAmount: slot === 'month' ? 11 : 6
      },
      yaxis: {
        labels: {
          style: {
            colors: [secondary]
          }
        }
      },
      grid: {
        borderColor: line
      },
      tooltip: {
        theme: 'light'
      }
    }));
  }, [primary, secondary, line, theme, slot]);

  const [series, setSeries] = useState([
    {
      name: 'Page Views',
      data: lastWeekCounts
      // data: []
    },
    {
      name: 'Sessions',
      data: [0, 43, 14, 56, 24, 105, 68]
    }
  ]);

  useEffect(() => {
    setSeries([
      {
        name: 'Page Views',
        data: slot === 'month' ? [76, 85, 101, 98, 87, 105, 91, 114, 94, 86, 115, 35] : [31, 40, 28, 51, 42, 109, 100]
      },
      {
        name: 'Sessions',
        data: slot === 'month' ? [110, 60, 150, 35, 60, 36, 26, 45, 65, 52, 53, 41] : [11, 32, 45, 32, 34, 52, 41]
      }
    ]);
  }, [slot]);

  return <ReactApexChart options={options} series={series} type="area" height={450} />;
};

UserAreaChart.propTypes = {
  slot: PropTypes.string
};

export default UserAreaChart2;
