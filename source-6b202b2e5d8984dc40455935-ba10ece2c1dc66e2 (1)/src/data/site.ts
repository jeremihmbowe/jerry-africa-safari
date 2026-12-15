// Brand + contact details. The phone, email and address below are
// placeholders: replace them with Jerry Africa's real details before launch.
export const site = {
  name: 'Jerry Africa — Safari & Tours, Arusha Tanzania',
  brand: 'Jerry Africa',
  tagline: 'Safari & Tours • Arusha, Tanzania',
  description:
    'Custom Big Five safaris, Kilimanjaro summits and Zanzibar escapes curated by local Arusha experts. Private 4x4 Land Cruisers, certified mountain guides, locally owned.',
  whatsappDisplay: '+255 784 JERRY',
  // Digits used for the wa.me link (vanity "JERRY" = 53779). Replace with the real number.
  whatsappDigits: '25578453779',
  email: 'safari@jerryafrica.example',
  address: 'Njiro Road, Arusha, Tanzania',
  hours: 'Mon – Sat, 7:00 – 19:00 EAT',
}

export const whatsappLink = (text = 'Jambo Jerry Africa! I would like to plan a trip.') =>
  `https://wa.me/${site.whatsappDigits}?text=${encodeURIComponent(text)}`

export const forms = {
  planner: { name: 'safari-planner', endpoint: '/__forms.html' },
  contact: { name: 'contact', endpoint: '/__forms.html' },
}

export const navLinks = [
  { href: '#safaris', label: 'Safari Tours' },
  { href: '#kilimanjaro', label: 'Mount Kilimanjaro' },
  { href: '#day-trips', label: 'Day Trips' },
  { href: '#zanzibar', label: 'Zanzibar Beach' },
  { href: '#fleet', label: 'Our Fleet' },
  { href: '#about', label: 'About Arusha' },
  { href: '#journal', label: 'Blog' },
  { href: '#contact', label: 'Contact' },
] as const
