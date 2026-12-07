import { ButtonTag, ButtonVariants } from "@/types/ui";

export interface MenuItem {
  id: string,
  name: string,
  as?: ButtonTag,
  className?: string,
  href?: string,
  icon?: string,
  outlined?: boolean,
  path?: string,
  rel?: string,
  variant?: ButtonVariants,
}
