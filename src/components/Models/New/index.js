import React, { useState, useEffect } from 'react';
import { Typography, LinearProgress, Paper, Button } from '@material-ui/core';
import { Refresh as RefreshIcon } from '@material-ui/icons';

import Form from './Form';
import { useFormData } from './useFormData';

const NewModelPage = () => {
  const { 
    data, 
    isLoading, 
    error, 
    errorMessage, 
    refresh,
    activeData,
    inactiveData,
    activeLoading,
    inactiveLoading
  } = useFormData();

  // Add a small delay before showing error to prevent brief flashes
  const [showError, setShowError] = useState(false);
  
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setShowError(true), 1000); // 1 second delay
      return () => clearTimeout(timer);
    } else {
      setShowError(false);
    }
  }, [error]);

  // Show loading state with progress
  if (isLoading) {
    const activeLoaded = !!activeData;
    const inactiveLoaded = !!inactiveData;
    const totalSteps = 2;
    const completedSteps = (activeLoaded ? 1 : 0) + (inactiveLoaded ? 1 : 0);
    const progress = (completedSteps / totalSteps) * 100;

    return (
      <div style={{ padding: '20px' }}>
        <Typography variant="h6" gutterBottom>
          Загрузка данных для создания модели...
        </Typography>
        <LinearProgress variant="determinate" value={progress} />
        <Typography variant="body2" style={{ marginTop: '10px', color: 'text.secondary' }}>
          {activeLoading && !activeLoaded && 'Загружаем активные модели...'}
          {!activeLoading && activeLoaded && inactiveLoading && !inactiveLoaded && 'Загружаем неактивные модели...'}
          {!activeLoading && activeLoaded && !inactiveLoading && inactiveLoaded && 'Подготавливаем форму...'}
          {!activeLoading && !activeLoaded && !inactiveLoading && !inactiveLoaded && 'Инициализация...'}
        </Typography>
        <Typography variant="caption" style={{ color: 'text.secondary' }}>
          Прогресс: {completedSteps} из {totalSteps} ({Math.round(progress)}%)
        </Typography>
      </div>
    );
  }

  // Handle errors with retry option (only after delay)
  if (error && showError) {
    return (
      <div style={{ padding: '20px' }}>
        <Paper style={{ padding: '20px', backgroundColor: '#ffebee', border: '1px solid #f44336' }}>
          <Typography variant="h6" color="error" gutterBottom>
            Ошибка загрузки данных
          </Typography>
          <Typography variant="body2" color="error" gutterBottom>
            {errorMessage}. Пожалуйста, попробуйте обновить данные или обратитесь к администратору.
          </Typography>
          <Button 
            variant="outlined" 
            color="primary"
            size="small" 
            onClick={refresh}
            startIcon={<RefreshIcon />}
            style={{ marginTop: '10px' }}
          >
            Повторить
          </Button>
        </Paper>
      </div>
    );
  }

  // Check if we have the required data
  if (!data) {
    return (
      <div style={{ padding: '20px' }}>
        <Paper style={{ padding: '20px', backgroundColor: '#fff3e0', border: '1px solid #ff9800' }}>
          <Typography variant="h6" color="textSecondary" gutterBottom>
            Данные недоступны
          </Typography>
          <Typography variant="body2" color="textSecondary" gutterBottom>
            Не удалось загрузить необходимые данные для создания модели.
          </Typography>
          <Button 
            variant="outlined" 
            color="primary"
            size="small" 
            onClick={refresh}
            startIcon={<RefreshIcon />}
            style={{ marginTop: '10px' }}
          >
            Обновить
          </Button>
        </Paper>
      </div>
    );
  }

  return <Form data={data} />;
};

export default NewModelPage;
