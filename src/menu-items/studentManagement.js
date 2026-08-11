import { generateMenuItems } from "utils/generateMenuItems";
import studentConfig from "menu-configs/studentManagement/studentConfig";
import trainingPlacementConfig from "menu-configs/studentManagement/trainingPlacementConfig";

const studentManagementMenuConfigs = {
    studentConfig,
    trainingPlacementConfig,
};

const studentManagement = {
    id: 'studentManagement',
    title: 'Student Management',
    type: 'group',
    children: generateMenuItems('student-management', studentManagementMenuConfigs)
};

export default studentManagement;
