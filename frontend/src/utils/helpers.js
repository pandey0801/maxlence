export const formatName = (value = '') => value.trim().replace(/\s+/g, ' ');

export const isEmpty = (value) => {
  if (value === null || value === undefined) return true;
  if (typeof value === 'string') return value.trim() === '';
  return false;
};
