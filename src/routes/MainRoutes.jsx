import { lazy } from 'react';
import { Navigate } from 'react-router-dom';
import config from 'config';

// project import
import Loadable from 'components/Loadable';
import MainLayout from 'layout/MainLayout';
import AuthGuard from 'utils/AuthGuard';

const DashboardDefault = Loadable(lazy(() => import('pages/dashboard')));

import RedirectExternal from 'pages/Configurations.js/Configuration';

// ----------------------------------------------------------------
import CommonMenu from 'pages/CommonMenu/index';
import administrationMenuConfigs from 'menu-configs/administration/index';
import studentManagementMenuConfigs from 'menu-configs/studentManagement/index';
import staffManagementMenuConfigs from 'menu-configs/staffManagement/index';
import financeMenuConfigs from 'menu-configs/finance/index';
import inventoryMenuConfigs from 'menu-configs/inventory/index';
// ----------------------------------------------------------------


const generateChildRoutes = (configs) => {
  return Object.keys(configs).map((key) => ({
    path: configs[key]?.routerConfigs?.path,
    element: <CommonMenu menuConfig={configs[key]} />,
  }));
};

// ==============================|| MAIN ROUTING ||============================== //

const MainRoutes = {
  path: '/',
  element: (
    <AuthGuard>
      <MainLayout />
    </AuthGuard>
  ),
  children: [
    {
      path: '',
      element: <Navigate to="/dashboard" replace={true} />
    },
    {
      path: 'dashboard',
      children: [
        {
          path: '',
          element: <DashboardDefault />
        }
      ]
    },
    {
      path: 'administration',
      children: generateChildRoutes(administrationMenuConfigs)
    },
    {
      path: 'student-management',
      children: generateChildRoutes(studentManagementMenuConfigs)
    },
    {
      path: 'staff-management',
      children: generateChildRoutes(staffManagementMenuConfigs)
    },
    {
      path: 'finance',
      children: generateChildRoutes(financeMenuConfigs)
    },
    {
      path: 'inventory',
      children: generateChildRoutes(inventoryMenuConfigs)
    }
  ]
};

export default MainRoutes;
