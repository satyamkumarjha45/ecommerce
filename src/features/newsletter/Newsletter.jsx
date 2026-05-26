import { useState } from 'react'
import { m, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import { cn } from '@/utils/cn'
import { fadeUp, staggerContainer, staggerItem, scaleUp } from '@/utils/animations'
import { Button } from '@/components/ui/Button'
import { Spinner } from '@/components/ui/Spinner'

// Success state — replaces form after submission
function SuccessMessage() {
  return (
    <m.div
      variants={scaleUp}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="flex flex-col items-center gap-4 py-8"
    >
      <div className="w-12 h-12 rounded-full border border-brand-orange
                      flex items-center justify-center">
        <Check size={20} strokeWidth={1.5} className="text-brand-orange" />
      </div>
      <p className="font-display text-brand-white text-2xl tracking-wide">
        You're in the pack.
      </p>
      <p className="text-text-secondary text-sm tracking-wide text-center max-w-xs">
        Watch your inbox — new drop alerts, early access, and pack-only offers.
      </p>
    </m.div>
  )
}

export default function Newsletter() {
  const prefersReduced = useReducedMotion()

  const [email, setEmail]       = useState('')
  const [status, setStatus]     = useState('idle') // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState('')

  const validateEmail = (val) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)

  const handleSubmit = async () => {
    // Reset error
    setErrorMsg('')

    // Client-side validation
    if (!email.trim()) {
      setErrorMsg('Enter your email address.')
      return
    }
    if (!validateEmail(email)) {
      setErrorMsg('That doesn\'t look like a valid email.')
      return
    }

    setStatus('loading')

    // Simulate API call — replace with real endpoint in Phase 2
    await new Promise((resolve) => setTimeout(resolve, 1200))

    setStatus('success')
  }

  return (
    <section
      id="newsletter"
      className="bg-surface border-t border-border-subtle py-section"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-20">
        <div className="max-w-2xl mx-auto">

          <AnimatePresence mode="wait">

            {status === 'success' ? (

              <SuccessMessage key="success" />

            ) : (

              <m.div
                key="form"
                variants={prefersReduced ? {} : staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.4 }}
                className="flex flex-col items-center gap-6 text-center"
              >

                {/* Eyebrow */}
                <m.p
                  variants={staggerItem}
                  className="text-[10px] tracking-[0.4em] uppercase text-brand-orange"
                >
                  Join the pack
                </m.p>

                {/* Headline */}
                <m.h2
                  variants={staggerItem}
                  className="font-display text-brand-white leading-none
                             text-[clamp(2.5rem,6vw,5rem)]"
                >
                  First to the drop.
                </m.h2>

                {/* Subtext */}
                <m.p
                  variants={staggerItem}
                  className="text-text-secondary text-sm leading-relaxed max-w-sm"
                >
                  Drop alerts before anyone else. No spam, no filler.
                  Unsubscribe any time.
                </m.p>

                {/* Email input row */}
                <m.div
                  variants={staggerItem}
                  className="w-full flex flex-col sm:flex-row gap-3"
                >
                  <div className="flex-1 relative">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value)
                        if (errorMsg) setErrorMsg('')
                      }}
                      onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                      placeholder="your@email.com"
                      disabled={status === 'loading'}
                      className={cn(
                        'w-full bg-surface-card border px-4 py-3',
                        'text-sm text-brand-white placeholder:text-text-muted',
                        'outline-none transition-colors duration-150',
                        'disabled:opacity-50 disabled:cursor-not-allowed',
                        errorMsg
                          ? 'border-brand-red focus:border-brand-red'
                          : 'border-border-default focus:border-brand-orange'
                      )}
                      aria-label="Email address"
                      aria-describedby={errorMsg ? 'newsletter-error' : undefined}
                    />

                    {/* Inline error */}
                    <AnimatePresence>
                      {errorMsg && (
                        <m.p
                          id="newsletter-error"
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.2 }}
                          className="absolute -bottom-5 left-0
                                     text-[10px] text-brand-red tracking-wide"
                        >
                          {errorMsg}
                        </m.p>
                      )}
                    </AnimatePresence>
                  </div>

                  <Button
                    variant="primary"
                    size="md"
                    onClick={handleSubmit}
                    disabled={status === 'loading'}
                    className="shrink-0 uppercase tracking-widest
                               flex items-center gap-2"
                  >
                    {status === 'loading' ? (
                      <>
                        <Spinner size="sm" />
                        Joining...
                      </>
                    ) : (
                      <>
                        Join now
                        <ArrowRight size={14} strokeWidth={2} />
                      </>
                    )}
                  </Button>
                </m.div>

                {/* Fine print */}
                <m.p
                  variants={staggerItem}
                  className="text-[10px] tracking-wider text-text-muted"
                >
                  By joining you agree to receive email updates from WildDogs.
                </m.p>

              </m.div>
            )}

          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}