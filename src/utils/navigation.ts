// An array of links for navigation bar
const navBarLinks = [
  { name: 'Beranda', url: '/' },
  { name: 'Layanan', url: '/#layanan' },
  { name: 'Portofolio', url: '/#portofolio' },
  { name: 'Paket & Harga', url: '/#paket' },
  { name: 'FAQ', url: '/#faq' },
];
// An array of links for footer
const footerLinks = [
  {
    section: 'Layanan',
    links: [
      { name: 'Dokumentasi & Pengarahan', url: '/#layanan' },
      { name: 'Same Day Edit', url: '/#layanan' },
      { name: 'Paket & Harga', url: '/#paket' },
    ],
  },
  {
    section: 'Debi WCC',
    links: [
      { name: 'Portofolio', url: '/#portofolio' },
      { name: 'Testimoni', url: '/#testimoni' },
      { name: 'FAQ', url: '/#faq' },
      { name: 'Booking via WhatsApp', url: 'https://wa.me/6287823444090' },
    ],
  },
];
// An object of links for social icons
const socialLinks = {
  facebook: 'https://www.facebook.com/',
  x: 'https://twitter.com/',
  github: 'https://instagram.com/kisarawedding',
  google: 'https://www.tiktok.com/@kisarawedding',
  slack: 'https://wa.me/6287823444090',
};

export default {
  navBarLinks,
  footerLinks,
  socialLinks,
};
