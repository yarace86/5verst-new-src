import { MenuItem } from '@/types/ui';
import { ROUTES, URLS } from "@/constants";

export const menuItems: MenuItem[] = [
  {
    ...URLS.shop,
    as: 'a',
    rel: 'noopener noreferrer',
    variant: 'menu',
  },
  { ...ROUTES.events },
  { ...ROUTES.results },
  { ...ROUTES.partners },
]

export const topBarItems: MenuItem[] = [
  {
    ...URLS.account,
    as: 'a',
    rel: 'noopener noreferrer',
  },
  {
    ...ROUTES.register,
    outlined: true,
    variant: 'secondary',
  }
]
