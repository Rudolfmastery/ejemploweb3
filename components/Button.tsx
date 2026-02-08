import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'white';
  children: React.ReactNode;
  className?: string;
}

const Button: React.FC<ButtonProps> = ({ variant = 'primary', children, className = '', ...props }) => {
  // Increased padding for larger button look
  const baseStyles = "px-8 py-4 rounded-md text-base font-bold transition-all duration-200 active:scale-95";
  
  const variants = {
    // Custom color #A7C362 and darker hover
    primary: "bg-[#A7C362] text-white hover:bg-[#8ca648] border border-transparent", 
    outline: "border border-[#A7C362] text-[#A7C362] hover:bg-primary-50",
    white: "bg-white text-slate-900 hover:bg-gray-50 border border-transparent shadow-sm"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;