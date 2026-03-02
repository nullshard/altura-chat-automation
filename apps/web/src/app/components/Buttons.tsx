import Link from 'next/link';

interface ButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
}

const Button = ({
  children,
  className = '',
  onClick,
  disabled,
  href,
  type = 'button',
}: ButtonProps) => {
  // Define base styles using your Tailwind v4 theme variables
  const baseStyles = `
    inline-flex items-center justify-center px-12 py-2.5 rounded-md
    transition-all duration-200 active:scale-95 font-space-grotesk
    bg-primary text-btn-color hover:bg-primary-600 cursor-pointer
    disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100
  `;

  const combinedClasses = `${baseStyles} ${className}`;

  // If href is provided, render a Next.js Link
  if (href && !disabled) {
    return (
      <Link href={href} className={combinedClasses}>
        {children}
      </Link>
    );
  }

  // Otherwise, render a standard button
  return (
    <button type={type} className={combinedClasses} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
};

export default Button;
