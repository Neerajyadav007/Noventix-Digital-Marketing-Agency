import {Facebook, Instagram, Linkedin} from 'lucide-react';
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
        {label: 'Instagram', href: 'https://www.instagram.com/', icon: <Instagram />},
        {label: 'Facebook', href: 'https://www.facebook.com/', icon: <Facebook />},
        {label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: <Linkedin />},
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
