import { Users } from "lucide-react";

export const userConfig = {
    title: "Users",
    apiModule: "backendIp",
    apiEndPoint: "/users",
    menuKey: "users",
    routerConfigs: {
        path: "users",
        title: "Users",
        icon: Users,
    },
    defaultSort: {
        sortField: "createdAt",
        sortOrder: "desc",
    },
    tableStructure: {
        showIndex: true,
        columns: [
            { label: "First Name", fieldName: "firstName", type: "text", isSearchParam: true, isSortable: true },
            { label: "Last Name", fieldName: "lastName", type: "text", isSearchParam: true },
            { label: "User Type", fieldName: "userType", type: "text" },
            { label: "Email", fieldName: "email", type: "text" },
            { label: "Phone", fieldName: "phone", type: "text" },
            { label: "Status", fieldName: "status", type: "status" },
            { label: "Created At", fieldName: "createdAt", type: "text", isSortable: true, hidden: true },
        ],
        createForm: {
            enabled: true,
            formId: "createUser",
            buttonLabel: "Add User",
        },
    },
    drawerConfigs: {
        size: 'md',
        editForm: {
            enabled: true,
            formId: "editUser"
        },
        fetchById: true,
        defaultTitle: "User",
        titleField: "firstName",
        items: [
            {
                label: "First Name",
                fieldName: "firstName",
                type: "text",
                size: "sm",
                formConfig: { editable: true, isRequired: true }
            },
            {
                label: "Last Name",
                fieldName: "lastName",
                type: "text",
                size: "sm",
                formConfig: { editable: true, isRequired: true }
            },
            {
                label: "User Type",
                fieldName: "userType",
                type: "text",
                size: "sm",
                formConfig: { editable: true, isRequired: true }
            },
            {
                label: "Email",
                fieldName: "email",
                type: "email",
                size: "sm",
                formConfig: { editable: true, isRequired: true }
            },
            {
                label: "Phone",
                fieldName: "phone",
                type: "text",
                size: "sm",
                formConfig: { editable: true }
            },
            {
                label: "Status",
                fieldName: "status",
                type: "status",
                size: "sm",
                isFilterable: true,
                optionData: {
                    operators: ["eq", "is"],
                    values: [
                        { value: "active" },
                        { value: "inactive" },
                        { value: "suspended" },
                    ],
                },
                formConfig: { editable: true }
            },
        ]
    }
};

export default userConfig;
