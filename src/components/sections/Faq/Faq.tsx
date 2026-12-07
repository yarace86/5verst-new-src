'use client'
import React, { useEffect, useState } from "react";

import { chunkArray } from "@/utils";
import { useResize } from "@/hooks/useResize";
import { Section } from "@/ui/Section";
import { TextBlock } from "@/ui/TextBlock";

import { faqItems, FaqItem } from "@/components/sections/Faq/faqItems";
import { FaqAccordion } from '@/components/sections/Faq/FaqAccordion';

import styles from "@/components/sections/Faq/style.module.css";

export const Faq = () => {
  const { isScreenLg, isScreenXxl } = useResize()
  const [columns, setColumns] = useState<FaqItem[][]>([])

  useEffect(() => {
    const size = isScreenXxl ? 3 : isScreenLg ? 2 : 1;
    setColumns(chunkArray(faqItems, size));
  }, [isScreenLg, isScreenXxl]);

  return (
    <Section className="py-20">
      <TextBlock as="h2" size="3xl" weight="bold" className="mb-6" color="secondary">
        Часто задаваемые вопросы
      </TextBlock>

      <div className={styles.faq}>
        {columns.map((column, index) => (
          <ul key={`column-${index}`} className="flex flex-col">
            {column.map((row, key) => (
              <FaqAccordion key={`${row.title}-${key}`} item={row} />
            ))}
          </ul>
        ))}
      </div>
    </Section>
  );
};
