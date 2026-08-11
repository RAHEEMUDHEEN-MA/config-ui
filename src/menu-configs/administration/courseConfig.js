import { BookOpen } from "lucide-react";

export const courseConfig = {
    title: "Courses",
    apiModule: "backendIp",
    apiEndPoint: "/course",
    menuKey: "course",
    routerConfigs: {
        path: "course",
        title: "Courses",
        icon: BookOpen,
    },
    defaultSort: {
        sortField: "createdAt",
        sortOrder: "desc",
    },
    tableStructure: {
        showIndex: true,
        columns: [
            { label: "Course Code", fieldName: "course_code", type: "text", isSearchParam: true, isSortable: true },
            { label: "Course Name", fieldName: "course_name", type: "text", isSearchParam: true, isSortable: true },
            { label: "Duration", fieldName: "course_duration", type: "text" },
            { label: "Course Fee", fieldName: "course_fee", type: "number" },
            { label: "Admission Fee", fieldName: "admission_fee", type: "number" },
            { label: "Status", fieldName: "status", type: "status" },
            { label: "Created At", fieldName: "createdAt", type: "text", isSortable: true, hidden: true },
        ],
        createForm: {
            enabled: true,
            formId: "createCourse",
            buttonLabel: "Add Course",
        },
    },
    drawerConfigs: {
        size: 'md',
        editForm: {
            enabled: true,
            formId: "editCourse"
        },
        fetchById: true,
        defaultTitle: "Course",
        titleField: "course_name",
        items: [
            {
                label: "Course Code",
                fieldName: "course_code",
                type: "text",
                size: "sm",
                formConfig: { editable: true, isRequired: true }
            },
            {
                label: "Course ID",
                fieldName: "course_id",
                type: "text",
                size: "sm",
                formConfig: { editable: true, isRequired: true }
            },
            {
                label: "Course Name",
                fieldName: "course_name",
                type: "text",
                size: "sm",
                formConfig: { editable: true, isRequired: true }
            },
            {
                label: "Course Duration",
                fieldName: "course_duration",
                type: "text",
                size: "sm",
                formConfig: { editable: true, isRequired: true }
            },
            {
                label: "Training Duration",
                fieldName: "training_duration",
                type: "text",
                size: "sm",
                formConfig: { editable: true }
            },
            {
                label: "Course Fee",
                fieldName: "course_fee",
                type: "number",
                size: "sm",
                formConfig: { editable: true, isRequired: true }
            },
            {
                label: "Admission Fee",
                fieldName: "admission_fee",
                type: "number",
                size: "sm",
                formConfig: { editable: true, isRequired: true }
            },
            {
                label: "Reimbursement Fee",
                fieldName: "reimbursement_fee",
                type: "number",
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
                        { value: "Disabled" },
                    ],
                },
                formConfig: { editable: true, isRequired: true }
            },
        ]
    }
};

export default courseConfig;
