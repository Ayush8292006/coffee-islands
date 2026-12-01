import { Link } from 'react-router-dom';
import { useCursor } from '../context/CursorContext';

export function EditorialButton({
  children,
  to,
  href,
  onClick,
  variant = 'ember', // 'ember' (Deep Forest) | 'white' | 'espresso' | 'outline-dark' | 'outline-light'
  size = 'md',
  className = '',
  type = 'button',
  disabled = false,
  added = false,
  ...rest
}) {
  const { setCursorMode, resetCursor } = useCursor();

  const sizeClasses = {
    sm: 'px-4 py-2 text-[12px] min-h-[38px]',
    md: 'px-6 py-3 text-[13px] min-h-[46px]',
    lg: 'px-7 py-3.5 text-[14px] min-h-[52px]',
  }[size];

  const variantClasses = {
    ember:
      'bg-roast text-white border border-roast hover:border-espresso hover:text-white',
    white:
      'bg-white text-espresso border border-white hover:border-roast hover:text-white',
    espresso:
      'bg-espresso text-white border border-espresso hover:border-roast hover:text-white',
    'outline-dark':
      'bg-transparent text-espresso border border-espresso/20 hover:border-roast hover:text-white',
    'outline-light':
      'bg-white/10 backdrop-blur-sm text-white border border-white/30 hover:border-white hover:text-espresso',
  }[variant];

  const wipeBg =
    variant === 'ember'
      ? 'bg-espresso'
      : variant === 'outline-light'
      ? 'bg-white'
      : 'bg-roast';

  const baseClass = `group relative shrink-0 inline-flex items-center justify-center overflow-hidden rounded-full font-sans font-medium tracking-[-0.01em] whitespace-nowrap transition-colors duration-400 ease-editorial select-none disabled:opacity-50 ${sizeClasses} ${variantClasses} ${className}`;

  const content = (
    <>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -translate-x-[101%] group-hover:translate-x-0 transition-transform duration-500 ease-editorial ${wipeBg}`}
      />
      <span className="relative z-10 inline-flex flex-col overflow-hidden h-[1.35em] leading-[1.35em] px-0.5">
        {added ? (
          <span className="inline-flex items-center justify-center gap-1.5">Added ✓</span>
        ) : (
          <>
            <span className="inline-flex items-center justify-center gap-2 transition-transform duration-500 ease-editorial group-hover:-translate-y-full">
              {children}
            </span>
            <span
              aria-hidden="true"
              className="inline-flex items-center justify-center gap-2 transition-transform duration-500 ease-editorial group-hover:-translate-y-full"
            >
              {children}
            </span>
          </>
        )}
      </span>
    </>
  );

  const cursorProps = {
    onMouseEnter: () => setCursorMode('pointer'),
    onMouseLeave: resetCursor,
  };

  if (to) {
    return (
      <Link to={to} className={baseClass} {...cursorProps} {...rest}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={baseClass} {...cursorProps} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseClass}
      {...cursorProps}
      {...rest}
    >
      {content}
    </button>
  );
}
