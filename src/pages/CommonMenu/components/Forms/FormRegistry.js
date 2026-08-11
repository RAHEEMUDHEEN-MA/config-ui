
import { lazy } from 'react';
import Loadable from 'components/Loadable';

const EditFormRegistry = {
    // editRole: Loadable(lazy(() => import('./EditRole'))),
    editUser: Loadable(lazy(() => import('./User/EditUser'))),

};

const CreateFormRegistry = {
    createuser: Loadable(lazy(() => import('./User/CreateUser'))),
};

export { EditFormRegistry, CreateFormRegistry };
