# Developer Guide: Generic Menu System

Instead of writing React components for every new entity (e.g., "Air Carriers", "Ports", "Users"), you simply create a **JSON Configuration File**. The system reads this config and automatically generates the Table, Search, Filter, Sort, Create/Edit Forms, and Validation logic.

---

## How to Add a New Menu (in 5 minutes)

### 1. Create the Config File
Use the backend schema or a sample API response to understand the menu structure.
Create a new file in `src/menu-configs/<module>/<Entity>MenuConfig.js`.
*Example*: `src/menu-configs/air/ProductTypeMenuConfig.js`

```javascript
const productTypeMenuConfig = {
    title: "Product Types",
    apiEndPoint: "/product-types", // API resource path
    apiModule: "masterDataIp",      // Which api module to hit (eg:is it from sea ,air)
    menuKey: "productTypes",       // Unique key - this is important, this key is used in redux-state level to prevent mixing of data and so on
    
    // 1. Table Columns
    tableStructure: {
        columns: [
            { label: "Type Name", fieldName: "name", type: "text", isSortable: true },
            { label: "Code", fieldName: "code", type: "text" },
            { label: "Status", fieldName: "status", type: "status" }
        ],
        createForm: {
            enabled: true,
            formId: "genericCreate", // Standard form ID -
        }
    },

    // 2. Form (Drawer) Fields
    drawerConfigs: {
        defaultTitle: "Product Type",
        titleField: "name",
        items: [
            {
                label: "Product Name",
                fieldName: "name",
                type: "text",
                formConfig: { isRequired: true }
            },
            {
                label: "Max Speed",
                fieldName: "speed",
                type: "number",
                formConfig: { min: 0, max: 2000 }
            }
        ]
    }
};
export default productTypeMenuConfig;
```

### 2. Register the Menu

After creating your config file, you need to tell the app about it. This involves 4 sub-steps.

#### A. Export from `menu-configs`
Open `src/menu-configs/<module>/index.js` and export your new config.

*Example*: `src/menu-configs/air/index.js`
```javascript
import productTypeMenuConfig from './ProductTypeMenuConfig'; // Import your new file

const airMenuConfigs = {
    // ... existing configs
    productTypes: productTypeMenuConfig, // Add it here
};

export default airMenuConfigs;
```

#### B. Create/Update the Menu Item
The sidebar structure is defined in `src/menu-items/`. Open or create the file for your module (e.g., `src/menu-items/Air.js`).

```javascript
import { generateMenuItems } from "utils/generateMenuItems";
import airMenuConfigs from "menu-configs/air/index"; // Import the collection from Step A

const air = {
  id: 'air',
  title: 'Air',
  type: 'group',
  children: generateMenuItems('air', airMenuConfigs), // Auto-generates children from config
}

export default air;
```

#### C. Register in Main Menu
Open `src/menu-items/index.js` and add your module to the list.

```javascript
import air from './Air'; // Import from Step B

const menuItems = {
  items: [
    // ... other items
    air, // Add it to the array
  ]
};

export default menuItems;
```

#### D. Register Routes
Finally, map the URL paths to your configs in `src/routes/MainRoutes.jsx`.

```javascript
import airMenuConfigs from 'menu-configs/air/index'; // Import from Step A

// ...

const MainRoutes = {
  // ...
  children: [
    // ...
    {
      path: 'air', // Base path for the module
      // This helper function creates routes for each key in airMenuConfigs
      children: generateChildRoutes(airMenuConfigs) 
    },
    // ...
  ]
};
```

### 3. Register Validation Logic (Optional)
If you rely on auto-generation, ensure [processAutoGenerateMap.js](file:///c:/Users/Raheem/Work%20Space/gen-ui/src/utils/processAutoGenerateMap.js) supports your needs or that [formValidation.js](file:///c:/Users/Raheem/Work%20Space/gen-ui/src/utils/formValidation.js) supports your field types.

---

## Configuration Reference

### 1. Table Columns (`tableStructure.columns`)
These properties define how the **Data Table** looks.

| Property | Type | Description |
| :--- | :--- | :--- |
| `label` | string | Header text. |
| `fieldName` | string | Key in the API response object. |
| `type` | string | **Special Rendering**. See list below. |
| `isSortable` | boolean | Enables sorting on this column. |
| `isSearchParam`| boolean | Includes this column in the global search. |
| `align` | string | `left` (default), `center`, `right`. |
| `minWidth` | string | e.g., `"150px"`. |

**Supported Column Types (`type`):**
*   `text` (Default): Simple text.
*   `cash`: Formats with commas (e.g., `1,000`).
*   [date](file:///c:/Users/Raheem/Work%20Space/gen-ui/src/pages/CommonMenu/components/Tabs/CommonTab.jsx#27-30): Formats as `DD-MMM-YYYY`.
*   `dateTime`: Formats as `DD-MMM-YYYY HH:mm`.
*   `time`: Formats as `HH:mm`.
*   `status`: Renders a Status badge (Active/Inactive).
*   `distance`: Divides by 1000 and adds "Km".
*   `enum`: Uses `valueMap` to map keys to text (e.g., `{ "A": "Active" }`).
*   `combined`: Joins multiple fields. Requires `fields: [{fieldName: "a"}, {fieldName: "b"}]`.

### 2. Form Fields (`drawerConfigs.items`)
These properties define the **Create/Edit Drawer**.

| Property | Type | Description |
| :--- | :--- | :--- |
| `label` | string | Input label. |
| `fieldName` | string | Key to send in API payload. |
| `type` | string | **Input Type**. See list below. |
| `size` | string | Width of input (`sm`, [md](file:///c:/Users/Raheem/Work%20Space/gen-ui/README.md), `xl`, `xxl`). |
| `formConfig` | object | Validation rules (see Validation section). |

**Supported Input Types (`type`):**
*   `text`, `textarea`, `email`, `number`, `phone`, `password`
*   [date](file:///c:/Users/Raheem/Work%20Space/gen-ui/src/pages/CommonMenu/components/Tabs/CommonTab.jsx#27-30), `time`, `year`, `objectDate`
*   `select`, `autocomplete`
*   `checkbox`, `boolean`
*   `coordinates` (Lat/Lng array)

### 3. Validation (`formConfig`)
Applies to `drawerConfigs.items[].formConfig`.

| Property | Type | Description |
| :--- | :--- | :--- |
| `isRequired` | boolean | Field cannot be empty. |
| `editable` | boolean | Can be edited in "Edit Mode". |
| `max`, `min` | number | For number inputs. |
| `maxLength` | number | For text inputs. |
| `pattern` | regex | Regex string for validation. |
| `validation` | func | **Advanced**: Custom validation function. |

---

## "Auto Generate Map" (The Middleware/interceptor)
Use `autoGenerateMap` to transform form values before submission.
This keeps API-specific formatting logic out of the common form component.


**Example: Splitting a Name**
```javascript
{
    fieldName: "fullName", // Input field
    autoGenerateMap: {
        "firstName": {
            "formatter": "splitStringToObject", //  Transformer
            "config": { "source": "fullName", "itemKey": 0 }
        }
    }
}
```
**Available Formatters**:
*   `splitStringToObject`: Splits string by space, picks index.
*   `combineToArray`: Combines multiple fields into an array.
*   `constantValue`: Hardcodes a value.
*   `copyValue`: Copies one field to another.

> **Warning**: Ensure you use the exact string keys for formatters. Check the console for warnings if something isn't working.

---

##  Troubleshooting
*   **Field not showing?** Check `drawerConfigs.items`.
*   **Validation not working?** Check `formConfig`.
*   **Data not saving?** Check `fieldName` matches the API exactly.
*   **"Priority is not defined" error?** Avoid using type `priority` in columns, it is currently broken.

---

##  Extending the System

### How to Add a New Field Type
If you need a new input type (e.g., `color-picker`):

1.  **Create the Component**: 
    *   Navigate to `src/pages/CommonMenu/components/FieldRenderer/Fields/`.
    *   Create `ColorPickerField.jsx`.

2.  **Register the Component**:
    *   Open `src/pages/CommonMenu/components/FieldRenderer/FieldMapper.jsx`.
    *   Import your new component.
    *   Add a case to the `switch(type)` statement:
    ```javascript
    case 'color-picker':
        return <ColorPickerField {...sharedProps} {...formikProps} />;
    ```

    *   Add a case to `buildValidationSchema` if you need special validation (e.g., hex code format).

---

##  Working with Dropdowns (Reference Data)
To populate a dropdown (`type: "select"` or `"autocomplete"`) from an API, use `optionData`.

### Configuration
```javascript
{
    label: "Manager",
    fieldName: "manager",
    type: "select",
    optionData: {
        // 1. Source
        apiModule: "backendIp",          // Microservice alias
        apiEndPoint: "/users",        // API Path
        
        // 2. Data Mapping
        dataKey: "users",             // Key in the API response containing the array
        valueKey: "userId",           // Field to save (e.g., 'id')
        labelKey: "fullName",         // Field to display (e.g., 'name')

        // 3. Filtering (Optional)
        baseFilter: {                 // API Query Params
            role: "regionalManager"
        },
        
        // 4. Auto-Populate other fields on select (Optional)
        onSelectMap: {
            // When user is selected, copy 'email' (from source) to 'managerEmail' (in form)
            "managerEmail": "email",
            "managerId": "id"
        }
    }
}
```

### How it Works
1.  **`SelectField.jsx`** checks if `optionData` exists.
2.  It dispatches `getReferenceData` action.
3.  The Saga fetches data from `apiEndPoint`.
4.  Data is stored in Redux under `state.referenceData.data[dataKey]`.
5.  This cache is shared across the app, preventing redundant calls.

### Cascading / Dependent Dropdowns (`dependsOn`)
When a dropdown's options depend on the selection of another field (e.g., "Menu" depends on "Module"), use the `dependsOn` property inside `optionData`.

```javascript
// Parent field — a normal select
{
    label: "Module",
    fieldName: "module",
    type: "select",
    optionData: {
        apiModule: "backendIp",
        apiEndPoint: "/menu-config-module-definitions",
        dataKey: "menuConfigModuleDefinitions",
        mappingKey: "module",
    },
    formConfig: { editable: true, isRequired: true }
},

// Child field — depends on parent
{
    label: "Menu",
    fieldName: "menu",
    type: "select",
    optionData: {
        apiModule: "backendIp",
        apiEndPoint: "/menu-config-definitions",
        dataKey: "menuConfigDefinitions",
        valueKey: "menu",
        labelKey: "menu",
        mappingKey: "menu",
        dependsOn: {
            field: "module",        // Form field to watch
            filterKey: "module",    // Sent as baseFilter: { module: { eq: <value> } }
        },
    },
    formConfig: { editable: true, isRequired: true }
},
```

**Behavior:**
*   The child dropdown is **disabled** until the parent has a value.
*   When the parent value **changes**, the child field **auto-clears** and its cached options are flushed.
*   New options are **fetched automatically** with the parent value as a `baseFilter`.

---

##  Custom Forms
Sometimes the generic Drawer isn’t enough (e.g., multi-step forms, API-driven validation, or custom layouts). In those cases, you can use a custom form.


### 1. Create Your Form Component
Create a standard React component that accepts `handleClose` and `onSuccess` props.
*Location*: `src/pages/CommonMenu/components/Forms/<Entity>/Edit<Entity>.jsx`

### 2. Register the Form
Register your component in `src/pages/CommonMenu/components/Forms/FormRegistry.js`.

```javascript
// FormRegistry.js
import Loadable from 'components/Loadable';
import { lazy } from 'react';

const EditFormRegistry = {
    // ... existing forms
    editSuperComplexEntity: Loadable(lazy(() => import('./Entity/EditComplexEntity'))),
};
```

### 3. Use it in Config
Reference the key from the registry in your `MenuConfig.js`.

```javascript
// MenuConfig.js
drawerConfigs: {
    editForm: {
        enabled: true,
        formId: "editSuperComplexEntity" // add key in FormRegistry and form component as well
    }
}
```

---

## How to Add a Custom (Non-Generic) Page and Menu

Sometimes you need to build a custom page (like a new Dashboard, a complex report, or a specialized tool) that doesn't fit into the generic JSON configuration model. 

Here is how you can plug your own custom React components into the application's routing and sidebar menu.

### 1. Create Your React Component
Create your new page component in the `src/pages` directory. 
*Example*: `src/pages/my-custom-dashboard/index.jsx`

```javascript
import React from 'react';

const MyCustomDashboard = () => {
    return (
        <div>
            <h1>My Custom Dashboard</h1>
        </div>
    );
};

export default MyCustomDashboard;
```

### 2. Register the Route
To make your page accessible via a URL, add it to the routing system.

1. Open `src/routes/MainRoutes.jsx`.
2. Import your component using the `Loadable` and `lazy` utilities for code splitting.
3. Add a new route object to the `children` array.

```javascript
const MyCustomDashboard = Loadable(lazy(() => import('pages/my-custom-dashboard')));

const MainRoutes = {
  // ...
  children: [
    // ... existig routes ...
    
    {
      path: 'my-custom-dashboard',
      element: <MyCustomDashboard />
    }
  ]
};
```

### 3. Create the Menu Item Configuration
To show your page in the sidebar navigation, you need to define a menu item.

1. Create a new file in `src/menu-items/`. 
*Example*: `src/menu-items/myCustomDashboard.js`

```javascript
import { DashboardOutlined } from '@ant-design/icons';

const myCustomDashboard = {
  id: 'my-custom-dashboard',
  title: 'Custom Dashboard',
  type: 'item', 
  url: '/my-custom-dashboard', 
  icon: DashboardOutlined,
  breadcrumbs: false
};

export default myCustomDashboard;
```

*(Note: You can group multiple items together by setting `type: 'group'` and adding your items to a `children` array, just like the default `dashboard.js` config.)*

### 4. Register the Menu Item
Finally, tell the app to render your new menu item in the sidebar.

1. Open `src/menu-items/index.js`.
2. Import your menu config.
3. Add it to the `menuItems.items` array.

```javascript
//  existing imports 
import myCustomDashboard from './myCustomDashboard'; 

const menuItems = {
  items: [
    dashboard,
    myCustomDashboard, //  Add  to the list
    // ...
  ]
};

export default menuItems;
```

