import { useEffect, useRef, useState } from 'react';
import { LoaderCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { EASE_OUT, handleCardPointerMove } from '../../utils/cardSpotlight.js';
import { SOCIAL_PROFILES } from '../../data/socialProfiles.js';
import { sendMessage, validateField } from './contact.js';

const emailLink = SOCIAL_PROFILES.find((profile) => profile.key === 'email').href;
const HOLD_MS = 750;
const EMPTY_FIELDS = { name: '', email: '', message: '' };

export function ContactForm({ nameInputRef }) {
  const [fields, setFields] = useState(EMPTY_FIELDS);
  const { name, email, message } = fields;
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitPulse, setSubmitPulse] = useState(false);
  const [formStatus, setFormStatus] = useState(null);
  const [confirmation, setConfirmation] = useState(null);
  const hold = useRef(null);
  const holdTimer = useRef(null);
  const sending = useRef(false);
  const emailInputRef = useRef(null);
  const messageInputRef = useRef(null);
  const pulseTimer = useRef(null);
  useEffect(() => () => {
    clearTimeout(holdTimer.current);
    clearTimeout(pulseTimer.current);
  }, []);

  function pulseButton() {
    setSubmitPulse(true);
    clearTimeout(pulseTimer.current);
    pulseTimer.current = setTimeout(() => setSubmitPulse(false), 300);
  }

  const handleFieldChange = (fieldName, value) => {
    cancelConfirmation();
    setFields((prev) => ({ ...prev, [fieldName]: value }));
    setErrors((prev) => ({ ...prev, [fieldName]: '' }));
    setFormStatus(null);
  };

  function handleBlur(event) {
    if (sending.current) return;
    const { name, value } = event.currentTarget;
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  }

  function cancelConfirmation() {
    clearTimeout(holdTimer.current);
    hold.current = null;
    setConfirmation(null);
  }

  function validate() {
    if (sending.current || honeypot) return false;
    setFormStatus(null);
    const nameError = validateField('name', name);
    const emailError = validateField('email', email);
    const messageError = validateField('message', message);

    setErrors({ name: nameError, email: emailError, message: messageError });

    if (nameError) nameInputRef.current?.focus();
    else if (emailError) emailInputRef.current?.focus();
    else if (messageError) messageInputRef.current?.focus();
    return !(nameError || emailError || messageError);
  }

  function beginHold(event) {
    if (!event.isPrimary || event.button !== 0) return;
    cancelConfirmation();
    if (!validate()) {
      event.preventDefault();
      return;
    }
    event.currentTarget.setPointerCapture(event.pointerId);
    hold.current = { id: event.pointerId, start: event.timeStamp };
    setConfirmation('holding');
    holdTimer.current = setTimeout(() => setConfirmation('ready'), HOLD_MS);
  }

  function insideButton(event) {
    const bounds = event.currentTarget.parentElement.getBoundingClientRect();
    return event.clientX >= bounds.left && event.clientX <= bounds.right &&
      event.clientY >= bounds.top && event.clientY <= bounds.bottom;
  }

  function releaseHold(event) {
    if (hold.current?.id !== event.pointerId) return;
    const complete = event.timeStamp - hold.current.start >= HOLD_MS;
    cancelConfirmation();
    if (complete && insideButton(event)) submitMessage();
  }

  function confirmWithKeyboard(event) {
    if (event.detail !== 0 || hold.current || !validate()) return;
    if (confirmation === 'keyboard') submitMessage();
    else setConfirmation('keyboard');
  }

  async function submitMessage() {
    if (!validate()) return;
    cancelConfirmation();
    sending.current = true;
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
      sending.current = false;
      setIsSubmitting(false);
    }
  }

  let sendLabel = 'Hold to send message';
  if (isSubmitting) sendLabel = 'Sending…';
  else if (confirmation === 'holding') sendLabel = 'Keep holding…';
  else if (confirmation === 'ready') sendLabel = 'Release to send';
  else if (confirmation === 'keyboard') sendLabel = 'Press again to send';

  return (
    <form
      id="contact-form"
      className="contact-form sheen-card"
      method="post"
      noValidate
      aria-busy={isSubmitting}
      onSubmit={(event) => event.preventDefault()}
      onPointerMove={handleCardPointerMove}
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
            readOnly={isSubmitting}
            onBlur={handleBlur}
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
            readOnly={isSubmitting}
            onBlur={handleBlur}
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
          readOnly={isSubmitting}
          onBlur={handleBlur}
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

      <span className="magnetic-hit">
        <button
          className={`button send-button animated-btn magnetic-action ${submitPulse ? 'pulse-confirm' : ''}`}
          type="button"
          data-confirmation={confirmation}
          onPointerDown={beginHold}
          onPointerLeave={(event) => {
            if (hold.current?.id === event.pointerId) cancelConfirmation();
          }}
          onPointerMove={(event) => {
            if (hold.current?.id === event.pointerId && !insideButton(event)) cancelConfirmation();
          }}
          onPointerUp={releaseHold}
          onPointerCancel={cancelConfirmation}
          onLostPointerCapture={(event) => {
            if (hold.current?.id === event.pointerId) cancelConfirmation();
          }}
          onBlur={cancelConfirmation}
          onKeyDown={(event) => {
            if (event.key === 'Escape') cancelConfirmation();
            if (event.repeat) event.preventDefault();
          }}
          onClick={confirmWithKeyboard}
          onContextMenu={(event) => event.preventDefault()}
          style={{ '--hold-duration': HOLD_MS + 'ms' }}
          data-cursor-label="Send"
          disabled={isSubmitting}
        >
          <span className="magnetic-content" aria-live="polite">
            {isSubmitting && <LoaderCircle size={18} className="send-spinner" aria-hidden="true" />}
            <span className="send-label">
              {sendLabel}
            </span>
          </span>
        </button>
      </span>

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
            {formStatus.kind === 'error' && (
              <> Or email <a href={emailLink}>{emailLink.slice(7)}</a>.</>
            )}
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}
