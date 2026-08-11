const userManagementStyles = (theme) => ({
    filterContainer: {
        display: 'flex',
        width: '100%'
    },

    filterFormControl: {
        width: 150,
        height: '45px',
        marginRight: '10px'
    },

    roleFilterFormControl: {
        width: 150,
        height: '45px'
    },

    filterSelectHeight: {
        height: '48px'
    },

    roleMenuProps: {
        PaperProps: {
            styles: {
                maxHeight: '300px'
            }
        }
    },

    chipContainerMargin: {
        margin: 'auto'
    },

    clearAllMenuItem: {
        '&:hover': {
            color: '#1193F4',
            textDecoration: 'underline'
        }
    },

    clearAllText: {
        color: '#1193F4',
        fontWeight: 500
    },

    // ===== AddUser Component Styles =====

    labelText: {
        color: 'black'
    },

    requiredAsterisk: {
        color: 'red'
    },

    errorMessage: {
        color: '#f54d4f',
        fontSize: 12
    },

    passwordField: {
        ...theme.typography.customInput,
        backgroundColor: 'white',
        borderBottom: 'none !important',
        '& .MuiFilledInput-root': {
            backgroundColor: 'white',
            border: '1px solid #E6E6E6',
            borderRadius: '12px',
            '&:hover': {
                boxShadow: `0 0 2px ${theme.palette.primary.main}`,
                backgroundColor: 'white'
            },
            '&.Mui-focused': {
                boxShadow: `0 0 2px ${theme.palette.primary.main}`,
                borderColor: theme.palette.primary.main
            }
        },
        '& .MuiFilledInput-underline:before': {
            borderBottom: 'none !important'
        },
        '& .MuiFilledInput-underline:after': {
            borderBottom: `1px solid ${theme.palette.primary.main}`
        },
        '&.MuiFormControl-root': {
            input: {
                backgroundColor: '#FFFFFF',
                color: '#515151',
                fontSize: '16px',
                borderRadius: '12px'
            },
            label: {
                color: '#1B1B1B',
                opacity: '.5',
                fontSize: '16px'
            }
        }
    },

    submitButtonContainer: {
        margin: 'auto'
    }
});

export default userManagementStyles;
