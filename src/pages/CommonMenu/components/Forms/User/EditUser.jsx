import { useRef, forwardRef, useImperativeHandle } from 'react';
import React from 'react';
import { useDispatch } from 'react-redux';
import AddUserForm from './UserForm';
import { updateCommonMenuDataByID } from 'container/commonMenuContainer/slice';

const EditUser = forwardRef(({ handleClose, onRefresh, menuConfig, data, disabled, onSuccess }, ref) => {
    const formRef = useRef(null);
    const dispatch = useDispatch();

    useImperativeHandle(ref, () => ({
        submit: () => {
            if (formRef.current) {
                formRef.current.submitForm();
            }
        }
    }));

    const handleSubmit = (values, { resetForm }) => {
        const dataPayload = { ...values };

        delete dataPayload.password;

        dispatch(updateCommonMenuDataByID({
            menuConfig: menuConfig,
            id: data?.id,
            data: dataPayload,
            onSuccess: (updatedData) => {
                if (onRefresh) onRefresh();
                if (onSuccess) onSuccess(updatedData);
            }
        }));
    };

    return (
        <AddUserForm
            formtype="editform"
            data={data}
            handleClose={handleClose}
            formRef={formRef}
            onSubmit={handleSubmit}
            disabled={disabled}
        />
    )
});

export default EditUser