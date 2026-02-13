export type Categories = {
  title: string;
  description: string;
  sold: number;
  revenue: number;
  returns: number;
  expenses: number;
}[]

export const categories: Categories = [
  {
    title: 'Бытовая техника',
    description: 'Холодильники, пылесосы, утюги и др.',
    sold: 64,
    revenue: 1345456,
    returns: 0,
    expenses: 0,
  },
  {
    title: 'Малая техника для кухни',
    description: 'Мультиварки, блендеры, миксеры и др.',
    sold: 64,
    revenue: 1345456,
    returns: 0,
    expenses: 0,
  },
]
