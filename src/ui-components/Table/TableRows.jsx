import React from 'react';
import PropTypes from 'prop-types';
import TableRow from '@mui/material/TableRow';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import commonStyles from 'assets/style/Style';
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import formatLabel from 'utils/formatLabel';
import formatDate from 'utils/formatDate';
import formatDateTime from 'utils/formatDateTime';
import formatLablelUpper from 'utils/FormatLabelUpper';

const TableRows = ({
  data = [],
  keys = [],
  config = [],
  currentPage = 1,
  pageFilters = { limit: 10 },
  handleOpenModal,
}) => {
  const theme = useTheme();
  const style = commonStyles(theme);
  let returnStyle = '';

  const tableStyle = (listStyle, cellValue) => {
    switch (listStyle.label) {
      case 'Status':
        switch (cellValue) {
          case 'active':
            returnStyle = '#2ECC71';
            break;
          case 'created':
            returnStyle = '#3498DB';
            break;
          case 'suspended':
            returnStyle = '#AAAAAA';
            break;
          default:
            returnStyle = style.listTableBody;
        }
        break;
      case 'Email':
        returnStyle = style.listTableBodyemail;
        break;
      default:
        returnStyle = style.listTableBody;
    }
    return returnStyle;
  };

  let returnData = '';

  const rowCellValue = (key, value) => {
    switch (key.class) {
      case 'desc':
        returnData = value && value.length > 30 ? `${value.substring(0, 30)}...` : value || '--';
        break;
      case 'formatLblId':
        returnData = `${formatLabel(value)}`;
        break;
      case 'formatLablelUpper':
        returnData = `${formatLablelUpper(value)}`;
        break;
      case 'formatDate':
        returnData = `${formatDate(value)}`;
        break;
      case 'formatDateTime':
        returnData = `${formatDateTime(value)}`;
        break;
      case 'incotermId':
        returnData = `${value.toUpperCase()}`;
        break;
      default:
        returnData = value;
    }
    return returnData;
  };

  return (
    <TableBody>
      {data.map((rowItem, rowIndex) => (
        <TableRow
          sx={{
            cursor: "pointer",
            borderTop: "1px solid #fcfcff",
            '&:hover': {
              backgroundColor: "#f2f2f2",
            }
          }}
          onClick={() => handleOpenModal('viewform', rowItem)}
          key={rowIndex}
        >
          <TableCell sx={style.listTableBody}>
            {(currentPage - 1) * pageFilters.limit + rowIndex + 1}
          </TableCell>
          {keys.map((key, i) => (
            <TableCell
              sx={{
                ...tableStyle(config[key], rowItem[key], config[key].label),
                textAlign: i === keys.length - 1 ? 'right' : 'left' // Align last column to right
              }}
              key={i}
            >
              {config[key].label === 'Status' &&
                (rowItem[key] === 'active' || rowItem[key] === 'created' || rowItem[key] === 'suspended') ? (
                  <Box sx={style.tableStatusBox} backgroundColor={returnStyle}>
                    {rowItem[key]}
                  </Box>
                ) : (
                  rowCellValue(config[key], rowItem[key])
                )}
            </TableCell>
          ))}
        </TableRow>
      ))}
    </TableBody>
  );
};

TableRows.propTypes = {
  data: PropTypes.array,
  keys: PropTypes.array,
  config: PropTypes.object,
  hasAction: PropTypes.bool,
  currentPage: PropTypes.number,
  pageFilters: PropTypes.object,
  handleOpenModal: PropTypes.func,
};

export default TableRows;
