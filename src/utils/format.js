// File: src/utils/format.js

/**
 * Format number to Vietnamese Currency (VNĐ)
 * Example: + 1.000.000 VNĐ
 * @param {number|string} amount
 * @param {string} type - 'income' or 'expense' to add prefix
 */
export const formatVND = (amount, type = null) => {
  const num = Math.abs(parseFloat(amount)); // Lấy giá trị tuyệt đối để tự thêm dấu sau
  if (isNaN(num)) return "0 VNĐ";

  // Định dạng số với dấu chấm phân cách hàng nghìn
  const formatted = new Intl.NumberFormat("vi-VN").format(num);
  const result = `${formatted} VNĐ`;

  if (type === "income") return `+ ${result}`;
  if (type === "expense") return `- ${result}`;
  
  return result;
};

/**
 * Format ISO date string to readable format
 */
export const formatDate = (dateString) => {
  if (!dateString) return "";
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};
