import { FileText } from 'lucide-react';

export const generateMenuItems = (basePath, configs) => {

    return Object.keys(configs).map((key) => {
        const config = configs[key].routerConfigs;
        const menuIcon = config?.icon || FileText;
        const menuTitle = config?.title;
        const menuPath = config?.path;
        return {
            id: key,
            title: menuTitle,
            type: 'item',
            url: `/${basePath}/${menuPath}`,
            icon: menuIcon,
        };
    });
};