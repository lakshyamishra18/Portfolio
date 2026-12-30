import { SectionHeading } from '../../components/SectionHeading.jsx';
import { SocialLinks } from './SocialLinks.jsx';
import { ContactForm } from './ContactForm.jsx';

export function Connect({ nameInputRef }) {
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

            <SocialLinks />
          </div>
          <ContactForm nameInputRef={nameInputRef} />
        </div>
      </div>
    </section>
  );
}
