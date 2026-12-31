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
              If you’ve spotted something I could improve, have a project in mind or know of an
              internship where I could contribute and learn, I’d love to hear from you.
            </p>

            <SocialLinks />
          </div>
          <ContactForm nameInputRef={nameInputRef} />
        </div>
      </div>
    </section>
  );
}
