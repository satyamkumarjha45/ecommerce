import { m } from 'framer-motion'
import { announcementItems } from '@/data/nav'
import { fadeIn } from '@/utils/animations'

// Separator between items
function TickerSeparator() {
  return (
    <span className="mx-6 text-brand-orange text-xs" aria-hidden="true">
      ✦
    </span>
  )
}

// Single set of items
function TickerContent() {
  return (
    <div className="flex items-center shrink-0">
      {announcementItems.map((item, index) => (
        <span key={index} className="flex items-center">
          <span className="text-xs tracking-widest uppercase text-text-secondary whitespace-nowrap">
            {item}
          </span>
          <TickerSeparator />
        </span>
      ))}
    </div>
  )
}

export default function AnnouncementTicker() {
  return (
    <m.div
      variants={fadeIn}
      initial="hidden"
      animate="visible"
      transition={{ delay: 0.2 }}
      className="w-full bg-surface border-b border-border-subtle overflow-hidden"
      aria-label="Announcements"
    >
      <div className="flex py-2.5">
        {/*
          Two identical sets of content — the second one seamlessly
          continues where the first ends, creating an infinite loop
        */}
        <div className="flex animate-ticker">
          <TickerContent />
          <TickerContent />
        </div>
      </div>
    </m.div>
  )
}