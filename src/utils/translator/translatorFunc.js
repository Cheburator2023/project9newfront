import t from './translator.json';

export default (v) => {
  const label = v.split('.')[2];

  if (/^[?!,.а-яА-ЯёЁ0-9\s]+$/.test(label)) return label;

  const trans = v.split('.').reduce((p, c) => (p ? p[c.toLowerCase()] : null), t);
  return trans || v;
};
