import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getuserList } from '../../container/DashBoardContainer/UserCountsContainer/slice';
import commonStyles from 'assets/style/Style';

import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';

import Dot from 'components/@extended/Dot';

const headCells = [
  {
    id: 'slno',
    align: 'left',
    disablePadding: false,
    label: 'Sl No'
  },
  {
    id: 'name',
    align: 'left',
    disablePadding: false,
    label: 'Name'
  },
  {
    id: 'email',
    align: 'left',
    disablePadding: true,
    label: 'Email'
  },
  {
    id: 'contact',
    align: 'left',
    disablePadding: false,
    label: 'Contact'
  },
  {
    id: 'status',
    align: 'left',
    disablePadding: false,
    label: 'Status'
  }
];

function OrderTableHead({ order, orderBy }) {
  return (
    <TableHead>
      <TableRow>
        {headCells.map((headCell) => (
          <TableCell
            key={headCell.id}
            align={headCell.align}
            padding={headCell.disablePadding ? 'none' : 'normal'}
            sortDirection={orderBy === headCell.id ? order : false}
          >
            {headCell.label}
          </TableCell>
        ))}
      </TableRow>
    </TableHead>
  );
}

OrderTableHead.propTypes = {
  order: PropTypes.string,
  orderBy: PropTypes.string
};

const OrderStatus = ({ status }) => {
  let color;
  let title;

  switch (status) {
    case 0:
      color = 'warning';
      title = 'Pending';
      break;
    case 1:
      color = 'success';
      title = 'Approved';
      break;
    case 2:
      color = 'error';
      title = 'Rejected';
      break;
    default:
      color = 'primary';
      title = 'None';
  }

  return (
    <Stack direction="row" spacing={1} alignItems="center">
      <Dot color={color} />
      <Typography>{title}</Typography>
    </Stack>
  );
};

OrderStatus.propTypes = {
  status: PropTypes.number
};

export default function OrderTable() {
  const [order] = useState('asc');
  const [orderBy] = useState('trackingNo');

  const theme = useTheme();
  const style = commonStyles(theme);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getuserList({ limit: 10, skip: 0, order: ['createdOn DESC'] }));
  }, [dispatch]);

  const userListData = useSelector((state) => state.userCount);

  const getStatusColor = (status) => {
    switch (status) {
      case 'In Progress':
        return `${theme.palette.status.inprogress}`;
      case 'suspended':
        return `${theme.palette.status.suspended}`;
      case 'created':
        return `${theme.palette.status.created}`;
      case 'Submitted':
        return `${theme.palette.status.submitted}`;
      case 'active':
        return `${theme.palette.status.active}`;
      default:
        return `${theme.palette.status.default}`;
    }
  };

  return (
    <Box>
      <TableContainer
        sx={{
          width: '100%',
          overflowX: 'auto',
          position: 'relative',
          display: 'block',
          maxWidth: '100%',
          '& td, & th': { whiteSpace: 'nowrap' }
        }}
      >
        <Table
          aria-labelledby="tableTitle"
          sx={{
            '& .MuiTableCell-root:first-of-type': {
              pl: 2
            },
            '& .MuiTableCell-root:last-of-type': {
              pr: 3
            }
          }}
        >
          <OrderTableHead order={order} orderBy={orderBy} />
          <TableBody>
            {userListData &&
              userListData.userListData &&
              userListData.userListData.map((item, index) => (
                <TableRow key={item.id}>
                  <TableCell sx={style.listTableBody}>{index + 1}</TableCell>
                  <TableCell sx={style.listTableBody}>{item.firstName}</TableCell>
                  <TableCell sx={style.listTableBody}>{item.email ? item.email.trim() : '-'}</TableCell>
                  <TableCell sx={style.listTableBody}>{item.phone ? item.phone.trim() : '-'}</TableCell>
                  <TableCell sx={style.listTableBody}>
                    <Box
                      sx={style.tableStatusBox}
                      style={{ backgroundColor: getStatusColor(item.status) }}
                      backgroundColor={getStatusColor(item)}
                    >
                      {item.status}
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
