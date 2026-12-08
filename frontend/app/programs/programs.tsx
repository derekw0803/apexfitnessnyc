import { Check } from 'lucide-react';
import Link from 'next/link';
import { PLANS, formatDollars } from '@/lib/plans';

/**
 * Informational — states real starting prices, but no checkout here.
 * Purchasing happens exclusively through the logged-in /payments page;
 * this page exists to describe what each month of the program covers and
 * costs for visitors deciding whether to reach out.
 *
 * Pulls name/desc/features/price straight from lib/plans.ts's PLANS (the
 * same catalogue checkout prices from) rather than duplicating that copy,
 * so this page can't drift out of sync with what the program actually
 * includes or costs.
 */
const MONTH_PLAN_IDS = ['program-1-month', 'program-2-month', 'program-3-month'];
const monthPlans = MONTH_PLAN_IDS.map((id) => PLANS.find((p) => p.id === id)).filter(
  (p): p is NonNullable<typeof p> => p !== undefined,
);

const ADD_ON_PLAN_IDS = ['coaching-1-on-1', 'nutrition-custom'];
const addOnPlans = ADD_ON_PLAN_IDS.map((id) => PLANS.find((p) => p.id === id)).filter(
  (p): p is NonNullable<typeof p> => p !== undefined,
);

export default function ProgramsPage() {
  return (
    <div className="section" style={{ minHeight: 'calc(100vh - 72px)' }}>
      <div className="section-inner">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="section-label" style={{ justifyContent: 'center' }}>
            The Program
          </div>
          <h2 id="pricing" className="section-h2" style={{ margin: '0.5rem 0' }}>
            Three Months. One Protocol.
          </h2>
          <p className="section-sub" style={{ margin: '0 auto', maxWidth: 600 }}>
            Here&apos;s what each phase of the program covers. Reach out to get started, or sign in
            if you&apos;re already a member.
          </p>
        </div>

        {/* Program months */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
            alignItems: 'stretch',
          }}
        >
          {monthPlans.map((plan, i) => (
            <div
              key={plan.id}
              style={{
                background: 'var(--charcoal)',
                border: '1px solid var(--border)',
                padding: '3rem 2.5rem',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-condensed)',
                  fontSize: '0.75rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--gold)',
                  marginBottom: '0.5rem',
                }}
              >
                Month {i + 1}
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '2.5rem',
                  color: 'var(--cream)',
                  marginBottom: '0.5rem',
                  letterSpacing: '0.05em',
                }}
              >
                {plan.name}
              </h3>

              <div
                style={{
                  color: 'var(--gold)',
                  fontFamily: 'var(--font-condensed)',
                  fontWeight: 700,
                  fontSize: '1.1rem',
                  marginBottom: '1rem',
                }}
              >
                ${formatDollars(plan.amount)}{' '}
                <span style={{ color: 'var(--muted)', fontWeight: 400, fontSize: '0.8rem' }}>
                  one-time
                </span>
              </div>

              <p
                style={{
                  color: 'rgba(240,235,224,0.6)',
                  fontSize: '0.9rem',
                  lineHeight: 1.6,
                  paddingBottom: '2rem',
                  borderBottom: '1px solid rgba(255,255,255,0.05)',
                  marginBottom: '2rem',
                }}
              >
                {plan.desc}
              </p>

              <ul style={{ listStyle: 'none', flex: 1 }}>
                {plan.features.map((f, j) => (
                  <li
                    key={j}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      marginBottom: '1rem',
                      fontSize: '0.95rem',
                      color: 'var(--cream)',
                    }}
                  >
                    <Check size={13} className="shrink-0 text-gold" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Logistics */}
        <div
          style={{
            marginTop: '3rem',
            padding: '1.5rem 2rem',
            background: 'var(--charcoal)',
            border: '1px solid var(--border)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1.5rem',
          }}
        >
          <div>
            <div
              style={{
                color: 'var(--gold)',
                fontFamily: 'var(--font-condensed)',
                fontSize: '0.75rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                marginBottom: '0.4rem',
              }}
            >
              Where
            </div>
            <p style={{ color: 'var(--muted)', fontSize: '0.88rem', lineHeight: 1.6 }}>
              In-person coaching in New York City. Online coaching and nutrition plans available
              nationwide.
            </p>
          </div>
          <div>
            <div
              style={{
                color: 'var(--gold)',
                fontFamily: 'var(--font-condensed)',
                fontSize: '0.75rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                marginBottom: '0.4rem',
              }}
            >
              Training Frequency
            </div>
            <p style={{ color: 'var(--muted)', fontSize: '0.88rem', lineHeight: 1.6 }}>
              5 programmed training days per week, built around your schedule.
            </p>
          </div>
          <div>
            <div
              style={{
                color: 'var(--gold)',
                fontFamily: 'var(--font-condensed)',
                fontSize: '0.75rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                marginBottom: '0.4rem',
              }}
            >
              Equipment
            </div>
            <p style={{ color: 'var(--muted)', fontSize: '0.88rem', lineHeight: 1.6 }}>
              Standard gym equipment (barbell, dumbbells, trap bar, cardio machine) at a gym of
              your choice. No specialized equipment to buy.
            </p>
          </div>
        </div>

        {/* Add-on services */}
        <div style={{ textAlign: 'center', margin: '5rem 0 2.5rem' }}>
          <div className="section-label" style={{ justifyContent: 'center' }}>
            Also Available
          </div>
          <h3 className="section-h2" style={{ margin: '0.5rem 0', fontSize: '2rem' }}>
            Add-On Services
          </h3>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
            alignItems: 'stretch',
          }}
        >
          {addOnPlans.map((plan) => (
            <div
              key={plan.id}
              style={{
                background: 'var(--charcoal)',
                border: '1px solid var(--border)',
                padding: '3rem 2.5rem',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '2.5rem',
                  color: 'var(--cream)',
                  marginBottom: '0.5rem',
                  letterSpacing: '0.05em',
                }}
              >
                {plan.name}
              </h3>

              <div
                style={{
                  color: 'var(--gold)',
                  fontFamily: 'var(--font-condensed)',
                  fontWeight: 700,
                  fontSize: '1.1rem',
                  marginBottom: '1rem',
                }}
              >
                ${formatDollars(plan.amount)}{' '}
                <span style={{ color: 'var(--muted)', fontWeight: 400, fontSize: '0.8rem' }}>
                  one-time
                </span>
              </div>

              <p
                style={{
                  color: 'rgba(240,235,224,0.6)',
                  fontSize: '0.9rem',
                  lineHeight: 1.6,
                  paddingBottom: '2rem',
                  borderBottom: '1px solid rgba(255,255,255,0.05)',
                  marginBottom: '2rem',
                }}
              >
                {plan.desc}
              </p>

              <ul style={{ listStyle: 'none', flex: 1 }}>
                {plan.features.map((f, j) => (
                  <li
                    key={j}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      marginBottom: '1rem',
                      fontSize: '0.95rem',
                      color: 'var(--cream)',
                    }}
                  >
                    <Check size={13} className="shrink-0 text-gold" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div
          style={{
            textAlign: 'center',
            marginTop: '4rem',
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap',
          }}
        >
          <Link className="btn-gold" href="/contact">
            Book Your Free Intro Call
          </Link>
          <Link className="btn-outline" href="/login">
            Member Login
          </Link>
        </div>

        <p
          style={{
            textAlign: 'center',
            marginTop: '2rem',
            color: 'var(--muted)',
            fontSize: '0.78rem',
            lineHeight: 1.7,
            maxWidth: 640,
            marginLeft: 'auto',
            marginRight: 'auto',
          }}
        >
          APEX provides fitness and general nutrition coaching. It is not medical care and does not
          replace advice from your physician. Consult your doctor before beginning any exercise or
          nutrition program, particularly if you have a heart condition, high blood pressure,
          diabetes, an injury, or take prescription medication.
        </p>
      </div>
    </div>
  );
}
