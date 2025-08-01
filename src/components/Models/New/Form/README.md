# New Model Form - Refactored Structure

## Overview
This form component has been refactored to improve maintainability and clarity. The complex logic has been separated into focused modules with clear responsibilities.

## File Structure

### `index.jsx` - Main Component
- **Responsibility**: Form rendering and user interaction
- **Key Features**:
  - Clean, focused component logic
  - Clear separation of concerns
  - Better error handling
  - Improved readability

### `formConfig.js` - Configuration
- **Responsibility**: Centralized field definitions and constants
- **Contains**:
  - Static field definitions
  - Field validation rules
  - User group permissions
  - Factory functions for dynamic fields

### `formUtils.js` - Utilities
- **Responsibility**: Business logic and data transformation
- **Functions**:
  - `buildFormFields()` - Constructs form fields based on user permissions and data
  - `generateInitialValues()` - Creates initial form values
  - `generateValidationSchema()` - Builds validation rules
  - `transformFormValuesToArtefacts()` - Converts form data to API format
  - `prepareFormDataForSubmission()` - Prepares data for submission

### `query.js` - GraphQL Query
- **Responsibility**: API communication
- **Contains**: GraphQL mutation for creating new models

## Key Improvements

### 1. **Separation of Concerns**
- Configuration separated from logic
- Data transformation isolated in utilities
- Clear component responsibilities

### 2. **Maintainability**
- Field definitions centralized in config
- Validation rules clearly defined
- Easy to add new field types

### 3. **Readability**
- Removed complex inline logic
- Clear function names and purposes
- Better error handling

### 4. **Extensibility**
- Easy to add new field types
- Simple to modify validation rules
- Clear patterns for new features

## Field Types

### Static Fields
- `MODEL_NAME` - Text input for model name
- `MODEL_DESC` - Text input for model description

### Conditional Fields
- `MIPM` - User selection (only for 'ds' group)
- `PARENT_MODEL_ID` - Model selection dropdown

### Dynamic Fields
- Classificator fields - Generated from API data
- Business customer field - User selection

## Validation Rules

### Special Field Validations
- **Single Selection** (keys: 7, 781): Exactly one value required
- **Multi Selection** (key: 6): At least one value required
- **Required Fields**: Marked with `require: true`

## Usage

```jsx
import NewModelForm from './Form';

// The component expects:
// - data: Object with cards and classificators
// - graphql: Function for API calls
// - user: User context with groups and permissions

<NewModelForm data={formData} graphql={graphqlClient} />
```

## Adding New Fields

1. **Static Field**: Add to `STATIC_FIELDS` in `formConfig.js`
2. **Conditional Field**: Add to config and update `buildFormFields()`
3. **Dynamic Field**: Create factory function in `formConfig.js`

## Validation

To add new validation rules:
1. Update `FIELD_VALIDATION_RULES` in `formConfig.js`
2. Modify `generateValidationSchema()` in `formUtils.js` if needed

## Data Transformation

The form handles complex data transformation:
- Form values → Artefacts format for API
- User permissions → Field visibility
- Business logic → Data preparation

All transformation logic is centralized in `formUtils.js` for easy maintenance. 