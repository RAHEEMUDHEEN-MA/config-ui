import { Presentation } from "lucide-react";

export const classConfig = {
    title: "Classes",
    apiModule: "backendIp",
    apiEndPoint: "/class",
    menuKey: "class",
    routerConfigs: {
        path: "class",
        title: "Classes",
        icon: Presentation,
    },
    defaultSort: {
        sortField: "createdAt",
        sortOrder: "desc",
    },
    tableStructure: {
        showIndex: true,
        columns: [
            { label: "Class Code", fieldName: "classCode", type: "text", isSearchParam: true, isSortable: true },
            { label: "Academic Year", fieldName: "academicYear", type: "text" },
            { label: "Division", fieldName: "division", type: "text" },
            { label: "Batch Type", fieldName: "batchType", type: "text" },
            { label: "Class Head", fieldName: "classHead", type: "text" },
            { label: "Status", fieldName: "status", type: "status" },
            { label: "Created At", fieldName: "createdAt", type: "text", isSortable: true, hidden: true },
        ],
        createForm: {
            enabled: true,
            formId: "createClass",
            buttonLabel: "Add Class",
        },
    },
    drawerConfigs: {
        size: 'md',
        editForm: {
            enabled: true,
            formId: "editClass"
        },
        fetchById: true,
        defaultTitle: "Class",
        titleField: "classCode",
        items: [
            {
                label: "Class Code",
                fieldName: "classCode",
                type: "text",
                size: "sm",
                formConfig: { editable: true, isRequired: true }
            },
            {
                label: "Academic Year",
                fieldName: "academicYear",
                type: "text",
                size: "sm",
                formConfig: { editable: true, isRequired: true }
            },
            {
                label: "Division",
                fieldName: "division",
                type: "text",
                size: "sm",
                formConfig: { editable: true, isRequired: true }
            },
            {
                label: "Batch Type",
                fieldName: "batchType",
                type: "text",
                size: "sm",
                formConfig: { editable: true, isRequired: true }
            },
            {
                label: "Batch Year",
                fieldName: "batchYear",
                type: "text",
                size: "sm",
                formConfig: { editable: true, isRequired: true }
            },
            {
                label: "Batch Month",
                fieldName: "batchMonth",
                type: "text",
                size: "sm",
                formConfig: { editable: true, isRequired: true }
            },
            {
                label: "Class Head",
                fieldName: "classHead",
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
                        { value: "new" },
                        { value: "active" },
                        { value: "completed" },
                    ],
                },
                formConfig: { editable: true }
            },
        ]
    }
};

export default classConfig;
