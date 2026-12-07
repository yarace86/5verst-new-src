import React, { FC, MouseEvent, useCallback } from 'react';
import clsx from "classnames";

import { Accordion } from "@/ui/Accordion";
import { TextBlock } from "@/ui/TextBlock";
import { TextButton } from "@/ui/TextButton";
import { Icon } from "@/ui/Icon";

import { FaqItem } from "@/components/sections/Faq/faqItems";

interface FaqItemProps {
  item: FaqItem;
}

export const FaqAccordion: FC<FaqItemProps> = ({ item }) => {
  const AccordionHeader = (
    toggle: (event: MouseEvent<HTMLButtonElement & HTMLAnchorElement>) => void,
    active?: boolean,
    title?: string
  ) => {
    const iconClasses = clsx(
      'shrink-0 mr-2 transition-all text-5v-aquamarine',
      [active && 'text-5v-medium-grey'],
    )

    return (
      <div className="flex flex-row flex-nowrap items-center mb-2">
        <Icon
          src="question"
          size="small"
          className={iconClasses}
          color={null}
        />

        <TextButton onClick={toggle} underlineEffect={false}>
          <TextBlock as="span" weight="bold" size="lg" align="left">
            {title}
          </TextBlock>
        </TextButton>
      </div>
    );
  }

  const AccordionPanel = (text: string, title?: string) => (
    <article className="pl-7">
      {title && (<h3 className="font-bold mb-1">{title}</h3>)}
      <p>{text}</p>
    </article>
  );

  const header: any = useCallback(
    (
      toggle: (event: MouseEvent<HTMLButtonElement & HTMLAnchorElement>) => void,
      active?: boolean
    ) => AccordionHeader(toggle, active, item.title),
    [item]
  )
  const panel = useCallback(() => AccordionPanel(item.content.text, item.content.title), [item])

  return (
    <li className="mb-4">
      <Accordion renderHeader={header} renderPanel={panel} />
    </li>
  );
};
