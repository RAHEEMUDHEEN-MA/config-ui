import { Wallet } from "lucide-react";

export const accountsConfig = {
    title: "Accounts",
    apiModule: "backendIp",
    apiEndPoint: "/accounts",
    menuKey: "accounts",
    routerConfigs: {
        path: "accounts",
        title: "Accounts",
        icon: Wallet,
    },
    defaultSort: {
        sortField: "createdAt",
        sortOrder: "desc",
    },
    tableStructure: {
        showIndex: true,
        columns: [
            { label: "Account ID", fieldName: "accountId", type: "text", isSearchParam: true, isSortable: true },
            { label: "Account Name", fieldName: "accountName", type: "text", isSearchParam: true },
            { label: "Type", fieldName: "type", type: "text" },
            { label: "Balance", fieldName: "balance", type: "number" },
            { label: "Status", fieldName: "status", type: "status" },
            { label: "Created At", fieldName: "createdAt", type: "text", isSortable: true, hidden: true },
        ],
        createForm: {
            enabled: true,
            formId: "createAccount",
            buttonLabel: "Add Account",
        },
    },
    drawerConfigs: {
        size: 'md',
        editForm: {
            enabled: true,
            formId: "editAccount"
        },
        fetchById: true,
        defaultTitle: "Account",
        titleField: "accountName",
        items: [
            {
                label: "Account ID",
                fieldName: "accountId",
                type: "text",
                size: "sm",
                formConfig: { editable: true, isRequired: true }
            },
            {
                label: "Account Name",
                fieldName: "accountName",
                type: "text",
                size: "sm",
                formConfig: { editable: true, isRequired: true }
            },
            {
                label: "Type",
                fieldName: "type",
                type: "text",
                size: "sm",
                formConfig: { editable: true, isRequired: true }
            },
            {
                label: "Balance",
                fieldName: "balance",
                type: "number",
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
                        { value: "Active" },
                        { value: "Inactive" },
                    ],
                },
                formConfig: { editable: true }
            },
        ]
    }
};

export default accountsConfig;
