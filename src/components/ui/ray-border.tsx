import React from "react";

interface RayBorderProps {
  children: React.ReactNode;
  className?: string;
  rounded?: string;
}

const RayBorder = ({ children, className = "", rounded = "rounded-2xl" }: RayBorderProps) => {
  return (
    <div className={`relative ${rounded} p-[2px] overflow-hidden ${className}`}>
      <div className={`absolute inset-0 ${rounded}`}>
        <div
          className="absolute inset-[-50%] animate-[spin_6s_linear_infinite] will-change-transform"
          style={{
            background: `conic-gradient(from 0deg, transparent 0%, transparent 60%, hsl(var(--primary)) 75%, hsl(var(--primary) / 0.8) 80%, transparent 95%, transparent 100%)`,
          }}
        />
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
};

export default RayBorder;
