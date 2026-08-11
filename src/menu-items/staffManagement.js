import { generateMenuItems } from "utils/generateMenuItems";
import staffConfig from "menu-configs/staffManagement/staffConfig";

const staffManagementMenuConfigs = {
    staffConfig,
};

const staffManagement = {
    id: 'staffManagement',
    title: 'Staff Management',
    type: 'group',
    children: generateMenuItems('staff-management', staffManagementMenuConfigs)
};

export default staffManagement;
