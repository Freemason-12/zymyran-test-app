export type Products = {
  title: string;
  id: string;
  sold: number;
  revenue: number;
  returns: number;
  expenses: number;
  remaining: number;
  remaining_cost: number;
}[]

export const products: Products = [
  {
    title: 'Гель для стирки Midou 2л',
    id: '95950803030949',
    sold: 64,
    revenue: 1345456,
    returns: 0,
    expenses: 0,
    remaining: 64,
    remaining_cost: 1345456,
  },
  {
    title: 'Ультрамягкие натуральные бумажные салфетки',
    id: '95950803030949',
    sold: 64,
    revenue: 1345456,
    returns: 0,
    expenses: 0,
    remaining: 64,
    remaining_cost: 1345456,
  },
  {
    title: 'Омолаживающий набор с 24K золотом',
    id: '95950803030949',
    sold: 64,
    revenue: 1345456,
    returns: 0,
    expenses: 0,
    remaining: 64,
    remaining_cost: 1345456,
  },
]
