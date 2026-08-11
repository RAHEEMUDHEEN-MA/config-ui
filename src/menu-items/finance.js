import { generateMenuItems } from "utils/generateMenuItems";
import paymentConfig from "menu-configs/finance/paymentConfig";
import accountsConfig from "menu-configs/finance/accountsConfig";

const financeMenuConfigs = {
    paymentConfig,
    accountsConfig,
};

const finance = {
    id: 'finance',
    title: 'Finance',
    type: 'group',
    children: generateMenuItems('finance', financeMenuConfigs)
};

export default finance;
