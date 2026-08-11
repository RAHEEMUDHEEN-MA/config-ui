import { getuserTotalCount } from 'container/DashBoardContainer/CardCountConatainer/slice';
import {
  getDirectorsCount,
  getISUCount,
  getOthersCount,
} from 'container/DashBoardContainer/UserCountsContainer/slice';
import React, { useEffect } from 'react';
import Chart from 'react-apexcharts';
import { useDispatch, useSelector } from 'react-redux';
import './UserChart.css'; // Create a CSS file for styling

const UserChart = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getuserTotalCount({}));
    dispatch(getISUCount({}));
    dispatch(getDirectorsCount({}));
    dispatch(getOthersCount({}));
  }, [dispatch]);

  const UserCounts = useSelector((state) => state.userCount);
  const userCount = useSelector((state) => state.cardCounts.userTotalCount);

  const options = {
    series: [
      UserCounts.customerCount,
      UserCounts.VendorCount,
      UserCounts.ISUCount,
      UserCounts.DirectorsCount,
      userCount - UserCounts.customerCount - UserCounts.VendorCount - UserCounts.ISUCount - UserCounts.DirectorsCount
    ],
    chart: {
      type: 'donut'
    },
    labels: ['Customers', 'Vendors', 'ISU', 'Directors', 'Others'],
    responsive: [
      {
        breakpoint: 900,
        options: {
          chart: {
            width: 200
          },
          legend: {
            position: 'bottom'
          }
        }
      }
    ]
  };

  return (
    <div className="chart-container">
      <Chart options={options} series={options.series} type="donut" />
      <div className="chart-label">
        <span className='center-label-span'>Total Users
        <br/>
        {userCount} </span>
      </div>
    </div>
  );
};

export default UserChart;
