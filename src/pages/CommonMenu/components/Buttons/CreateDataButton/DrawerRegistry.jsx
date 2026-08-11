// DrawerRegistry.js
// import Loadable from 'components/Loadable';
import Loadable from 'components/Loadable';
import { lazy } from 'react';

const DrawerRegistry = {
  // createSettlement: Loadable(lazy(() => import('../../Drawers/CreateSettlementDrawer/CreateSettlementDrawer'))),
  // createTeleCall: Loadable(lazy(() => import('../../Drawers/CreateCallDrawer/CreateCallDrawer'))),
  // createUser: Loadable(lazy(() => import('../../Drawers/CreateUserDrawer/CreateUserDrawer'))),
  // createConciliationCamp: Loadable(lazy(() => import('../../Drawers/CreateCampDrawer/CreateCampDrawer'))),
  genericCreate: Loadable(lazy(() => import('../../Drawers/GenericCreateDrawer/GenericCreateDrawer'))),
  createuser: Loadable(lazy(() => import('../../Drawers/GenericCreateDrawer/GenericCreateDrawer'))),

  createisocode: Loadable(lazy(() => import('../../Drawers/GenericCreateDrawer/GenericCreateDrawer'))),
  createisogroup: Loadable(lazy(() => import('../../Drawers/GenericCreateDrawer/GenericCreateDrawer'))),
  createuldcontainertype: Loadable(lazy(() => import('../../Drawers/GenericCreateDrawer/GenericCreateDrawer'))),

};

export default DrawerRegistry;
