import { m, useReducedMotion } from 'framer-motion'
import { staggerContainer, staggerItem } from '@/utils/animations'

const shopLinks = [
  { label: 'New arrivals',  href: '#products' },
  { label: 'T-Shirts',      href: '#products' },
  { label: 'Hoodies',       href: '#products' },
  { label: 'Bottoms',       href: '#products' },
  { label: 'Accessories',   href: '#products' },
]

const infoLinks = [
  { label: 'About us',        href: '#' },
  { label: 'Shipping policy', href: '#' },
  { label: 'Return policy',   href: '#' },
  { label: 'Size guide',      href: '#' },
  { label: 'Contact',         href: '#' },
]

// Footer column
function FooterColumn({ title, links }) {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-[10px] tracking-[0.3em] uppercase text-text-muted">
        {title}
      </p>
      <ul className="flex flex-col gap-3">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="text-sm text-text-secondary hover:text-brand-white
                         transition-colors duration-150 tracking-wide"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Footer() {
  const prefersReduced = useReducedMotion()
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-surface border-t border-border-subtle">

      <m.div
        variants={prefersReduced ? {} : staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="max-w-7xl mx-auto px-6 lg:px-20 py-16 lg:py-20"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-16">

          {/* Brand */}
          <m.div
            variants={staggerItem}
            className="col-span-2 lg:col-span-1 flex flex-col gap-5"
          >
            <a
              href="/"
              className="font-display text-3xl text-brand-white
                         hover:text-brand-orange transition-colors duration-150 w-fit"
            >
              WILDDOGS
            </a>

            <p className="text-sm text-text-secondary leading-relaxed max-w-xs">
              Aggressive streetwear for those who run in packs.
              Limited drops. No restocks. No compromise.
            </p>
          </m.div>

          {/* Shop */}
          <m.div variants={staggerItem}>
            <FooterColumn title="Shop" links={shopLinks} />
          </m.div>

          {/* Info */}
          <m.div variants={staggerItem}>
            <FooterColumn title="Info" links={infoLinks} />
          </m.div>

          {/* Contact */}
          <m.div
            variants={staggerItem}
            className="col-span-2 lg:col-span-1 flex flex-col gap-5"
          >
            <p className="text-[10px] tracking-[0.3em] uppercase text-text-muted">
              Stay connected
            </p>

            <p className="text-sm text-text-secondary leading-relaxed">
              Drop alerts, pack-only offers, and early access.
              Join the newsletter above.
            </p>

            <a
              href="mailto:pack@wilddogs.in"
              className="text-sm text-brand-white hover:text-brand-orange
                         transition-colors duration-150 tracking-wide w-fit
                         border-b border-border-subtle pb-0.5
                         hover:border-brand-orange"
            >
              pack@wilddogs.in
            </a>

            <div className="flex items-center gap-2 flex-wrap mt-auto pt-4">
              {['Visa', 'Mastercard', 'UPI', 'RazorPay'].map((method) => (
                <span
                  key={method}
                  className="text-[9px] tracking-widest uppercase
                             text-text-muted border border-border-subtle
                             px-2 py-1"
                >
                  {method}
                </span>
              ))}
            </div>
          </m.div>

        </div>
      </m.div>

      {/* Bottom */}
      <div className="border-t border-border-subtle">
        <div className="max-w-7xl mx-auto px-6 lg:px-20
                        py-5 flex flex-col sm:flex-row items-center
                        justify-between gap-3">

          <p className="text-[11px] tracking-wider text-text-muted">
            © {currentYear} WildDogs. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            {['Privacy policy', 'Terms of use', 'Cookie policy'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-[11px] tracking-wider text-text-muted
                           hover:text-text-secondary transition-colors duration-150"
              >
                {item}
              </a>
            ))}
          </div>

        </div>
      </div>

    </footer>
  )
}