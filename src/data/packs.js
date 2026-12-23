// Contenu exact des deux packs, repris des visuels Instagram de @magigoutalgerie.

export const ROWS = [
  { key: 'sachets30', item: 'علبة أكياس', unit: '30 كيسًا في العلبة' },
  { key: 'sachets15', item: 'علبة أكياس', unit: '15 كيسًا في العلبة' },
  { key: 'tubs', item: 'علبة مكعبات', unit: '22 مكعبًا في العلبة' },
  { key: 'tablets', item: 'لوح مكعبات', unit: null },
  { key: 'harira', item: 'كيس حريرة', unit: null },
]

export const PACKS = [
  {
    id: 'pack-1',
    name: 'التشكيلة الأولى',
    price: 1000,
    image: { src: 'packs/pack-1-v2.webp', width: 642, height: 617 },
    alt: 'التشكيلة الأولى: ثلاث علب كبيرة من أكياس ماجيقو بنكهة الدجاج والخروف والبقر، وعلبتان صغيرتان بنكهة الجبن والحريرة',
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
    alt: 'التشكيلة الثانية: خمس علب من أكياس ماجيقو، وعلبتا مكعبات، وستة ألواح مكعبات بنكهات مختلفة، وكيس حريرة',
    contents: {
      sachets30: { count: 2, flavours: ['دجاج', 'خروف'] },
      sachets15: { count: 3, flavours: ['جبن', 'خضروات', 'دجاج وخضر'] },
      tubs: { count: 2, flavours: ['بقر', 'دجاج'] },
      tablets: { count: 6, flavours: ['حريرة', 'ثوم وبقدونس', 'طماطم', 'زعفران', 'سمن', 'دجاج'] },
      harira: { count: 1, flavours: ['حريرة'] },
    },
  },
]

export const formatPrice = (n) => `${n} دج`
