export const navigation = {
  primary: [
    { id: 'home', label: 'Home', to: '/', enabled: true },
    { id: 'about', label: 'About Us', to: '/about', enabled: true, detailPageEnabled: true },
    { id: 'services', label: 'Services', to: '/services', megaMenu: 'services', enabled: true, detailPageEnabled: true },
    { id: 'industries', label: 'Industries', to: '/industries', megaMenu: 'industries', enabled: true, detailPageEnabled: true },
    { id: 'how-we-work', label: 'How We Work', to: '/#how-we-work', enabled: true },
    { id: 'our-work', label: 'Our Work', to: '/our-work', enabled: false },
    { id: 'insights', label: 'Insights', to: '/insights', enabled: false },
    { id: 'careers', label: 'Careers', to: '/careers', enabled: true },
  ],
  serviceCategories: [
    { id: 'ai-and-data', title: 'AI & Data', order: 1 },
    { id: 'software-engineering', title: 'Software Engineering', order: 2 },
    { id: 'cloud-and-quality', title: 'Cloud & Quality', order: 3 },
  ],
  cta: {
    id: 'contact',
    label: 'Contact Us',
    to: '/contact',
    enabled: true,
  },
  footerOnly: [
    { id: 'why-tryvance', label: 'Why TryVance', to: '/#why-tryvance', enabled: true },
    { id: 'leadership', label: 'Leadership', to: '/#leadership', enabled: true },
  ],
  legal: [
    { id: 'privacy-policy', label: 'Privacy Policy', to: '/privacy-policy', enabled: false },
    { id: 'terms', label: 'Terms and Conditions', to: '/terms', enabled: false },
  ],
}
