import React from 'react'
import MenuTable from './components/MenuTable/index'

const CommonMenu = ({ menuConfig }) => {
    return (
        <div>
            <MenuTable menuConfig={menuConfig} />
        </div>
    )
}

export default CommonMenu