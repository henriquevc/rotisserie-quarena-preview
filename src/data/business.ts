export interface OpeningScheduleItem {
  dayIndex: number; // 0 = Domingo ... 6 = Sábado
  label: string;
  shortLabel: string;
  open: string | null; // "09:30"
  close: string | null; // "19:00"
  note?: string;
}

export const BUSINESS_INFO = {
  name: 'Rotisserie Quarena',
  legalName: 'Rotisserie Quarena LTDA/ME',
  motto: 'Uma Delícia',
  yearsText: 'Mais de 30 anos na Vila Zelina',
  neighborhood: 'Vila Zelina',
  cityState: 'São Paulo · SP',
  streetAddress: 'Rua Monsenhor Pio Ragazinskas, 29',
  fullAddress: 'Rua Monsenhor Pio Ragazinskas, 29 — Vila Zelina, São Paulo - SP',
  postalCode: '03141-040',
  coordinates: {
    lat: -23.5887,
    lng: -46.5806,
  },
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Rotisserie+Quarena+Rua+Monsenhor+Pio+Ragazinskas+29+Vila+Zelina+Sao+Paulo',
  wazeUrl:
    'https://waze.com/ul?q=Rua%20Monsenhor%20Pio%20Ragazinskas%2029%20Vila%20Zelina%20Sao%20Paulo&navigate=yes',
  phoneDisplay: '(11) 2341-7094',
  phoneHref: 'tel:+551123417094',
  whatsappDisplay: '(11) 96593-0060',
  whatsappNumber: '5511965930060',
  emailPrimary: 'quarena@quarena.com.br',
  emailSecondary: 'quarena@terra.com.br',
  instagramHandle: '@rotisseriequarena',
  instagramUrl: 'https://www.instagram.com/rotisseriequarena',
  deliveryPlatforms: [
    {
      id: 'ifood',
      name: 'iFood',
      url: 'https://www.ifood.com.br/busca?q=Rotisserie%20Quarena',
      note: 'Busque por "Rotisserie Quarena" no app para entrega imediata',
    },
    {
      id: '99food',
      name: '99 Food',
      url: 'https://oia.99app.com/dlp9/8JbHxE?share_media=WHATSAPP',
      note: 'Disponível na região da Vila Zelina e Vila Prudente',
    },
    {
      id: 'keeta',
      name: 'Keeta',
      url: 'https://url-eu.mykeeta.com/MmFnurCz',
      note: 'Pratos prontos, massas e porções pelo aplicativo',
    },
  ],
  holidaySeason: {
    active: true,
    seasonLabel: 'Temporada 2026 / 2027',
    christmasDeadline: '23/12',
    newYearDeadline: '30/12',
  },
  schedule: [
    {
      dayIndex: 1,
      label: 'Segunda-feira',
      shortLabel: 'Seg',
      open: null,
      close: null,
      note: 'Descanso semanal',
    },
    {
      dayIndex: 2,
      label: 'Terça a Sexta-feira',
      shortLabel: 'Ter–Sex',
      open: '09:30',
      close: '19:00',
    },
    {
      dayIndex: 6,
      label: 'Sábado',
      shortLabel: 'Sáb',
      open: '08:00',
      close: '19:00',
      note: 'Dia da tradicional Feijoada Completa',
    },
    {
      dayIndex: 0,
      label: 'Domingo',
      shortLabel: 'Dom',
      open: '08:00',
      close: '15:00',
      note: 'Assados, massas frescas e almoço de família',
    },
  ] satisfies OpeningScheduleItem[],
} as const;
