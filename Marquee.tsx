const phrases = [
  "Open till 2 am",
  "Made fresh daily",
  "Bubble tea & big smiles",
  "Hand-rolled momos",
  "Sip slow, snack happy",
  "Your new usual",
];

function Flower() {
  return (
    <svg viewBox="0 0 24 24" className="mx-5 h-3.5 w-3.5 shrink-0 text-caramel-300 sm:mx-7" aria-hidden="true">
      <path
        d="M12 1.8c1.1 4.1 2.4 5.4 6.5 6.5-4.1 1.1-5.4 2.4-6.5 6.5-1.1-4.1-2.4-5.4-6.5-6.5 4.1-1.1 5.4-2.4 6.5-6.5Z"
        fill="currentColor"
      />
      <path
        d="M18.5 13.7c.5 1.9 1.2 2.6 3.1 3.1-1.9.5-2.6 1.2-3.1 3.1-.5-1.9-1.2-2.6-3.1-3.1 1.9-.5 2.6-1.2 3.1-3.1Z"
        fill="currentColor"
        opacity="0.7"
      />
    </svg>
  );
}

export default function Marquee() {
  return (
    <div className="overflow-hidden border-y border-cream-50/10 bg-cocoa-950 py-3.5 text-cream-100">
      <div className="animate-marquee flex w-max items-center">
        {[0, 1].map((group) => (
          <div key={group} className="flex shrink-0 items-center" aria-hidden={group === 1}>
            {phrases.map((phrase) => (
              <div key={`${group}-${phrase}`} className="flex items-center">
                <span className="whitespace-nowrap font-display text-[11px] font-medium uppercase tracking-[0.22em] sm:text-xs">
                  {phrase}
                </span>
                <Flower />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
