import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  ...props 
}) => {
  const baseStyle = "inline-flex items-center justify-center rounded transition-colors duration-200 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed font-serif";
  
  const variants = {
    primary: "bg-wenzhen-ink text-wenzhen-paper hover:bg-black",
    secondary: "bg-wenzhen-gold text-white hover:bg-yellow-700",
    outline: "border border-wenzhen-ink text-wenzhen-ink hover:bg-wenzhen-ink hover:text-wenzhen-paper",
    ghost: "text-wenzhen-ink hover:bg-stone-200"
  };

  const sizes = {
    sm: "px-3 py-1 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg"
  };

  return (
    <button 
      className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};