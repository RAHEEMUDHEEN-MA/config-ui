import { generateMenuItems } from "utils/generateMenuItems";
import stockConfig from "menu-configs/inventory/stockConfig";

const inventoryMenuConfigs = {
    stockConfig,
};

const inventory = {
    id: 'inventory',
    title: 'Inventory',
    type: 'group',
    children: generateMenuItems('inventory', inventoryMenuConfigs)
};

export default inventory;
