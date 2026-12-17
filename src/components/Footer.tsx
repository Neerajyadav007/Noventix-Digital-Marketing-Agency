import {Instagram, Linkedin} from 'lucide-react';
import FooterSection from './ui/footer-section';
import {BRAND, IMAGES, buildWhatsAppLink} from '../data/content';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <FooterSection
      className="mt-20 bg-white"
      year={CURRENT_YEAR}
      logo={
        <a href="/" className="flex items-center gap-2.5">
          <img
            src={IMAGES.logo}
            alt="Noventix logo"
            width={32}
            height={32}
            className="h-8 w-8 rounded-full"
          />
          <span className="font-display text-xl font-bold tracking-tight text-foreground">
            {BRAND.name}
          </span>
        </a>
      }
      tagline={`Web development, application development, automation and digital marketing for local businesses in India. Based in ${BRAND.city}.`}
      socials={[
        {label: 'Instagram', href: 'https://www.instagram.com/official.noventix/', icon: <Instagram />},
        {
          label: 'X',
          href: 'https://x.com/Org_noventix',
          icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          ),
        },
        {label: 'LinkedIn', href: 'https://www.linkedin.com/in/noventix-solution', icon: <Linkedin />},
      ]}
      columns={[
        {
          title: 'Product & Agency',
          links: [
            {label: 'QR Menu System', href: '/qr-menu'},
            {label: 'Live Restaurant Demo', href: '/demo'},
            {label: 'Pricing (INR)', href: '/pricing'},
            {label: 'Marketing Services', href: '/services'},
          ],
        },
        {
          title: 'Company & Resources',
          links: [
            {label: 'Case Studies', href: '/case-studies'},
            {label: 'Blog & Guides', href: '/blog'},
            {label: 'About Noventix', href: '/about'},
            {label: 'Contact & Book a Call', href: '/contact'},
          ],
        },
        {
          title: 'Direct Contact',
          links: [
            {
              label: `WhatsApp: ${BRAND.whatsappDisplay}`,
              href: buildWhatsAppLink('Hi Noventix, I have a question from your website footer.'),
            },
            {label: BRAND.email, href: `mailto:${BRAND.email}`},
            {label: BRAND.appUrl, href: `https://${BRAND.appUrl}`},
            {label: BRAND.menuUrl, href: `https://${BRAND.menuUrl}`},
          ],
        },
      ]}
      copyright="Noventix. Built in India for restaurants & local businesses."
      legalLinks={[
        {label: 'Privacy Policy', href: '/privacy'},
        {label: 'Terms of Service', href: '/terms'},
        {label: 'Refund Policy', href: '/refund-policy'},
      ]}
    />
  );
}
