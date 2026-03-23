import React from 'react'

const StatCard = ({label,bgClass,colorClass, icon: Icon,value,sub}) => {
  return (
    <div className="bg-card border border-border rounded-2xl p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-muted-foreground">
          {label}
        </span>
        <div className={`p-2 rounded-lg ${bgClass}`}>
          <Icon size={16} className={colorClass} />
        </div>
      </div>
      <div className="text-2xl font-bold text-foreground">{value}</div>
      <div className="text-xs text-muted-foreground">{sub}</div>
    </div>
  );
}

export default StatCard