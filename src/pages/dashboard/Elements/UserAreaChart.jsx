import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import { useTheme } from '@mui/material/styles';
import ReactApexChart from 'react-apexcharts';
import { useDispatch, useSelector } from 'react-redux';
import getDateRange from 'utils/getDateRange';
import { getMonthUserCount, getWeekUserCount, getYearUserCount } from 'container/DashBoardContainer/UserCountsContainer/slice';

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

const UserAreaChart = ({ slot }) => {
  const theme = useTheme();
  const { primary, secondary } = theme.palette.text;
  const line = theme.palette.divider;
  const countInLastWeek = useSelector((state) => state.userCount?.userInWeek || []);
  const countInLastMonth = useSelector((state) => state.userCount?.userInMonth || []);
  const countInLastYear = useSelector((state) => state.userCount?.userInYear || []);

  const [options, setOptions] = useState(areaChartOptions);
  const [series, setSeries] = useState([]);

  const getDynamicWeekDays = () => {
    const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const today = new Date().getDay();

    return [...daysOfWeek.slice(today + 1), ...daysOfWeek.slice(0, today + 1)];
  };

  const getLast30Days = () => {
    const days = [];
    const today = new Date();

    for (let i = 30; i > 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      days.push(date.getDate().toString());
    }

    days.push(today.getDate().toString()); // Add today's date

    return days;
  };

  const getDynamicMonths = () => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const currentMonth = new Date().getMonth();

    return [...months.slice(currentMonth + 1), ...months.slice(0, currentMonth + 1)];
  };

  const dispatch = useDispatch();

  useEffect(() => {
    const weekDateRange = getDateRange('week');
    const yearDateRange = getDateRange('year');
    const monthDateRange = getDateRange('month');

    if (weekDateRange?.fromDate && weekDateRange?.toDate) {
      dispatch(
        getWeekUserCount({
          where: {
            fromDt: weekDateRange?.fromDate,
            toDt: weekDateRange?.toDate
          }
        })
      );
      dispatch(
        getMonthUserCount({
          where: {
            fromDt: monthDateRange?.fromDate,
            toDt: monthDateRange?.toDate
          }
        })
      );
      dispatch(
        getYearUserCount({
          where: {
            fromDt: yearDateRange?.fromDate,
            toDt: yearDateRange?.toDate
          }
        })
      );
    }
  }, [dispatch]);

  useEffect(() => {
    setOptions((prevState) => ({
      ...prevState,
      colors: ['#1890ff', '#0050b3'],
      xaxis: {
        categories: slot === 'year' ? getDynamicMonths() : slot === 'month' ? getLast30Days() : getDynamicWeekDays(),
        labels: {
          style: {
            colors: Array(slot === 'year' ? 12 : slot === 'month' ? 31 : 7).fill(secondary)
          }
        },
        axisBorder: {
          show: true,
          color: line
        },
        tickAmount: slot === 'year' ? 11 : slot === 'month' ? 30 : 6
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

  useEffect(() => {
    setSeries([
      {
        name: 'Users',
        data: slot === 'year' ? countInLastYear : slot === 'month' ? countInLastMonth : countInLastWeek
      }
    ]);
  }, [slot, countInLastYear, countInLastMonth, countInLastWeek]);

  return <ReactApexChart options={options} series={series} type="area" height={450} />;
};

UserAreaChart.propTypes = {
  slot: PropTypes.string.isRequired
};

export default UserAreaChart;
