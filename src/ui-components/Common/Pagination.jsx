import React from 'react';
import PropTypes from 'prop-types';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Stack';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
const Paginate = ({ page, limit, totalCount, handlePageChange }) => {


  return (
    totalCount > 0 && (
      <>
        <Box
          sx={{

            margin: "20px",
            justifyContent: 'space-between'
          }}
        >
          <Grid container>
            <Grid item xs={12} md={6} lg={6} sm={5}>
              <Box
                sx={{
                  marginTop: '10px',
                  justifyContent: 'flex-start',
                  color: '#B5B7C0',
                  fontSize: '13px'
                }}
              >
                Showing Data {limit * (page - 1) + 1} to {Math.min(page * limit, totalCount)} of {totalCount} entries
              </Box>
            </Grid>
            <Grid item xs={12} md={6} lg={6} sm={7}>
              <Box
                sx={{
                  marginTop: '10px',
                  justifyContent: 'flex-end',
                  alignItems: 'end'
                }}
              >
                <Stack spacing={2}>
                  <Pagination
                    count={Math.ceil(totalCount / limit)}
                    variant=""
                    shape="rounded"
                    sx={{
                      '& .MuiPaginationItem-root': {
                        borderRadius: '999px',
                        '&.Mui-selected': {
                            backgroundColor: 'brand.dark',
                            color: 'brand.surface',
                            '&:hover': {
                                backgroundColor: 'brand.darkHover',
                            }
                        }
                    }
                    }}
                    page={page}
                    onChange={handlePageChange}

                  />
                </Stack>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </>
    )
  );
};

Paginate.propTypes = {
  limit: PropTypes.number,
  page: PropTypes.number,
  totalCount: PropTypes.number,
  handlePageChange: PropTypes.func
};

export default Paginate;
