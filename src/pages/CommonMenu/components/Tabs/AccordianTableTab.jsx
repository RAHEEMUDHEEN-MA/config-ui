import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
// import AccordianTable from 'ui-component/AccordianTable';
import { getDataByFilter } from 'container/commonMenuContainer/slice';
// import AccordianTable from 'ui-component/AccordianTable';
import { veriticalScrollbarStyle } from 'utils/veriticalScrollbarStyle';
import { Box, Grid } from '@mui/material';
// import LoadingLottie from 'ui-component/LoadingLottie';
import AccordianTable from 'ui-component/AccordianTable/AccordianTable';
import { useGetCurrentUser } from 'hooks/useGetCurrentUser';
import Loading from 'ui-components/Common/LoadingData/Loading';

const AccordianTableTab = ({ dataRow, tableConfig }) => {
    const { apiEndPoint, apiType, apifilterConfig, apiSortConfig, tableHeadConfig, dataConfig, addDataConfig } = tableConfig
    const dispatch = useDispatch();
    const data = useSelector((state) => state.commonMenu.dataByFilter);
    const isLoading = useSelector((state) => state.commonMenu.loading);
    const user = useGetCurrentUser()
    const isCreatable = addDataConfig?.enabled


    useEffect(() => {

        if (!dataRow?.[apifilterConfig?.valueField]) {
            return
        }
        let filterData = null
        filterData = { [apifilterConfig?.keyField]: dataRow?.[apifilterConfig?.valueField] }

        dispatch(getDataByFilter({
            docName: apiEndPoint,
            fliterData: filterData,
            sortField: apiSortConfig?.sortField,
            sortOrder: apiSortConfig?.sortOrder,
            apiType: apiType,
            size: 100
        }))
    }, [dataRow]);


    if (isLoading) {
        return (
            <Grid container justifyContent="center" alignItems="center" sx={{ height: '25vh' }}>
                <Loading />
            </Grid>
        );
    }

    return (

        <Box sx={{
            ...veriticalScrollbarStyle,
            maxHeight: "70vh",
            overflowY: "auto",
            marginY: "8px",
            marginTop: "8px", padding: "4px", paddingBottom: "0px", border: "2px dashed rgba(222, 222, 222, 0.7)", borderRadius: "10px"
        }}>
            {isLoading || !data?.length}
            <AccordianTable
                data={data}
                parentData={dataRow}
                tableHeadConfig={tableHeadConfig}
                dataConfig={dataConfig}
                addDataConfig={addDataConfig}
                isCreatable={isCreatable}
            />
        </Box>
    );
};

export default AccordianTableTab;
