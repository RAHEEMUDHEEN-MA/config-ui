import { CreditCard } from "lucide-react";

export const paymentConfig = {
    title: "Payments",
    apiModule: "backendIp",
    apiEndPoint: "/payment",
    menuKey: "payment",
    routerConfigs: {
        path: "payment",
        title: "Payments",
        icon: CreditCard,
    },
    defaultSort: {
        sortField: "createdAt",
        sortOrder: "desc",
    },
    tableStructure: {
        showIndex: true,
        columns: [
            { label: "Receipt No", fieldName: "receiptNo", type: "text", isSearchParam: true, isSortable: true },
            { label: "Student Name", fieldName: "studentName", type: "text", isSearchParam: true },
            { label: "Amount", fieldName: "amount", type: "number" },
            { label: "Payment Date", fieldName: "paymentDate", type: "dateTime" },
            { label: "Payment Mode", fieldName: "paymentMode", type: "text" },
            { label: "Status", fieldName: "status", type: "status" },
            { label: "Created At", fieldName: "createdAt", type: "text", isSortable: true, hidden: true },
        ],
        createForm: {
            enabled: true,
            formId: "createPayment",
            buttonLabel: "Add Payment",
        },
    },
    drawerConfigs: {
        size: 'md',
        editForm: {
            enabled: true,
            formId: "editPayment"
        },
        fetchById: true,
        defaultTitle: "Payment",
        titleField: "receiptNo",
        items: [
            {
                label: "Receipt No",
                fieldName: "receiptNo",
                type: "text",
                size: "sm",
                formConfig: { editable: true, isRequired: true }
            },
            {
                label: "Student Name",
                fieldName: "studentName",
                type: "text",
                size: "sm",
                formConfig: { editable: true, isRequired: true }
            },
            {
                label: "Amount",
                fieldName: "amount",
                type: "number",
                size: "sm",
                formConfig: { editable: true, isRequired: true }
            },
            {
                label: "Payment Date",
                fieldName: "paymentDate",
                type: "dateTime",
                size: "sm",
                formConfig: { editable: true }
            },
            {
                label: "Payment Mode",
                fieldName: "paymentMode",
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
                        { value: "Completed" },
                        { value: "Pending" },
                        { value: "Failed" },
                    ],
                },
                formConfig: { editable: true }
            },
        ]
    }
};

export default paymentConfig;
