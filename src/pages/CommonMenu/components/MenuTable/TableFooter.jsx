import React from 'react';
import Paginate from 'ui-components/Common/Pagination';

const TableFooter = ({
    dataCount,
    page,
    limit,
    onPageChange
}) => {
    return (
        <Paginate
            page={page}
            limit={limit}
            totalCount={dataCount}
            handlePageChange={onPageChange}
        />
    );
};

export default TableFooter;
