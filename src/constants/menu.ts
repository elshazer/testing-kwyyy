export const Menu = [
  {
    label: 'Inicio',
    route: '/'
  },
  {
    label: 'Nosotros',
    route: '/about-us'
  },
  {
    label: 'Servicios',
    route: '/services'
  },
  {
    label: 'Proyectos',
    route: '/projects'
  },
  {
    label: 'Blog',
    route: '/blog'
  }
];

export const MenuLanguage = [
  {
    label: 'English',
    value: 'EN'
  },
  {
    label: 'Español (LATAM)',
    value: 'ES'
  },
];

interface SocialMenuItem {
  label: string;
  icon: string;
  link: string;
}

export const SocialMenu: SocialMenuItem[] = [
  {
    label: 'Facebook',
    icon: 'facebook-fill',
    link: 'https://www.facebook.com/KodifyDevs'
  },
  {
    label: 'LinkedIn',
    icon: 'linkedin-fill',
    link: 'https://www.linkedin.com/company/kodify-devs'
  },
  {
    label: 'Instagram',
    icon: 'instagram-fill',
    link: 'https://www.instagram.com/k0dify/'
  }
];