'use client'
import { FC, memo, useCallback, useState } from "react";
import clsx from "classnames";

import { ButtonTag, ButtonVariants } from "@/types/ui";
import { ROUTES } from "@/constants";

import { Button } from "@/ui/Button";
import { Logo } from "@/ui/Logo";
import { Section } from "@/ui/Section";
import { TextButton } from "@/ui/TextButton";
import { menuItems, topBarItems } from "@/components/Header/constants";
import BurgerIcon from "@/assets/icons/burger.svg";
import CloseIcon from "@/assets/icons/close.svg";

export const Header: FC = memo(function Header() {
  const [menuAnimation, setMenuAnimation] = useState<Record<string, boolean>>({ hidden: true });

  const handleToggleMenu = useCallback(async (state: boolean = false) => {
    if (state) {
      const blockState = { ...menuAnimation };
      blockState.hidden = false;
      blockState.fixed = true;
      blockState['translate-x-full'] = true;
      setMenuAnimation(blockState);

      await new Promise((resolve) => setTimeout(resolve, 100));
      const movingState = { ...blockState };
      movingState['translate-x-full'] = false;
      movingState['translate-x-0'] = true;
      setMenuAnimation(movingState);
    } else {
      const movingState = { ...menuAnimation };
      movingState['translate-x-full'] = true;
      movingState['translate-x-0'] = false;
      setMenuAnimation(movingState);

      await new Promise((resolve) => setTimeout(resolve, 550));
      const blockState = { ...movingState };
      blockState.fixed = false;
      blockState.hidden = true;
      setMenuAnimation(blockState);
    }
  }, [menuAnimation])

  const open = useCallback(() => handleToggleMenu(true), [handleToggleMenu])
  const close = useCallback(() => handleToggleMenu(), [handleToggleMenu])

  const menuClasses = clsx(
    'md:hidden ease-in-out duration-500 transition-transform z-50',
    'inset-y-0 right-0 z-10 w-full bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10 flex flex-col',
    menuAnimation,
  );

  return (
    <header className="bg-white flex flex-col">
      <Section as="div" className="py-4 lg:py-6">
        <div className="flex flex-nowrap items-center">
          <TextButton as="link" href={ROUTES.home.path} color="dark" underlineEffect={false}>
            <Logo
              header="5 вёрст"
              headerClass="text-start"
              subHeader="суббота, утро, парк, 5 км"
              subHeaderClass="hidden md:block"
            />
          </TextButton>

          <div className="ml-auto hidden md:block">
            {topBarItems.map((item) => {
              return (
                <Button
                  key={`top-bar-${item.id}`}
                  href={item.path || item.href}
                  as={item.as as ButtonTag || 'link'}
                  className="mr-4"
                  rel={item.rel}
                  variant={item.variant as ButtonVariants}
                  outlined={item.outlined}
                >
                  {item.name}
                </Button>
              )
            })}
          </div>

          <button
            className="ml-auto stroke-purple-blue active:stroke-ink-blue block md:hidden"
            type="button"
            onClick={open}
          >
            <span className="sr-only">Открыть меню</span>
            <BurgerIcon className="h-12 w-12"/>
          </button>
        </div>
      </Section>

      <Section as="div" className="bg-5v-orange hidden md:block">
        <nav className="w-full flex">
          <ul className="flex justify-center grow">
            {menuItems.map((item, index) => {
              return (
                <li key={`menu-${item.href}-${index}`} className="w-1/4">
                  <Button
                    href={item.path || item.href}
                    as={item.as as ButtonTag || 'link'}
                    className="justify-center w-full"
                    rel={item.rel}
                    variant="menu"
                    underlineEffect
                  >
                    {item.name}
                  </Button>
                </li>
              )
            })}
          </ul>
        </nav>
      </Section>

      <div className={menuClasses}>
        <div className="flex items-center justify-between mb-6">
          <TextButton
            as="link"
            href={ROUTES.home.path}
            color="dark"
            underlineEffect={false}
            onClick={close}
          >
            <Logo size="small"/>
          </TextButton>

          <button
            type="button"
            className="-m-2.5 rounded-md p-2.5 stroke-purple-blue active:stroke-ink-blue"
            onClick={close}
          >
            <span className="sr-only">Закрыть меню</span>
            <CloseIcon className="h-8 w-8"/>
          </button>
        </div>

        <div className="relative grow">
          <div className="absolute inset-0 overflow-y-auto">
            <nav className="divide-y divide-gray-500/10 flex flex-col">
              {[menuItems, topBarItems].map((group, groupIndex) => {
                return (
                  <ul className="pb-2 flex flex-col" key={`group-${groupIndex}`}>
                    {group.map((item, index) => {
                      return (
                        <li key={`group-item${item.id}-${index}`}>
                          <Button
                            href={item.path || item.href}
                            as={item.as as ButtonTag || 'link'}
                            rel={item.rel}
                            variant="transparent"
                            className="pl-1.5 w-full"
                            onClick={close}
                          >
                            {item.name}
                          </Button>
                        </li>
                      )
                    })}
                  </ul>
                )
              })}
            </nav>
          </div>
        </div>
      </div>
    </header>
  )
});
