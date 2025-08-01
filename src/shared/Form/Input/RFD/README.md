# RFD Input Component

## Overview

The RFD (Request for Development) input component is a specialized form field that handles RFD number input with automatic mask behavior.

## Features

### 1. Automatic Mask Behavior
- **Empty State**: Shows "Нет" placeholder when no input
- **Active State**: Shows "RFD-" mask when user starts typing
- **Auto-activation**: Automatically activates mask on focus or first keystroke

### 2. Input Mask
- **Format**: `RFD-XXXX` where XXXX are numbers only
- **Prefix**: Automatically adds "RFD-" prefix when active
- **Validation**: Only allows numeric input after the prefix

### 3. User Experience
- **Intuitive Input**: No checkbox needed - just start typing
- **Auto-focus**: Automatically activates when user focuses on field
- **Auto-complete**: Pre-fills "RFD-" prefix when active
- **Input Filtering**: Ignores non-numeric characters

### 4. Validation
- **Format Validation**: Ensures correct "RFD-XXXX" format
- **Required Field**: Can be configured as required
- **Error Messages**: Clear validation feedback

## Usage

### In Form Configuration
```javascript
{
  ARTEFACT_ID: 803,
  ARTEFACT_TECH_LABEL: 'rfd',
  ARTEFACT_DESC: 'RFD',
  ARTEFACT_LABEL: 'Укажите RFD',
  ARTEFACT_HINT: 'Указывается ключ из Сфера.Задачи/Jira в формате код проектной области – номер. Например: RFD-2061',
  ARTEFACT_TYPE_DESC: 'rfd', // This triggers the rfd component
  IS_REQUIRED_FLG: false,
  IS_MULTI_FILL_FLG: 0,
  IS_CLASS_FLG: 0,
  VALUES: [],
  order: 3,
}
```

### Component Props
- `value`: Current RFD value ("Нет" or "RFD-XXXX")
- `onChange`: Callback when value changes
- `touched`: Form validation state
- `errors`: Validation errors
- `disabled`: Disable the input
- `hint`: Help text
- `label`: Field label

## Behavior

### Initial State
- **Placeholder**: "Нет"
- **Value**: Empty string
- **Mask**: Not active

### When User Focuses
1. Field becomes active
2. Placeholder changes to "RFD-"
3. Mask becomes visible

### When User Types
1. Only numeric characters are accepted
2. "RFD-" prefix is automatically added
3. Format maintained as "RFD-XXXX"

### When User Removes All Numbers
1. Mask deactivates
2. Placeholder returns to "Нет"
3. Value becomes empty

### On Blur (Lost Focus)
- If no numbers entered, deactivates and shows "Нет" placeholder
- If numbers present, maintains "RFD-XXXX" format

## Technical Implementation

### State Management
- `rfdNumber`: String state for numeric part only
- `isActive`: Boolean state for mask activation

### Event Handling
- `handleInputChange`: Filters input and manages mask state
- `handleFocus`: Activates mask when user focuses
- `handleBlur`: Deactivates mask if empty

### Value Transformation
- **Internal**: Stores only numbers (e.g., "2061")
- **External**: Sends full format (e.g., "RFD-2061")
- **Default**: Sends "Нет" when inactive or empty

## User Flow Examples

### Example 1: New RFD Entry
1. User sees "Нет" placeholder
2. User clicks/focuses field → "RFD-" appears
3. User types "2061" → "RFD-2061" displayed
4. User submits → "RFD-2061" sent to API

### Example 2: Clear RFD Entry
1. User has "RFD-2061" in field
2. User deletes all numbers → "RFD-" remains
3. User clicks away → "Нет" placeholder appears
4. User submits → "Нет" sent to API

### Example 3: Edit Existing RFD
1. Field shows "RFD-2061" (from existing data)
2. User can edit numbers directly
3. "RFD-" prefix stays in place
4. Only numeric changes allowed 