import { MenuItem } from "@/types/ui";
import { MAILS, ROUTES, URLS } from "@/constants";

export const contacts = [
  {
    ...MAILS.main,
    description: 'общая почта для связи по всем вопросам',
  },
  {
    ...MAILS.support,
    description: 'поддержка участников',
  },
]

export const menuItems: MenuItem[] = [
  { ...ROUTES.home },
  {
    ...URLS.shop,
    as: 'a',
    rel: 'noopener noreferrer',
  },
  { ...ROUTES.results },
  { ...ROUTES.about },
  { ...ROUTES.events },
  { ...ROUTES.partners },
]
