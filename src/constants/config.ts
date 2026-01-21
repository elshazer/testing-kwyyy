export interface ContactMenuItem {
  label?: string;
  link?: string;
  isEmail?: string;
}

export const CONFIG = {
  SITE_TITLE: 'Kodify',
  CONTACT: [
    {
      label: '(+505) 5732 1231',
      link: 'https://wa.me/50557786968',
    },
    {
      link: 'hello@kodifydevs.com',
      isEmail: true
    },
  ] as ContactMenuItem[],
  LAYOUT: {
    MAX_WIDTH: 'max-w-[1536px]',
  }
};