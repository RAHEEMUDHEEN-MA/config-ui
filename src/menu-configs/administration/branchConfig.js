import { MapPin } from "lucide-react";

export const branchConfig = {
    title: "Branches",
    apiModule: "backendIp",
    apiEndPoint: "/branch",
    menuKey: "branch",
    routerConfigs: {
        path: "branch",
        title: "Branches",
        icon: MapPin,
    },
    defaultSort: {
        sortField: "createdAt",
        sortOrder: "desc",
    },
    tableStructure: {
        showIndex: true,
        columns: [
            { label: "Branch ID", fieldName: "branch_id", type: "text", isSearchParam: true, isSortable: true },
            { label: "Branch Name", fieldName: "branch_name", type: "text", isSearchParam: true, isSortable: true },
            { label: "Branch Head", fieldName: "branch_head", type: "text" },
            { label: "Phone", fieldName: "phone_1", type: "text" },
            { label: "Email", fieldName: "email", type: "text" },
            { label: "Have Access", fieldName: "haveAccess", type: "boolean" },
            { label: "Created At", fieldName: "createdAt", type: "text", isSortable: true, hidden: true },
        ],
        createForm: {
            enabled: true,
            formId: "createBranch",
            buttonLabel: "Add Branch",
        },
    },
    drawerConfigs: {
        size: 'md',
        editForm: {
            enabled: true,
            formId: "editBranch"
        },
        fetchById: true,
        defaultTitle: "Branch",
        titleField: "branch_name",
        items: [
            {
                label: "Branch ID",
                fieldName: "branch_id",
                type: "text",
                size: "sm",
                formConfig: { editable: true, isRequired: true }
            },
            {
                label: "Branch Name",
                fieldName: "branch_name",
                type: "text",
                size: "sm",
                formConfig: { editable: true, isRequired: true }
            },
            {
                label: "Branch Head",
                fieldName: "branch_head",
                type: "text",
                size: "sm",
                formConfig: { editable: true }
            },
            {
                label: "Address Line 1",
                fieldName: "address_line_1",
                type: "text",
                size: "sm",
                formConfig: { editable: true, isRequired: true }
            },
            {
                label: "Address Line 2",
                fieldName: "address_line_2",
                type: "text",
                size: "sm",
                formConfig: { editable: true }
            },
            {
                label: "PIN Code",
                fieldName: "pin_code",
                type: "text",
                size: "sm",
                formConfig: { editable: true }
            },
            {
                label: "Email",
                fieldName: "email",
                type: "email",
                size: "sm",
                formConfig: { editable: true }
            },
            {
                label: "Phone 1",
                fieldName: "phone_1",
                type: "text",
                size: "sm",
                formConfig: { editable: true }
            },
            {
                label: "Phone 2",
                fieldName: "phone_2",
                type: "text",
                size: "sm",
                formConfig: { editable: true }
            },
            {
                label: "Have Access",
                fieldName: "haveAccess",
                type: "switch",
                size: "sm",
                formConfig: { editable: true }
            },
        ]
    }
};

export default branchConfig;
