export default function HeroBackground() {
  return (
    <div className="absolute inset-0 z-0">
      {/* Background image */}
      <img
        src="https://placehold.co/1920x1080/0A0A0A/1A1A1A?text=."
        alt=""
        aria-hidden="true"
        className="w-full h-full object-cover opacity-60"
        fetchpriority="high"
      />
      {/* Gradient overlay — darker at bottom so text pops */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-black/40 via-transparent to-brand-black" />
    </div>
  )
}