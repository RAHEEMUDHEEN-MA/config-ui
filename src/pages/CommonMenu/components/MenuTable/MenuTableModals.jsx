import Loadable from 'components/Loadable';
import React, { lazy } from 'react';
// import Loadable from 'components/Loadable';

const CommonDrawer = Loadable(lazy(() => import('../Drawers/CommonDrawer')));


const MenuTableModals = ({
    drawerType,
    open,
    selectedRow,
    menuConfig,
    onCloseDrawer,
    onRefresh
}) => {
    return (
        <>
            {drawerType === 'default' && menuConfig?.drawerConfigs && (
                <CommonDrawer
                    open={open}
                    selectedRow={selectedRow}
                    menuConfig={menuConfig}
                    handleCloseDrawer={onCloseDrawer}
                    onRefresh={onRefresh}
                />
            )}
        </>
    );
};

export default MenuTableModals;
