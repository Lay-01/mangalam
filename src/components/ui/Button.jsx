import { Link } from 'react-router-dom';

const variants = {
  primary:
    'bg-gold text-espresso shadow-sm hover:bg-gold-hover hover:-translate-y-px active:translate-y-0',
  secondary:
    'border border-espresso/60 bg-transparent text-espresso hover:bg-beige hover:-translate-y-px active:translate-y-0',
  dark: 'bg-espresso text-cream shadow-sm hover:bg-[#5a3528] hover:-translate-y-px active:translate-y-0',
  outlineLight:
    'border border-espresso/70 bg-transparent text-espresso hover:bg-espresso hover:text-cream active:translate-y-0',
  ghost: 'text-espresso underline-offset-4 hover:underline px-2',
};

export default function Button({
  variant = 'primary',
  to,
  href,
  type = 'button',
  onClick,
  disabled = false,
  className = '',
  children,
  ariaLabel,
}) {
  const classes = `inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full px-6 py-3 text-[15px] font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 sm:min-h-[48px] sm:px-7 ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} aria-label={ariaLabel} onClick={onClick}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} aria-label={ariaLabel} onClick={onClick} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} aria-label={ariaLabel} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}
