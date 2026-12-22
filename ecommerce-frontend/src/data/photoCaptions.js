const captions = {
  'choquequirao.webp': 'Sitio arqueológico de Choquequirao',
  'choquequirao-plaza.webp': 'Vista distante de Choquequirao',
  'canon-apurimac.webp': 'Cañón del Apurímac visto desde Choquequirao',
  'rafting-apurimac.webp': 'Rafting en el río Apurímac',
  'sondor.webp': 'Complejo arqueológico de Sóndor, Andahuaylas',
  'andahuaylas.webp': 'Vista panorámica de Andahuaylas',
  'pacucha.webp': 'Laguna de Pacucha y monumento de la sirena',
  'pacucha-laguna.webp': 'Orilla de la laguna de Pacucha',
  'saywite.webp': 'Monolito de Saywite',
  'saywite-zona.webp': 'Zona arqueológica de Saywite',
  'abancay.webp': 'Vista panorámica de Abancay',
};

export function photoCaption(url) {
  if (!url?.startsWith('/images/apurimac/')) return '';
  return captions[url.split('/').pop()] || '';
}
