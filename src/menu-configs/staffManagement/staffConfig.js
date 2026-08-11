import { Briefcase } from "lucide-react";

export const staffConfig = {
    title: "Staff",
    apiModule: "backendIp",
    apiEndPoint: "/staff",
    menuKey: "staff",
    routerConfigs: {
        path: "staff",
        title: "Staff",
        icon: Briefcase,
    },
    defaultSort: {
        sortField: "createdAt",
        sortOrder: "desc",
    },
    tableStructure: {
        showIndex: true,
        columns: [
            { label: "Staff ID", fieldName: "staffId", type: "text", isSearchParam: true, isSortable: true },
            { label: "Name", fieldName: "name", type: "text", isSearchParam: true, isSortable: true },
            { label: "Designation", fieldName: "designation", type: "text" },
            { label: "Department", fieldName: "department", type: "text" },
            { label: "Mobile", fieldName: "mobile", type: "text" },
            { label: "Status", fieldName: "status", type: "status" },
            { label: "Created At", fieldName: "createdAt", type: "text", isSortable: true, hidden: true },
        ],
        createForm: {
            enabled: true,
            formId: "createStaff",
            buttonLabel: "Add Staff",
        },
    },
    drawerConfigs: {
        size: 'md',
        editForm: {
            enabled: true,
            formId: "editStaff"
        },
        fetchById: true,
        defaultTitle: "Staff",
        titleField: "name",
        items: [
            {
                label: "Staff ID",
                fieldName: "staffId",
                type: "text",
                size: "sm",
                formConfig: { editable: true, isRequired: true }
            },
            {
                label: "Name",
                fieldName: "name",
                type: "text",
                size: "sm",
                formConfig: { editable: true, isRequired: true }
            },
            {
                label: "Designation",
                fieldName: "designation",
                type: "text",
                size: "sm",
                formConfig: { editable: true }
            },
            {
                label: "Department",
                fieldName: "department",
                type: "text",
                size: "sm",
                formConfig: { editable: true }
            },
            {
                label: "Mobile",
                fieldName: "mobile",
                type: "text",
                size: "sm",
                formConfig: { editable: true, isRequired: true }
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
                        { value: "Active" },
                        { value: "Inactive" },
                    ],
                },
                formConfig: { editable: true }
            },
        ]
    }
};

export default staffConfig;
