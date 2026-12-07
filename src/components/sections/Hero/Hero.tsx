import React from "react";

import { getStatistic } from "@/components/sections/Hero/getStatistic";
import { Section } from "@/ui/Section";
import { TextBlock } from "@/ui/TextBlock";

import styles from "@/components/sections/Hero//style.module.css";

export async function Hero() {
  const statistic = await getStatistic();

  const Statistic = () => {
    if (!statistic.length) {
      return null;
    }

    return (
      <Section as="div" className="mb-6 lg:mb-0 bg-5v-orange lg:bg-white">
        <ul className={styles.heroStatistic}>
          {statistic.map((item) => {
            return (
              <li key={item.key} className={styles.statisticItem}>
                <TextBlock as="span" className="mb-1 2xl:text-2xl" weight="bold" color="light" size="lg">
                  {item.value}
                </TextBlock>
                <TextBlock as="span" className="mt-0 mb-auto">
                  {item.title}
                </TextBlock>
              </li>
            )})
          }
        </ul>
      </Section>
    );
  }

  return (
    <>
      <Section className={styles.hero}>
        <TextBlock
          as="h1"
          className={styles.heroTitle}
          color="light"
          lineHeight="tight"
          size="4xl"
          weight="medium"
        >
          <span>5 вёрст — больше, </span>
          <span>чем просто 5км в парке</span>
        </TextBlock>

        <TextBlock
          className="sm:text-xl md:text-2xl lg:flex lg:flex-col"
          color="light"
          size="lg"
          weight="bold"
        >
          <span>Открой для себя новые горизонты: присоединяйся </span>
          <span>к нам на беговых тренировках каждую субботу!</span>
        </TextBlock>
      </Section>

      <Statistic />
    </>
  );
}
