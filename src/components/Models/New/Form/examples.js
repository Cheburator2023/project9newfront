// Examples of how to use the new field ordering system

import { 
  insertFieldAtPosition, 
  addFieldAfter, 
  FIELD_ORDER 
} from './formConfig';

// Example 1: Adding a new field between RFD and MIPM
export const addModelVersionField = (existingFields) => {
  const modelVersionField = {
    id: 'MODEL_VERSION',
    type: 'text',
    label: 'Версия модели',
    require: false,
    helperText: 'Введите версию модели',
    hint: 'Версия модели для отслеживания изменений',
    order: 4, // Between RFD (3) and MIPM (5)
  };

  return insertFieldAtPosition(existingFields, modelVersionField, 4);
};

// Example 2: Adding a field after BUSINESS_CUSTOMER
export const addDepartmentField = (existingFields) => {
  const departmentField = {
    id: 'DEPARTMENT',
    type: 'dropdown',
    label: 'Отдел',
    require: true,
    helperText: 'Выберите отдел',
    values: [
      { label: 'IT', value: 'it' },
      { label: 'Финансы', value: 'finance' },
      { label: 'Маркетинг', value: 'marketing' },
    ],
    order: 12, // After BUSINESS_CUSTOMER (10)
  };

  return insertFieldAtPosition(existingFields, departmentField, 12);
};

// Example 3: Adding a field after a specific field by ID
export const addPriorityField = (existingFields) => {
  const priorityField = {
    id: 'PRIORITY',
    type: 'dropdown',
    label: 'Приоритет',
    require: false,
    helperText: 'Выберите приоритет модели',
    values: [
      { label: 'Высокий', value: 'high' },
      { label: 'Средний', value: 'medium' },
      { label: 'Низкий', value: 'low' },
    ],
  };

  return addFieldAfter(existingFields, priorityField, 'RFD');
};

// Example 4: Adding multiple fields in sequence
export const addModelMetadataFields = (existingFields) => {
  const metadataFields = [
    {
      id: 'MODEL_TYPE',
      type: 'dropdown',
      label: 'Тип модели',
      require: true,
      helperText: 'Выберите тип модели',
      values: [
        { label: 'Классификация', value: 'classification' },
        { label: 'Регрессия', value: 'regression' },
        { label: 'Кластеризация', value: 'clustering' },
      ],
      order: 4,
    },
    {
      id: 'MODEL_FRAMEWORK',
      type: 'dropdown',
      label: 'Фреймворк',
      require: false,
      helperText: 'Выберите фреймворк',
      values: [
        { label: 'TensorFlow', value: 'tensorflow' },
        { label: 'PyTorch', value: 'pytorch' },
        { label: 'Scikit-learn', value: 'sklearn' },
      ],
      order: 6,
    },
    {
      id: 'MODEL_ACCURACY',
      type: 'text',
      label: 'Точность модели',
      require: false,
      helperText: 'Введите точность модели (%)',
      order: 7,
    },
  ];

  // Insert them in order
  let fields = existingFields;
  metadataFields.forEach(field => {
    fields = insertFieldAtPosition(fields, field, field.order);
  });

  return fields;
};

// Example 5: Conditional field ordering based on user permissions
export const addConditionalFields = (existingFields, user) => {
  let fields = existingFields;

  // Add admin-only field if user is admin
  if (user?.groups?.includes('admin')) {
    const adminField = {
      id: 'ADMIN_NOTES',
      type: 'text',
      label: 'Заметки администратора',
      require: false,
      helperText: 'Внутренние заметки',
      order: 15, // After all standard fields
    };
    fields = insertFieldAtPosition(fields, adminField, 15);
  }

  // Add manager field if user is manager
  if (user?.groups?.includes('manager')) {
    const managerField = {
      id: 'MANAGER_APPROVAL',
      type: 'boolean',
      label: 'Одобрение менеджера',
      require: true,
      helperText: 'Требуется одобрение менеджера',
      order: 16,
    };
    fields = insertFieldAtPosition(fields, managerField, 16);
  }

  return fields;
};

// Example 6: Dynamic field ordering based on form state
export const addDynamicFields = (existingFields, formValues) => {
  let fields = existingFields;

  // Add field based on model type selection
  if (formValues.MODEL_TYPE === 'classification') {
    const classificationField = {
      id: 'CLASSES_COUNT',
      type: 'number',
      label: 'Количество классов',
      require: true,
      helperText: 'Введите количество классов',
      order: 8,
    };
    fields = insertFieldAtPosition(fields, classificationField, 8);
  }

  // Add field based on framework selection
  if (formValues.MODEL_FRAMEWORK === 'tensorflow') {
    const tensorflowField = {
      id: 'TF_VERSION',
      type: 'dropdown',
      label: 'Версия TensorFlow',
      require: false,
      helperText: 'Выберите версию TensorFlow',
      values: [
        { label: '2.8', value: '2.8' },
        { label: '2.9', value: '2.9' },
        { label: '2.10', value: '2.10' },
      ],
      order: 9,
    };
    fields = insertFieldAtPosition(fields, tensorflowField, 9);
  }

  return fields;
};

// Example 7: Utility function to get field position
export const getFieldPosition = (fieldId) => {
  const positions = {
    MODEL_NAME: 1,
    MODEL_DESC: 2,
    RFD: 3,
    MIPM: 5,
    PARENT_MODEL_ID: 8,
    BUSINESS_CUSTOMER: 10,
  };
  
  return positions[fieldId] || 999;
};

// Example 8: Utility function to get next available position
export const getNextAvailablePosition = (existingFields, afterFieldId) => {
  const afterPosition = getFieldPosition(afterFieldId);
  const nextPosition = afterPosition + 1;
  
  // Check if position is already taken
  const isPositionTaken = existingFields.some(field => field.order === nextPosition);
  
  if (isPositionTaken) {
    // Find the next available position
    const sortedFields = existingFields.sort((a, b) => (a.order || 999) - (b.order || 999));
    const afterFieldIndex = sortedFields.findIndex(field => field.id === afterFieldId);
    
    if (afterFieldIndex === -1) {
      return 999; // Default to end
    }
    
    // Find the next gap
    for (let i = afterFieldIndex + 1; i < sortedFields.length; i++) {
      const currentOrder = sortedFields[i].order || 999;
      const previousOrder = sortedFields[i - 1].order || 999;
      
      if (currentOrder - previousOrder > 1) {
        return previousOrder + 1;
      }
    }
    
    // If no gap found, add at the end
    const lastField = sortedFields[sortedFields.length - 1];
    return (lastField.order || 999) + 1;
  }
  
  return nextPosition;
}; 