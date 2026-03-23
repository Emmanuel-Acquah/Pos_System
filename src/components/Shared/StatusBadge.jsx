import React from 'react'


const StatusBadge = ({ status }) => {
  const styles = {
    Completed:
      "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
    Refunded: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
    Pending:
      "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
  };
  return (
    <span
      className={`text-xs font-semibold px-2.5 py-1 rounded-full ${styles[status] ?? styles.Pending}`}
    >
      {status}
    </span>
  );
};

export default StatusBadge