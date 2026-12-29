// Company details shown on the site. Leave a value empty to hide it.
export const site = {
  email: 'info@gbrconceptsllc.com',
  phone: '(469) 908-1100',
  address: ['5900 Balcones Drive, Ste 100', 'Austin, TX 78731, US'], // one entry per line
  legalUpdated: 'December 29, 2026', // change this whenever the privacy policy or terms change
  jobs: [], // { title: 'Data Engineer', details: 'Remote, contract' }
};

export const phoneLink = `tel:+1${site.phone.replace(/\D/g, '')}`;
export const emailLink = `mailto:${site.email}`;
