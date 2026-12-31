import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { EASE_OUT, handleCardPointerMove } from '../../utils/cardSpotlight.js';
import { sendMessage, validateField } from './contact.js';

const EMPTY_FIELDS = { name: '', email: '', message: '' };

export function ContactForm({ nameInputRef }) {
  const [fields, setFields] = useState(EMPTY_FIELDS);
  const { name, email, message } = fields;
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitPulse, setSubmitPulse] = useState(false);
  const [formStatus, setFormStatus] = useState(null);

  const emailInputRef = useRef(null);
  const messageInputRef = useRef(null);
  const pulseTimer = useRef(null);
  useEffect(() => () => clearTimeout(pulseTimer.current), []);

  function pulseButton() {
    setSubmitPulse(true);
    clearTimeout(pulseTimer.current);
    pulseTimer.current = setTimeout(() => setSubmitPulse(false), 300);
  }

  const handleFieldChange = (fieldName, value) => {
    setFields((prev) => ({ ...prev, [fieldName]: value }));

    if (touched[fieldName]) {
      const err = validateField(fieldName, value);
      setErrors((prev) => ({ ...prev, [fieldName]: err }));
    }
  };

  async function handleContactSubmit(event) {
    event.preventDefault();
    if (isSubmitting || honeypot) return;

    setFormStatus(null);
    const nameError = validateField('name', name);
    const emailError = validateField('email', email);
    const messageError = validateField('message', message);

    setTouched({ name: true, email: true, message: true });
    setErrors({ name: nameError, email: emailError, message: messageError });

    if (nameError) {
      nameInputRef.current?.focus();
      return;
    }
    if (emailError) {
      emailInputRef.current?.focus();
      return;
    }
    if (messageError) {
      messageInputRef.current?.focus();
      return;
    }

    setIsSubmitting(true);
    pulseButton();

    try {
      await sendMessage(fields);
      setFormStatus({
        message: 'Thanks for reaching out. Your message has been sent.',
        kind: 'success',
      });
      pulseButton();
      setFields(EMPTY_FIELDS);
      setTouched({});
      setErrors({});
    } catch (error) {
      const isAbort = error instanceof Error && error.name === 'AbortError';
      setFormStatus({
        message: isAbort
          ? 'This is taking longer than expected. Your text is still here. Please try again in a minute.'
          : 'Your message could not be sent right now. Your text is still here—please try again.',
        kind: 'error',
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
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
          placeholder="What would you like to say?"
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
        className={`button send-button animated-btn magnetic-action ${submitPulse ? 'pulse-confirm' : ''}`}
        type="submit"
        data-cursor-label="Send"
        disabled={isSubmitting}
      >
        <span className="magnetic-content">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={isSubmitting ? 'sending' : 'send'}
              className="send-label"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: EASE_OUT }}
            >
              {isSubmitting ? 'Sending…' : 'Send message'}
            </motion.span>
          </AnimatePresence>
          <span className="arrow-right" aria-hidden="true" />
        </span>
      </button>

      <AnimatePresence mode="popLayout">
        {formStatus && (
          <motion.p
            key={formStatus.message}
            className="form-status"
            data-kind={formStatus.kind}
            role={formStatus.kind === 'error' ? 'alert' : 'status'}
            aria-live={formStatus.kind === 'error' ? 'assertive' : 'polite'}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.26, ease: EASE_OUT }}
          >
            {formStatus.message}
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}
