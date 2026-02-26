import React from 'react';

const GlassCard = ({ children, className }) => {
  return (
    <div
      className={`
        backdrop-blur-2xl 
        bg-black/85                /* 85% opacity for maximum text contrast */
        border border-white/20     /* Visible border to define the card */
        shadow-2xl shadow-red-900/30
        rounded-[2.5rem] p-10
        flex flex-col items-center
        text-white
        ${className || ""}
      `}
    >
      {children}
    </div>
  );
};

export default GlassCard;