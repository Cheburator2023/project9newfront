export default (riskScales) => [
  {
    id: 'RISK_SCALE_PARENT_ID',
    type: 'dropdown',
    defaultValue: '',
    values: riskScales.map(({ ROOT_RISK_SCALE_ID, RISK_SCALE_NAME }) => ({
      value: ROOT_RISK_SCALE_ID,
      label: RISK_SCALE_NAME,
    })),
    label: 'Шкала родитель',
    helperText: 'Выберите шкалу родитель',
    require: false,
    hint: '',
    page: 'Основная информация',
    minDateOff: true,
  },
];
