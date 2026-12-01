import type { Metadata } from 'next';
import ContactSection from '@/components/contact-section';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact Tadele Mesfin by email, phone, LinkedIn, GitHub or Telegram, or send a message through the contact form.',
  alternates: { canonical: '/contact' },
};

export default function Page() {
  return (
    <div className="w-full">
      <ContactSection />
    </div>
  );
}
