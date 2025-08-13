# Field Ordering System

## Overview

The form uses a flexible ordering system that allows fields to be positioned precisely and makes it easy to add new fields in specific locations.

## Current Field Order

### 1. Static Fields (Always First)
- **Order 1**: `MODEL_NAME` - Название Модели / Алгоритма
- **Order 2**: `MODEL_DESC` - Описание Модели  
- **Order 3**: `artefact-803` - RFD (Request for Development)

### 2. Conditional Fields (Based on User Permissions)
- **Order 5**: `MIPM` - Бизнес партнер (only for DS group users)

### 3. Dynamic Fields (From Data)
- **Order 8**: `PARENT_MODEL_ID` - Модель родитель

### 4. Business Fields
- **Order 10**: `business_customer` - Владелец Модели / Алгоритма

### 5. Classificator Fields (Dynamic)
- **Order 20-100**: Dynamic classificators from API data

## RFD Field Details

The RFD field (artefact-803) is a special case that uses a custom input component:

### Features
- **Automatic Mask**: Shows "Нет" placeholder when empty, "RFD-" mask when typing
- **Input Mask**: Automatically formats as "RFD-XXXX" where XXXX are numbers
- **Validation**: Only allows numeric input after "RFD-" prefix
- **Default Value**: "Нет" when not specified
- **Intuitive UX**: No checkbox needed - just start typing to activate

### Component Type
- **Type**: `RFD` (custom component)
- **Position**: Order 3 (after model description)
- **Required**: No (optional field)

### User Behavior
1. **Initial State**: Shows "Нет" placeholder
2. **On Focus**: Automatically activates "RFD-" mask
3. **While Typing**: Only numbers allowed, format maintained
4. **On Clear**: Returns to "Нет" placeholder when all numbers removed
5. **On Submit**: Sends "Нет" or "RFD-XXXX" based on input

## Adding New Fields

### Method 1: Insert at Specific Position
```javascript
import { insertFieldAtPosition } from './formConfig';

const newField = {
  id: 'NEW_FIELD',
  type: 'text',
  label: 'New Field',
  order: 4, // Insert between RFD and MIPM
};

const updatedFields = insertFieldAtPosition(existingFields, newField, 4);
```

### Method 2: Add After Specific Field
```javascript
import { addFieldAfter } from './formConfig';

const newField = {
  id: 'NEW_FIELD',
  type: 'text',
  label: 'New Field',
};

const updatedFields = addFieldAfter(existingFields, newField, 'MODEL_DESC');
```

### Method 3: Direct Order Assignment
```javascript
const newField = {
  id: 'NEW_FIELD',
  type: 'text',
  label: 'New Field',
  order: 4, // Will be positioned at order 4
};
```

## Field Order Constants

```javascript
export const FIELD_ORDER = {
  // Static fields (always first)
  MODEL_NAME: 1,
  MODEL_DESC: 2,
  RFD: 3,
  
  // Conditional fields (based on user permissions)
  MIPM: 5,
  
  // Dynamic fields (from data)
  PARENT_MODEL_ID: 8,
  
  // Business fields
  BUSINESS_CUSTOMER: 10,
  
  // Classificator fields (dynamic, will be positioned after static fields)
  CLASSIFICATOR_START: 20, // Base order for classificators
  CLASSIFICATOR_END: 100,   // End range for classificators
};
```

## Examples

### Example 1: Add Field After Model Description
```javascript
const newField = {
  id: 'MODEL_VERSION',
  type: 'text',
  label: 'Версия модели',
  order: 4, // After MODEL_DESC (order 2) and RFD (order 3)
};
```

### Example 2: Add Field Before MIPM
```javascript
const newField = {
  id: 'PRIORITY',
  type: 'dropdown',
  label: 'Приоритет',
  order: 4, // Between RFD (order 3) and MIPM (order 5)
};
```

### Example 3: Add Field at the End
```javascript
const newField = {
  id: 'NOTES',
  type: 'text',
  label: 'Примечания',
  order: 99, // Near the end, before classificators end
};
```

## Best Practices

1. **Use Clear Order Numbers**: Avoid overlapping orders
2. **Leave Gaps**: Use increments of 1-2 to allow future insertions
3. **Group Related Fields**: Keep related fields close together
4. **Consider User Flow**: Order fields logically from user perspective
5. **Document Changes**: Update this file when adding new fields

## Migration Notes

- The RFD field was converted from a simple text input to a specialized component
- The field maintains its position (order 3) but now has enhanced functionality
- All existing form logic continues to work with the new RFD component 