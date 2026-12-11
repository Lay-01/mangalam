export default function MobileStickyAction({ label, onClick, href, hidden = false }) {
  if (hidden) return null;

  const className =
    'flex min-h-[56px] w-full items-center justify-center bg-espresso px-5 font-display text-[17px] font-semibold text-cream transition-colors hover:bg-[#5a3528] active:bg-[#33200f]';

  return (
    <div className="fixed inset-x-0 bottom-0 z-[70] md:hidden" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
      {href ? (
        <a href={href} className={className}>
          {label}
        </a>
      ) : (
        <button type="button" onClick={onClick} className={className}>
          {label}
        </button>
      )}
    </div>
  );
}
