export const formatINR = (amount: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
};

export const calculateProfitMargin = (profit: number, revenue: number) => {
  if (revenue === 0) return 0;
  return (profit / revenue) * 100;
};

export const getProfitColor = (marginPercent: number) => {
  if (marginPercent >= 20) return "text-green-600 dark:text-green-500";
  if (marginPercent >= 10) return "text-yellow-600 dark:text-yellow-500";
  return "text-red-600 dark:text-red-500";
};

export const getProfitBgColor = (marginPercent: number) => {
  if (marginPercent >= 20) return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100";
  if (marginPercent >= 10) return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100";
  return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100";
};

export const getStatusColor = (status: string) => {
  switch (status) {
    case "Planning":
      return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100";
    case "In Progress":
      return "bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-100";
    case "On Hold":
      return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100";
    case "Completed":
      return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100";
    case "Payment Pending":
      return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-100";
    default:
      return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-100";
  }
};
