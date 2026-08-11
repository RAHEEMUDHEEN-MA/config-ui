import { Network } from "lucide-react";

export const trainingPlacementConfig = {
    title: "Training & Placements",
    apiModule: "backendIp",
    apiEndPoint: "/training-placement",
    menuKey: "trainingPlacement",
    routerConfigs: {
        path: "training-placement",
        title: "Training & Placements",
        icon: Network,
    },
    defaultSort: {
        sortField: "createdAt",
        sortOrder: "desc",
    },
    tableStructure: {
        showIndex: true,
        columns: [
            { label: "Title", fieldName: "title", type: "text", isSearchParam: true, isSortable: true },
            { label: "Company", fieldName: "companyName", type: "text", isSearchParam: true },
            { label: "Location", fieldName: "location", type: "text" },
            { label: "Type", fieldName: "type", type: "text" },
            { label: "Status", fieldName: "status", type: "status" },
            { label: "Created At", fieldName: "createdAt", type: "text", isSortable: true, hidden: true },
        ],
        createForm: {
            enabled: true,
            formId: "createTrainingPlacement",
            buttonLabel: "Add Record",
        },
    },
    drawerConfigs: {
        size: 'md',
        editForm: {
            enabled: true,
            formId: "editTrainingPlacement"
        },
        fetchById: true,
        defaultTitle: "Training & Placement",
        titleField: "title",
        items: [
            {
                label: "Title",
                fieldName: "title",
                type: "text",
                size: "sm",
                formConfig: { editable: true, isRequired: true }
            },
            {
                label: "Company",
                fieldName: "companyName",
                type: "text",
                size: "sm",
                formConfig: { editable: true, isRequired: true }
            },
            {
                label: "Location",
                fieldName: "location",
                type: "text",
                size: "sm",
                formConfig: { editable: true }
            },
            {
                label: "Type",
                fieldName: "type",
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
                        { value: "Upcoming" },
                        { value: "Ongoing" },
                        { value: "Completed" },
                    ],
                },
                formConfig: { editable: true }
            },
        ]
    }
};

export default trainingPlacementConfig;
