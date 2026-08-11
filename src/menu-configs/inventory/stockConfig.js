import { Package } from "lucide-react";

export const stockConfig = {
    title: "Stocks",
    apiModule: "backendIp",
    apiEndPoint: "/stocks",
    menuKey: "stocks",
    routerConfigs: {
        path: "stocks",
        title: "Stocks",
        icon: Package,
    },
    defaultSort: {
        sortField: "createdAt",
        sortOrder: "desc",
    },
    tableStructure: {
        showIndex: true,
        columns: [
            { label: "Item Code", fieldName: "itemCode", type: "text", isSearchParam: true, isSortable: true },
            { label: "Item Name", fieldName: "itemName", type: "text", isSearchParam: true, isSortable: true },
            { label: "Category", fieldName: "category", type: "text" },
            { label: "Quantity", fieldName: "quantity", type: "number" },
            { label: "Unit Price", fieldName: "unitPrice", type: "number" },
            { label: "Status", fieldName: "status", type: "status" },
            { label: "Created At", fieldName: "createdAt", type: "text", isSortable: true, hidden: true },
        ],
        createForm: {
            enabled: true,
            formId: "createStock",
            buttonLabel: "Add Stock",
        },
    },
    drawerConfigs: {
        size: 'md',
        editForm: {
            enabled: true,
            formId: "editStock"
        },
        fetchById: true,
        defaultTitle: "Stock",
        titleField: "itemName",
        items: [
            {
                label: "Item Code",
                fieldName: "itemCode",
                type: "text",
                size: "sm",
                formConfig: { editable: true, isRequired: true }
            },
            {
                label: "Item Name",
                fieldName: "itemName",
                type: "text",
                size: "sm",
                formConfig: { editable: true, isRequired: true }
            },
            {
                label: "Category",
                fieldName: "category",
                type: "text",
                size: "sm",
                formConfig: { editable: true }
            },
            {
                label: "Quantity",
                fieldName: "quantity",
                type: "number",
                size: "sm",
                formConfig: { editable: true, isRequired: true }
            },
            {
                label: "Unit Price",
                fieldName: "unitPrice",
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
                        { value: "In Stock" },
                        { value: "Out of Stock" },
                    ],
                },
                formConfig: { editable: true }
            },
        ]
    }
};

export default stockConfig;
