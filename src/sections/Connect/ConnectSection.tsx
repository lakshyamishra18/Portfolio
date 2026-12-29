import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SectionHeading } from '../../components/SectionHeading';
import { SOCIAL_PROFILES } from '../../data/portfolioData';
import { EASE_OUT, handleCardPointerMove } from '../../utils/cardSpotlight';
// Styles: ./ConnectSection.css (loaded in <head> via src/styles/app.css)

interface ConnectSectionProps {
  nameInputRef: React.RefObject<HTMLInputElement | null>;
}

type ContactField = 'name' | 'email' | 'message';

export const ConnectSection: React.FC<ConnectSectionProps> = ({ nameInputRef }) => {
  const [tooltipWarm, setTooltipWarm] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [touched, setTouched] = useState<{
    name?: boolean;
    email?: boolean;
    message?: boolean;
  }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitPulse, setSubmitPulse] = useState(false);
  const [formStatus, setFormStatus] = useState<{
    message: string;
    kind: 'error' | 'success';
  } | null>(null);

  const emailInputRef = useRef<HTMLInputElement>(null);
  const messageInputRef = useRef<HTMLTextAreaElement>(null);
  const tooltipWarmTimerRef = useRef<number | null>(null);
  const tooltipCoolTimerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (tooltipWarmTimerRef.current) window.clearTimeout(tooltipWarmTimerRef.current);
      if (tooltipCoolTimerRef.current) window.clearTimeout(tooltipCoolTimerRef.current);
    },
    []
  );

  const handleTooltipItemEnter = () => {
    if (tooltipCoolTimerRef.current) {
      window.clearTimeout(tooltipCoolTimerRef.current);
      tooltipCoolTimerRef.current = null;
    }
    if (!tooltipWarm && !tooltipWarmTimerRef.current) {
      tooltipWarmTimerRef.current = window.setTimeout(() => {
        setTooltipWarm(true);
        tooltipWarmTimerRef.current = null;
      }, 140);
    }
  };

  const handleTooltipGroupLeave = () => {
    if (tooltipWarmTimerRef.current) {
      window.clearTimeout(tooltipWarmTimerRef.current);
      tooltipWarmTimerRef.current = null;
    }
    tooltipCoolTimerRef.current = window.setTimeout(() => {
      setTooltipWarm(false);
      tooltipCoolTimerRef.current = null;
    }, 350);
  };

  const validateField = (fieldName: ContactField, value: string): string => {
    const trimmed = value.trim();
    if (!trimmed) {
      if (fieldName === 'name') return 'Please enter your name.';
      if (fieldName === 'email') return 'Please enter your email address.';
      return 'Please enter a message.';
    }
    if (fieldName === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return 'Please enter a valid email address.';
    }
    return '';
  };

  const handleFieldChange = (fieldName: ContactField, value: string) => {
    if (fieldName === 'name') setName(value);
    if (fieldName === 'email') setEmail(value);
    if (fieldName === 'message') setMessage(value);

    if (touched[fieldName]) {
      const err = validateField(fieldName, value);
      setErrors((prev) => ({ ...prev, [fieldName]: err }));
    }
  };

  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (honeypot) return;

    setFormStatus(null);
    const nameErr = validateField('name', name);
    const emailErr = validateField('email', email);
    const messageErr = validateField('message', message);

    setTouched({ name: true, email: true, message: true });
    setErrors({ name: nameErr, email: emailErr, message: messageErr });

    if (nameErr) {
      nameInputRef.current?.focus();
      return;
    }
    if (emailErr) {
      emailInputRef.current?.focus();
      return;
    }
    if (messageErr) {
      messageInputRef.current?.focus();
      return;
    }

    setIsSubmitting(true);
    setSubmitPulse(true);
    setTimeout(() => setSubmitPulse(false), 300);

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);

    try {
      const formData = new FormData();
      formData.set('name', name.trim());
      formData.set('email', email.trim());
      formData.set('message', message.trim());
      formData.set('_subject', 'New portfolio message');

      const response = await fetch('https://formspree.io/f/mzeelgbe', {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
        signal: controller.signal,
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.ok === false) {
        throw new Error('delivery-failed');
      }

      setFormStatus({
        message: 'Thanks for reaching out—your message is in my inbox.',
        kind: 'success',
      });
      setSubmitPulse(true);
      setTimeout(() => setSubmitPulse(false), 300);
      setName('');
      setEmail('');
      setMessage('');
      setTouched({});
      setErrors({});
    } catch (error: unknown) {
      const isAbort = error instanceof Error && error.name === 'AbortError';
      setFormStatus({
        message: isAbort
          ? 'This is taking longer than expected. Your message may not have arrived—please try again shortly.'
          : 'Your message could not be sent right now. Your text is still here—please try again.',
        kind: 'error',
      });
    } finally {
      clearTimeout(timer);
      setIsSubmitting(false);
    }
  };

  return (
    <section id="connect" className="connect" aria-labelledby="connect-title">
      <div className="container">
        <div className="contact-grid">
          <div className="invitation">
            <SectionHeading
              id="connect-title"
              text="Let’s connect."
              className="connect-heading-wrap"
            />
            <p className="contact-copy">
              Whether you’re a recruiter, a fellow student, or someone with an idea or honest
              feedback—I’d love to hear from you. Drop a note here or reach out on any platform
              below.
            </p>

            <div
              className="social-links"
              data-tooltip-warm={String(tooltipWarm)}
              onMouseLeave={handleTooltipGroupLeave}
            >
              {SOCIAL_PROFILES.map((profile) => {
                const SocialIcon = profile.icon;
                return (
                  <a
                    key={profile.key}
                    href={profile.href}
                    target={profile.external ? '_blank' : undefined}
                    rel={profile.external ? 'noopener noreferrer' : undefined}
                    aria-label={
                      profile.external
                        ? `${profile.ariaLabel} (opens in a new tab)`
                        : profile.ariaLabel
                    }
                    data-tooltip={profile.label}
                    data-cursor-label={profile.cursorLabel}
                    onMouseEnter={handleTooltipItemEnter}
                    onFocus={handleTooltipItemEnter}
                  >
                    <span className="social-icon-inner">
                      <SocialIcon />
                    </span>
                  </a>
                );
              })}
            </div>
          </div>

          <form
            id="contact-form"
            className="contact-form sheen-card"
            method="post"
            noValidate
            aria-busy={isSubmitting}
            onSubmit={handleContactSubmit}
            onMouseMove={handleCardPointerMove}
          >
            <div className="form-heading">
              <p className="form-kicker">DIRECT MESSAGE</p>
              <h3>Start a conversation.</h3>
            </div>

            <div className="form-details-row">
              <div className="form-field">
                <label htmlFor="contact-name">NAME</label>
                <input
                  ref={nameInputRef}
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  autoComplete="name"
                  maxLength={120}
                  required
                  value={name}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby="name-error"
                  onChange={(e) => handleFieldChange('name', e.target.value)}
                />
                <span className="field-error" id="name-error" hidden={!errors.name}>
                  {errors.name}
                </span>
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">EMAIL</label>
                <input
                  ref={emailInputRef}
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="name@example.com"
                  autoComplete="email"
                  maxLength={254}
                  required
                  value={email}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby="email-error"
                  onChange={(e) => handleFieldChange('email', e.target.value)}
                />
                <span className="field-error" id="email-error" hidden={!errors.email}>
                  {errors.email}
                </span>
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">MESSAGE</label>
              <textarea
                ref={messageInputRef}
                id="contact-message"
                name="message"
                placeholder="Share your idea, feedback, or question..."
                rows={5}
                maxLength={5000}
                required
                value={message}
                aria-invalid={Boolean(errors.message)}
                aria-describedby="message-error"
                onChange={(e) => handleFieldChange('message', e.target.value)}
              />
              <span className="field-error" id="message-error" hidden={!errors.message}>
                {errors.message}
              </span>
            </div>

            <div className="honeypot" aria-hidden="true">
              <label htmlFor="website">Leave this empty</label>
              <input
                id="website"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <button
              className={`button send-button animated-btn ${submitPulse ? 'pulse-confirm' : ''}`}
              type="submit"
              data-cursor-label="Send"
              disabled={isSubmitting}
            >
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={isSubmitting ? 'sending' : 'send'}
                  className="send-label"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18, ease: EASE_OUT }}
                >
                  {isSubmitting ? 'Sending…' : 'Send message'}
                </motion.span>
              </AnimatePresence>
              <span className="arrow-right" aria-hidden="true" />
            </button>

            <AnimatePresence mode="popLayout">
              {formStatus && (
                <motion.p
                  key={formStatus.message}
                  className="form-status"
                  data-kind={formStatus.kind}
                  role={formStatus.kind === 'error' ? 'alert' : 'status'}
                  aria-live={formStatus.kind === 'error' ? 'assertive' : 'polite'}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: EASE_OUT }}
                >
                  {formStatus.message}
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </div>
      </div>
    </section>
  );
};
