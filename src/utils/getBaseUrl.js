import { toast } from 'sonner';
import config from "config";

export const getBaseUrl = (apiModule) => {
    if (apiModule && config[apiModule]) {
        return config[apiModule];
    }
    if (!apiModule) {
        toast.warn("apiModule is missing in menuConfig! Defaulting to masterDataIp.");
        console.warn("apiModule is missing in menuConfig! Defaulting to masterDataIp.");
    } else {
        toast.warn(`Invalid apiModule '${apiModule}'! Defaulting to masterDataIp.`);
        console.warn(`Invalid apiModule '${apiModule}'! Defaulting to masterDataIp.`);
    }
    return config.masterDataIp;
};