import { useRef, forwardRef, useImperativeHandle } from 'react';
import React from 'react';
import { useDispatch } from 'react-redux';
import AddUserForm from './UserForm';
import { createCommonMenuData } from 'container/commonMenuContainer/slice';

const CreateUser = forwardRef(({ handleClose, onRefresh, menuConfig }, ref) => {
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

        delete dataPayload.status;
        delete dataPayload.username;

        dispatch(createCommonMenuData({
            menuConfig: menuConfig,
            data: dataPayload,
            onSuccess: () => {
                handleClose();
                resetForm();
                if (onRefresh) onRefresh();
            }
        }));
    };

    return (
        <AddUserForm
            formtype="addform"
            handleClose={handleClose}
            formRef={formRef}
            onSubmit={handleSubmit}
        />
    )
});

export default CreateUser