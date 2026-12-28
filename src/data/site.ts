import type { Locale } from '@/i18n/config';

export const siteConfig = {
  name: 'DetonaDev',
  title: 'DetonaDev Cyber Lab',
  description:
    'Estudos práticos de cibersegurança, Linux, redes, SSH, firewall, logs, SOC e segurança da informação documentados por Bruno Abreu.',
  url: 'https://detonadev.com',
  locale: 'pt-BR',

  author: {
    name: 'Bruno Abreu',
    role: 'Desenvolvedor Full-Stack com foco em Cibersegurança, AppSec e SOC',
    email: 'bcabreu@icloud.com',
    linkedin: 'https://www.linkedin.com/in/bcabreu',
    github: '', // Manter vazio para esconder o link na UI
    resumeUrl: '/curriculo.pdf',
  },

  nav: [
    { label: 'Início', href: '/' },
    { label: 'Lab', href: '/lab' },
    { label: 'Artigos', href: '/artigos' },
    { label: 'Sobre', href: '/sobre' },
    { label: 'Contato', href: '/contato' },
  ],
} as const;

export function getResumeAsset(locale: Locale) {
  if (locale === 'pt') {
    return {
      href: '/curriculo.pdf',
      download: 'Bruno_Abreu_CV_Ciberseguranca_PT.pdf',
    };
  }

  return {
    href: '/curriculo-en.pdf',
    download: 'Bruno_Abreu_CV_Cybersecurity_EN.pdf',
  };
}
