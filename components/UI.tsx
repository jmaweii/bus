import React from 'react';
import { Loader2 } from 'lucide-react';

export const Button = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  isLoading = false,
  ...props 
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'danger' | 'outline', isLoading?: boolean }) => {
  
  const baseStyle = "w-full py-3.5 px-4 rounded-xl font-semibold transition-all duration-200 active:scale-95 flex items-center justify-center gap-2";
  
  const variants = {
    primary: "bg-primary-600 text-white shadow-lg shadow-primary-500/30 hover:bg-primary-700",
    secondary: "bg-white text-primary-600 hover:bg-gray-50",
    danger: "bg-red-50 text-red-600 hover:bg-red-100",
    outline: "border-2 border-primary-600 text-primary-600 hover:bg-primary-50"
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className} ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`} disabled={isLoading} {...props}>
      {isLoading && <Loader2 className="animate-spin" size={20} />}
      {children}
    </button>
  );
};

export const Input = ({ icon, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { icon?: React.ReactNode }) => (
  <div className="relative mb-4">
    {icon && <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">{icon}</div>}
    <input 
      className={`w-full bg-gray-50 border border-gray-200 text-gray-800 rounded-xl p-3.5 ${icon ? 'pl-11' : ''} focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all placeholder:text-gray-400`}
      {...props} 
    />
  </div>
);

export const Card = ({ children, className = '' }: { children: React.ReactNode, className?: string }) => (
  <div className={`bg-white p-5 rounded-2xl shadow-sm border border-gray-100 ${className}`}>
    {children}
  </div>
);
