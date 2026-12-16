const phoneDigits = '918630123789'

// Tablets and desktops can't reliably place calls, so only phones get tel: links and the WhatsApp app.
export const isPhone = /iPhone|Android.*Mobile/i.test(navigator.userAgent)

export const whatsappLink = {
  href: isPhone ? `https://wa.me/${phoneDigits}` : `https://web.whatsapp.com/send?phone=${phoneDigits}`,
  target: '_blank',
  rel: 'noopener noreferrer',
}

export const phoneLink = isPhone ? { href: `tel:+${phoneDigits}` } : whatsappLink

// PLACEHOLDER email, address and socials — replace before launch.
export const site = {
  name: 'HelioMed',
  legalName: 'Dhyota Global Healthcare Solutions Pvt. Ltd.',
  tagline: 'Precision devices for modern urology.',
  email: 'hello@example.com',
  phone: '+91 86301 23789',
  address: ['Street address, Building name', 'Hyderabad, Telangana 500000', 'India'],
  socials: [{ label: 'LinkedIn', href: '#' }],
}
