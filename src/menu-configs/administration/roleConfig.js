import { ShieldCheck } from 'lucide-react';

export const roleConfig = {
    title: "Roles",
    apiModule: "backendIp",
    apiEndPoint: "/roles",
    menuKey: "roles",
    routerConfigs: {
        path: "roles",
        title: "Roles",
        icon: ShieldCheck,
    },
    defaultSort: {
        sortField: "createdAt",
        sortOrder: "desc",
    },
    tableStructure: {
        showIndex: true,
        columns: [
            { label: "Role Name", fieldName: "name", type: "text", isSearchParam: true, isSortable: true },
            { label: "Description", fieldName: "description", type: "text" },
            { label: "Status", fieldName: "status", type: "status" },
            { label: "Created At", fieldName: "createdAt", type: "text", isSortable: true, hidden: true },
        ],
        createForm: {
            enabled: true,
            formId: "createRole",
            buttonLabel: "Add Role",
        },
    },
    drawerConfigs: {
        size: 'sm',
        editForm: {
            enabled: true,
            formId: "editRole"
        },
        fetchById: true,
        defaultTitle: "Role",
        titleField: "name",
        items: [
            {
                label: "Role Name",
                fieldName: "name",
                type: "text",
                size: "sm",
                formConfig: { editable: true, isRequired: true }
            },
            {
                label: "Description",
                fieldName: "description",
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
                    ],
                },
                formConfig: { editable: true }
            },
        ]
    }
};

export default roleConfig;
