// Contenu exact des deux packs, repris des visuels Instagram de @magigoutalgerie.

export const ROWS = [
  { key: 'sachets30', item: 'علب أكياس', unit: '30 كيس في العلبة' },
  { key: 'sachets15', item: 'علب أكياس', unit: '15 كيس في العلبة' },
  { key: 'tubs', item: 'علب مكعبات', unit: '22 مكعب في العلبة' },
  { key: 'tablets', item: 'طابلات مكعبات', unit: null },
  { key: 'harira', item: 'كيس حريرة', unit: null },
]

export const PACKS = [
  {
    id: 'pack-1',
    name: 'التشكيلة الأولى',
    price: 1000,
    image: { src: 'packs/pack-1.webp', width: 800, height: 723 },
    alt: 'التشكيلة الأولى: ثلاث علب أكياس ماجيقو كبار بذوق الدجاج والخروف والبقر، وعلبتين صغار بذوق الجبن والحريرة',
    contents: {
      sachets30: { count: 3, flavours: ['دجاج', 'خروف', 'بقر'] },
      sachets15: { count: 2, flavours: ['جبن', 'حريرة'] },
    },
  },
  {
    id: 'pack-2',
    name: 'التشكيلة الثانية',
    price: 1500,
    image: { src: 'packs/pack-2.webp', width: 763, height: 719 },
    alt: 'التشكيلة الثانية: علب أكياس ماجيقو، علبتين مكعبات، ست طابلات مكعبات بأذواق مختلفة، وكيس حريرة',
    contents: {
      sachets30: { count: 2, flavours: ['دجاج', 'خروف'] },
      sachets15: { count: 3, flavours: ['جبن', 'خضروات', 'دجاج وخضر'] },
      tubs: { count: 2, flavours: ['بقر', 'دجاج'] },
      tablets: { count: 6, flavours: ['حريرة', 'ثوم ومعدنوس', 'طماطم', 'زعفران', 'سمن', 'دجاج'] },
      harira: { count: 1, flavours: ['حريرة'] },
    },
  },
]

export const formatPrice = (n) => `${n} دج`
