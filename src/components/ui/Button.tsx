import React from 'react';
import Link from 'next/link';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  className?: string;
  href?: string;
  to?: string;
  as?: React.ElementType;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  href,
  to,
  as: Component = (href || to) ? Link : 'button',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-60 disabled:pointer-events-none';
  
  const variants = {
    primary: 'bg-accent text-white hover:bg-accent-dark focus:ring-accent/50',
    secondary: 'bg-secondary text-white hover:bg-secondary-dark focus:ring-secondary/50',
    outline: 'border-2 border-accent bg-transparent text-accent hover:bg-accent/10 focus:ring-accent/50',
    ghost: 'bg-transparent text-accent hover:bg-accent/10 focus:ring-accent/50',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  const buttonClasses = [
    baseStyles,
    variants[variant as keyof typeof variants],
    sizes[size as keyof typeof sizes],
    className,
  ].filter(Boolean).join(' ');

  if (href || to) {
    return (
      <Component 
        href={href || to}
        className={buttonClasses}
        {...props as any}
      >
        {children}
      </Component>
    );
  }

  return (
    <button 
      className={buttonClasses}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
