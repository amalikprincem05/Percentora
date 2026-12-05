import { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Have a question, formula suggestion, or feedback for Percentora? Reach out through our contact form.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="mb-4">
            <span className="badge text-bg-primary mb-2">Get in Touch</span>
            <h1 className="fw-bold mb-2">Contact Percentora</h1>
            <p className="text-body-secondary">
              Spotted an edge case, want to suggest an improvement to one of our four calculators, or have a general inquiry? Send us a message below.
            </p>
          </div>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
