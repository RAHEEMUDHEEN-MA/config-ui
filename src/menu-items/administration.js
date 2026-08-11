import { generateMenuItems } from "utils/generateMenuItems";
import branchConfig from "menu-configs/administration/branchConfig";
import courseConfig from "menu-configs/administration/courseConfig";
import classConfig from "menu-configs/administration/classConfig";
import roleConfig from "menu-configs/administration/roleConfig";
import userConfig from "menu-configs/administration/userConfig";

const administrationMenuConfigs = {
    branchConfig,
    courseConfig,
    classConfig,
    roleConfig,
    userConfig,
};

const administration = {
    id: 'administration',
    title: 'Administration',
    type: 'group',
    children: generateMenuItems('administration', administrationMenuConfigs)
};

export default administration;
