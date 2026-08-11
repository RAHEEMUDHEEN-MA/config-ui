import React from 'react'
import { Button, Box } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import commonStyles from 'assets/style/Style';



const ActionBar = ({ data, handleOpenModal, handleDelete, hasDelete  }) => {

    const theme = useTheme();
    const style = commonStyles(theme);



    return (
        <Box style={style.DrawerActionBtnContainer}>
            <Button
                severity="info"
                variant="contained"
                onClick={() => handleOpenModal('editform', data)}
                sx={style.ActionBtn}
            >
                Edit
            </Button>
            {hasDelete && (
                <Button
                    severity="info"
                    variant="contained"
                    onClick={() => handleDelete(data)}
                    sx={style.ActionBtn}
                >
                    Delete
                </Button>
            )}
        </Box>
    )
}

export default ActionBar