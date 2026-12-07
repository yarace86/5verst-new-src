'use client'
import { FC, memo } from "react";

import { ButtonTag } from "@/types/ui";
import { ROUTES, SOCIAL, URLS } from "@/constants";

import { Button } from "@/ui/Button";
import { Icon } from "@/ui/Icon";
import { Logo } from "@/ui/Logo";
import { Section } from "@/ui/Section";
import { TextBlock } from "@/ui/TextBlock";
import { TextButton } from "@/ui/TextButton";
import { contacts, menuItems } from "@/components/Footer/constants";

export const Footer: FC = memo(function Footer () {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-5v-orange flex flex-col py-4 lg:py-7 mt-auto">
      <Section
        as="div"
        className="flex flex-col md:flex-row flex-nowrap justify-center md:justify-around xl:justify-between mb-6"
      >
        <div className="mb-6 md:mb-0 md:w-1/3 xl:w-3/12 flex flex-col xl:pt-8">
          <nav className="flex mb-6 w-full">
            <ul className="flex flex-wrap w-full">
              {menuItems.map((item, index) => {
                return (
                  <li
                    key={`menu-${item.id}-${index}`}
                    className="w-full mr-3 mb-3 flex justify-center md:justify-start lg:w-1/2 lg:mr-0 2xl:w-1/3"
                  >
                    <TextButton
                      href={item.path || item.href}
                      as={item.as as ButtonTag || 'link' }
                      className="font-bold"
                      rel={item.rel}
                    >
                      {item.name}
                    </TextButton>
                  </li>
                )
              })}
            </ul>
          </nav>

          <Button
            as="a"
            href={URLS.donate.href}
            rel="noopener noreferrer"
            className="self-start mb-6 mx-auto md:mx-0"
          >
            {URLS.donate.name}
          </Button>

          <ul className="flex flex-wrap justify-center md:justify-start">
            {Object.values(SOCIAL).map((item, index) => {
              return (
                <li
                  key={`social-${item.id}-${index}`}
                  className={index !== Object.values(SOCIAL).length - 1 && 'mr-3' || ''}
                >
                  <TextButton
                    href={item.href}
                    as="a"
                    className="font-bold"
                    rel="noopener noreferrer"
                    size="small"
                    target="_blank"
                    underlineEffect={false}
                  >
                    <span className="sr-only">{item.label}</span>
                    <Icon src={item.icon as string} />
                  </TextButton>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="flex flex-col xl:w-9/12 xl:flex-row flex-nowrap xl:justify-between">
          <div className="flex flex-col text-sm items-center xl:w-2/3">
            <TextButton
              as="link"
              href={ROUTES.home.path}
              className="mb-6"
              underlineEffect={false}
            >
              <Logo
                header="5 вёрст"
                headerClass="text-start"
                subHeader="суббота, утро, парк, 5 км"
                subHeaderClass="hidden md:block"
              />
            </TextButton>

            <address className="not-italic flex flex-col md:items-center lg:items-start">
              <p>АНО &#34;Паpкpан&#34;. ОГРН 1137799012438,</p>
              <p>ИНН/КПП 7729451893/774301001,</p>
              <p>дата регистрации 20.06.2013</p>
              <p>Москва, 3й-Балтийский пер. д.6к2, кв. 42</p>
            </address>
          </div>

          <address className="not-italic text-sm xl:w-1/3 pt-8">
            <ul>
              {contacts.map((contact, index) => {
                return (
                  <li
                    key={`${contact.href}-${index}`}
                    className="flex flex-col mb-5 items-center text-center lg:text-start lg:items-start"
                  >
                    <TextButton
                      as="a"
                      href={contact.href}
                      className="font-bold self-center mb-2 lg:self-start"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="sr-only">{contact.label}</span>
                      {contact.name}
                    </TextButton>
                    <TextBlock>{contact.description}</TextBlock>
                  </li>
                )
              })}
            </ul>
          </address>
        </div>
      </Section>

      <Section as="p" className="flex flex-col items-center text-sm text-center">
        <span>
          {`© АНО «Паpкpан», ${currentYear}.`}
        </span>
        <span>
          Все материалы сайта
          <TextButton as="link" href={ROUTES.home.path}>
            &nbsp;5verst.ru&nbsp;
          </TextButton>
          защищены авторским правом.
        </span>
      </Section>
    </footer>
  )
});
