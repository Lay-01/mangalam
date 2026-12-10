export default function Tabs({ tabs, activeId, onChange, ariaLabel = 'Categories' }) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="flex w-full max-w-full gap-2 rounded-2xl bg-beige p-2 sm:inline-flex sm:w-auto"
    >
      {tabs.map((tab) => {
        const active = tab.id === activeId;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.id)}
            className={`min-h-[48px] flex-1 rounded-xl px-4 py-3 text-[15px] font-semibold transition-colors duration-200 sm:flex-none sm:px-6 ${
              active
                ? 'bg-gold text-espresso shadow-sm'
                : 'bg-transparent text-espresso/70 hover:bg-cream/70 hover:text-espresso'
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
