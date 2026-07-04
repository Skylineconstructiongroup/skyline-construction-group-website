'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { ServiceIcon } from '@/components/ui/Icons';
import { services } from '@/lib/data';
import { cn } from '@/lib/utils';

type Data = { service: string; property: string; urgency: string; name: string; email: string; phone: string; postcode: string; message: string };
const empty: Data = { service: '', property: '', urgency: '', name: '', email: '', phone: '', postcode: '', message: '' };

const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const phoneOk = (v: string) => v.replace(/\D/g, '').length >= 9;
const postcodeOk = (v: string) => /^\d{4}\s?[a-zA-Z]{0,2}$/.test(v.trim());

const steps = ['Dienst', 'Situatie', 'Gegevens', 'Bevestiging'];

/** 4-step glass wizard with realtime validation and an Apple-like flow. */
export function QuoteWizard() {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [data, setData] = useState<Data>(empty);
  const [done, setDone] = useState(false);
  const set = (k: keyof Data, v: string) => setData((d) => ({ ...d, [k]: v }));

  const valid = useMemo(() => {
    if (step === 0) return !!data.service;
    if (step === 1) return !!data.property && !!data.urgency;
    if (step === 2) return data.name.length > 1 && emailOk(data.email) && phoneOk(data.phone) && postcodeOk(data.postcode);
    return true;
  }, [step, data]);

  const go = (d: number) => { setDir(d); setStep((s) => Math.min(steps.length - 1, Math.max(0, s + d))); };

  if (done) return <Success name={data.name} />;

  return (
    <div className="rounded-[1.6rem] glass p-6 md:p-10">
      {/* progress bar */}
      <div className="mb-10">
        <div className="mb-4 flex items-center justify-between">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <motion.span
                animate={{ backgroundColor: i <= step ? '#131417' : '#FFFFFF', color: i <= step ? '#F5F3EF' : '#71747B' }}
                className="grid h-8 w-8 place-items-center rounded-full border border-concrete text-xs font-medium"
              >
                {i < step ? '✓' : i + 1}
              </motion.span>
              <span className={cn('hidden text-sm md:block', i <= step ? 'text-chalk' : 'text-fog')}>{s}</span>
            </div>
          ))}
        </div>
        <div className="h-1 overflow-hidden rounded-full bg-concrete/60">
          <motion.div className="h-full rounded-full bg-chalk" animate={{ width: `${(step / (steps.length - 1)) * 100}%` }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} />
        </div>
      </div>

      <AnimatePresence mode="wait" custom={dir}>
        <motion.div
          key={step}
          custom={dir}
          variants={{
            enter: (d: number) => ({ opacity: 0, x: 24 * d }),
            center: { opacity: 1, x: 0 },
            exit: (d: number) => ({ opacity: 0, x: -24 * d }),
          }}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {step === 0 && (
            <div>
              <h3 className="mb-2 font-display text-2xl font-semibold">Waar kunnen we u mee helpen?</h3>
              <p className="mb-6 text-sm text-fog">Kies de dienst die het best past — u kunt dit later toelichten.</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {services.map((s) => {
                  const on = data.service === s.title;
                  return (
                    <button key={s.slug} onClick={() => set('service', s.title)} data-cursor="explore"
                      className={cn('flex items-center gap-3 rounded-xl border p-4 text-left text-sm transition-all duration-300', on ? 'border-chalk bg-chalk/[0.04] text-chalk shadow-soft' : 'border-concrete bg-steel text-fog hover:border-fog')}>
                      <span className={cn('grid h-9 w-9 shrink-0 place-items-center rounded-lg transition-colors', on ? 'bg-chalk text-void' : 'bg-anthracite text-mist')}>
                        <ServiceIcon slug={s.slug} width={18} height={18} />
                      </span>
                      {s.title}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-8">
              <div>
                <h3 className="mb-4 font-display text-2xl font-semibold">Type woning</h3>
                <div className="flex flex-wrap gap-3">
                  {['Eengezinswoning', 'Appartement', 'Bedrijfspand', 'Anders'].map((o) => (
                    <Chip key={o} active={data.property === o} onClick={() => set('property', o)}>{o}</Chip>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="mb-4 font-display text-2xl font-semibold">Hoe urgent is het?</h3>
                <div className="flex flex-wrap gap-3">
                  {['Actieve lekkage (spoed)', 'Binnen enkele weken', 'Oriënterend'].map((o) => (
                    <Chip key={o} active={data.urgency === o} onClick={() => set('urgency', o)}>{o}</Chip>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Naam" value={data.name} onChange={(v) => set('name', v)} valid={data.name.length > 1} hint="Vul uw volledige naam in" />
              <Field label="Postcode" value={data.postcode} onChange={(v) => set('postcode', v)} valid={postcodeOk(data.postcode)} hint="Bijv. 3433 PG" />
              <Field label="E-mail" type="email" value={data.email} onChange={(v) => set('email', v)} valid={emailOk(data.email)} hint="Geen geldig e-mailadres" />
              <Field label="Telefoon" value={data.phone} onChange={(v) => set('phone', v)} valid={phoneOk(data.phone)} hint="Minimaal 9 cijfers" />
              <div className="sm:col-span-2">
                <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-fog">Toelichting (optioneel)</label>
                <textarea rows={3} value={data.message} onChange={(e) => set('message', e.target.value)} className="w-full rounded-xl border border-concrete bg-steel px-4 py-3 text-chalk outline-none transition focus:border-chalk focus:ring-4 focus:ring-chalk/5" />
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h3 className="mb-2 font-display text-2xl font-semibold">Klopt dit zo?</h3>
              <p className="mb-6 text-sm text-fog">Controleer uw aanvraag voordat u verstuurt.</p>
              <dl className="space-y-1 overflow-hidden rounded-xl border border-concrete bg-steel">
                {[['Dienst', data.service], ['Woning', data.property], ['Urgentie', data.urgency], ['Naam', data.name], ['E-mail', data.email], ['Telefoon', data.phone], ['Postcode', data.postcode]].map(([k, v], i) => (
                  <div key={k} className={cn('flex justify-between gap-6 px-6 py-3 text-sm', i % 2 && 'bg-anthracite/50')}><dt className="text-fog">{k}</dt><dd className="text-right font-medium text-chalk">{v || '—'}</dd></div>
                ))}
              </dl>
              <p className="mt-4 text-xs text-fog">Door te verzenden gaat u akkoord met contact over uw aanvraag. Wij reageren binnen 24 uur.</p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="mt-10 flex items-center justify-between">
        <button onClick={() => go(-1)} disabled={step === 0} data-cursor="explore" className={cn('text-sm uppercase tracking-[0.15em] transition-colors', step === 0 ? 'text-concrete' : 'text-fog hover:text-chalk')}>← Terug</button>
        {step < steps.length - 1 ? (
          <MagneticButton onClick={() => valid && go(1)} cursor="explore" arrow className={cn(!valid && 'pointer-events-none opacity-40')}>Volgende</MagneticButton>
        ) : (
          <MagneticButton onClick={() => setDone(true)} cursor="open" arrow>Verstuur aanvraag</MagneticButton>
        )}
      </div>
    </div>
  );
}

function Success({ name }: { name: string }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className="rounded-[1.6rem] glass p-12 text-center">
      <div className="relative mx-auto mb-8 h-20 w-20">
        <motion.span initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.5, ease: [0.16, 1.4, 0.3, 1] }} className="absolute inset-0 grid place-items-center rounded-full bg-chalk">
          <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="#F5F3EF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="m5 13 4 4 10-10" strokeDasharray="32" className="animate-draw-check" />
          </svg>
        </motion.span>
        <motion.span initial={{ scale: 0.8, opacity: 0.6 }} animate={{ scale: 1.6, opacity: 0 }} transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }} className="absolute inset-0 rounded-full border-2 border-chalk" />
      </div>
      <h3 className="font-display text-3xl font-semibold">Aanvraag ontvangen</h3>
      <p className="mx-auto mt-4 max-w-md text-mist">Bedankt, {name.split(' ')[0] || 'bedankt'}. Wij nemen binnen 24 uur contact met u op om uw gratis dakcheck in te plannen.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-2 text-xs text-fog">
        <span className="rounded-full glass-light px-3 py-1.5">Binnen 24 uur reactie</span>
        <span className="rounded-full glass-light px-3 py-1.5">Gratis &amp; vrijblijvend</span>
        <span className="rounded-full glass-light px-3 py-1.5">Rapport met foto's</span>
      </div>
    </motion.div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} data-cursor="explore" className={cn('rounded-full border px-5 py-2.5 text-sm transition-all duration-300', active ? 'border-chalk bg-chalk text-void shadow-soft' : 'border-concrete bg-steel text-fog hover:border-fog')}>{children}</button>
  );
}

function Field({ label, value, onChange, valid, hint, type = 'text' }: { label: string; value: string; onChange: (v: string) => void; valid: boolean; hint?: string; type?: string }) {
  const [touched, setTouched] = useState(false);
  const showError = touched && !valid && value.length > 0;
  return (
    <div>
      <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-fog">{label}</label>
      <div className="relative">
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={() => setTouched(true)}
          className={cn('w-full rounded-xl border bg-steel px-4 py-3 text-chalk outline-none transition focus:ring-4', showError ? 'border-red-400/70 focus:ring-red-400/10' : valid ? 'border-chalk/50 focus:ring-chalk/5' : 'border-concrete focus:border-chalk focus:ring-chalk/5')}
        />
        <AnimatePresence>
          {valid && (
            <motion.span initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0, opacity: 0 }} className="absolute right-3 top-1/2 -translate-y-1/2 text-ember">✓</motion.span>
          )}
        </AnimatePresence>
      </div>
      <AnimatePresence>
        {showError && hint && (
          <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mt-1.5 text-xs text-red-500/80">{hint}</motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
