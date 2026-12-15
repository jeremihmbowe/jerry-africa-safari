// Brand + contact details.
export const site = {
  name: 'Jerry Africa — Safari & Tours, Arusha Tanzania',
  brand: 'Jerry Africa',
  tagline: 'Safari & Tours • Arusha, Tanzania',
  description:
    'Custom Big Five safaris, Kilimanjaro summits and Zanzibar escapes curated by local Arusha experts. Private 4x4 Land Cruisers, certified mountain guides, locally owned.',
  whatsappDisplay: '+255 794 840 931',
  // Digits used for the wa.me link.
  whatsappDigits: '255794840931',
  email: 'info@jerryafrica.com',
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
