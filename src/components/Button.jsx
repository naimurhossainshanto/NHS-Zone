import React from "react";

const Button = ({ title, leftIcon, id, containerClass }) => {
  return (
    <button
      id={id}
      className={`group z-10 relative w-fit cursor-pointer overflow-hidden rounded-full bg-violet-50 px-7 py-3 mt-4 text-black ${containerClass}`}
    >
      {leftIcon}
      <span className="relative inline-flex overflow-hidden text-xs">
        <div>
            {title}
        </div>
      </span>
    </button>
  );
};

export default Button;
