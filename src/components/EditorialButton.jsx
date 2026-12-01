import { Link } from 'react-router-dom';
import { useCursor } from '../context/CursorContext';

/**
 * Editorial button with dual-layer sliding text and left->right ember wipe.
 * Sharp premium radius (2px), zero generic shadows.
 */
export function EditorialButton({
  children,
  to,
  href,
  onClick,
  variant = 'ember', // 'ember' | 'outline-dark' | 'outline-light' | 'espresso'
  size = 'md', // 'sm' | 'md' | 'lg'
  className = '',
  type = 'button',
  disabled = false,
  added = false,
  ...rest
}) {
  const { setCursorMode, resetCursor } = useCursor();

  const sizeClasses = {
    sm: 'px-4 py-2.5 text-[11px] min-h-[40px]',
    md: 'px-6 py-3.5 text-[12px] min-h-[46px]',
    lg: 'px-8 py-4 text-[12px] min-h-[52px]',
  }[size];

  const variantClasses = {
    ember:
      'bg-ember text-paper border border-ember hover:text-paper',
    espresso:
      'bg-espresso text-crema border border-espresso hover:text-paper',
    'outline-dark':
      'bg-transparent text-espresso border border-espresso/35 hover:border-ember hover:text-paper',
    'outline-light':
      'bg-transparent text-crema border border-crema/35 hover:border-ember hover:text-paper',
  }[variant];

  const wipeBg =
    variant === 'ember'
      ? 'bg-roast'
      : 'bg-ember';

  const baseClass = `group relative shrink-0 inline-flex items-center justify-center overflow-hidden rounded-[3px] font-sans font-medium uppercase tracking-[0.16em] whitespace-nowrap transition-colors duration-500 ease-editorial select-none disabled:opacity-50 ${sizeClasses} ${variantClasses} ${className}`;

  const content = (
    <>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -translate-x-[101%] group-hover:translate-x-0 transition-transform duration-500 ease-editorial ${wipeBg}`}
      />
      <span className="relative z-10 inline-flex flex-col overflow-hidden h-[1.3em] leading-[1.3em] px-1">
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
