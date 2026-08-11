// CommonTab.js
import React, { useEffect, useState, useCallback } from 'react';
import { Grid } from '@mui/material';
import { useSelector } from 'react-redux';
import FieldRenderer from '../FieldRenderer/index';
// import FieldRenderer from 'ui-component/FieldRenderer/FieldRenderer';
import ValueRenderer from '../ValueRenderer';



const CommonTab = ({ dataRow, tabItems, menuConfig, haveTabs, tabMode, formik }) => {

  const [selectedData, setSelectedData] = useState(dataRow);
  const user1 = JSON.parse(localStorage.getItem('user'));
  const user2 = useSelector((state) => state.login?.data?.user);
  const role = user2?.role || user1?.role;

  useEffect(() => {
    setSelectedData(dataRow);
  }, [dataRow]);

  const isButtonAccessible = useCallback(
    (item) => true,
    [role]
  );

  const updateSelectedData = (data) => {
    setSelectedData(data)
  }

  return (
    <div >
      {selectedData && (
        <Grid
          sx={{
            maxHeight: haveTabs ? '70vh' : '77vh',
            overflowY: 'auto',
            paddingRight: 1,
            pt: '20px',
            pb: '50px',
            '&::-webkit-scrollbar': { width: '6px' },
            '&::-webkit-scrollbar-track': { borderRadius: '10px' },
            '&::-webkit-scrollbar-thumb': {
              backgroundColor: '#cfcccc',
              borderRadius: '10px',
            },
          }}
          container
          spacing={2}
        >
          {tabItems?.map((item, index) => (
            <React.Fragment key={index}>
              {tabMode === 'edit' ? (
                !item.readOnly && (
                  <FieldRenderer
                    item={item}
                    data={selectedData}
                    menuConfig={menuConfig}
                    role={role}
                    isButtonAccessible={isButtonAccessible}
                    updateSelectedData={updateSelectedData}
                    mode={tabMode}
                    formik={formik}
                  />
                )
              ) : (
                <ValueRenderer
                  item={item}
                  data={selectedData}
                  role={role}
                />
              )}
            </React.Fragment>
          ))}
        </Grid>
      )}
    </div>
  );
};

export default CommonTab;