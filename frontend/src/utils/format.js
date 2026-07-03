/**
 * Format numerical prices into Vietnamese Dong format.
 * @param {number} price 
 * @returns {string}
 */
export const formatVND = (price) => {
  if (!price) return '0 đ';
  if (price > 100000) {
    return new Intl.NumberFormat('vi-VN').format(price) + ' đ';
  }
  return new Intl.NumberFormat('vi-VN').format(Math.round(price * 25000)) + ' đ';
};

/**
 * Format Date objects/strings to locale format.
 * @param {string|Date} dateVal 
 * @returns {string}
 */
export const formatDate = (dateVal) => {
  if (!dateVal) return '';
  return new Date(dateVal).toLocaleDateString('vi-VN');
};
