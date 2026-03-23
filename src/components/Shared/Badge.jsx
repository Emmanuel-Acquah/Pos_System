import React from "react";

const colorMap = {
  green: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  red:   "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  yellow:"bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
  blue:  "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  gray:  "bg-muted text-muted-foreground",
};

const Badge = ({ label, color = "gray" }) => (
  <span className={`inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-full ${colorMap[color] ?? colorMap.gray}`}>
    {label}
  </span>
);

export default Badge;
