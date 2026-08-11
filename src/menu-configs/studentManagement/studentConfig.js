import { GraduationCap } from "lucide-react";

export const studentConfig = {
    title: "Students",
    apiModule: "backendIp",
    apiEndPoint: "/student",
    menuKey: "student",
    routerConfigs: {
        path: "student",
        title: "Students",
        icon: GraduationCap,
    },
    defaultSort: {
        sortField: "createdAt",
        sortOrder: "desc",
    },
    tableStructure: {
        showIndex: true,
        columns: [
            { label: "Admission No", fieldName: "admissionNo", type: "text", isSearchParam: true, isSortable: true },
            { label: "Name", fieldName: "name", type: "text", isSearchParam: true, isSortable: true },
            { label: "Course Name", fieldName: "courseName", type: "text" },
            { label: "Mobile", fieldName: "mobile", type: "text" },
            { label: "Email", fieldName: "email", type: "text" },
            { label: "Pending Fee", fieldName: "pendingFeeAmount", type: "number" },
            { label: "Status", fieldName: "status", type: "status" },
            { label: "Created At", fieldName: "createdAt", type: "text", isSortable: true, hidden: true },
        ],
        createForm: {
            enabled: true,
            formId: "createStudent",
            buttonLabel: "Add Student",
        },
    },
    drawerConfigs: {
        size: 'lg',
        editForm: {
            enabled: true,
            formId: "editStudent"
        },
        fetchById: true,
        defaultTitle: "Student",
        titleField: "name",
        items: [
            {
                label: "Admission No",
                fieldName: "admissionNo",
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
                label: "Mobile",
                fieldName: "mobile",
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
                label: "Course Name",
                fieldName: "courseName",
                type: "text",
                size: "sm",
                formConfig: { editable: true }
            },
            {
                label: "Total Paid Fee",
                fieldName: "totalPaidFee",
                type: "number",
                size: "sm",
                formConfig: { editable: true }
            },
            {
                label: "Pending Fee",
                fieldName: "pendingFeeAmount",
                type: "number",
                size: "sm",
                formConfig: { editable: true }
            },
            {
                label: "Gender",
                fieldName: "gender",
                type: "text",
                size: "sm",
                formConfig: { editable: true }
            },
            {
                label: "DOB",
                fieldName: "dob",
                type: "dateTime",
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

export default studentConfig;
