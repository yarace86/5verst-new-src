import { FC } from "react";
import Image from "next/image";

import { TextBlock } from "@/ui/TextBlock";
import { Button } from "@/ui/Button";

import styles from "@/components/sections/AboutUs/style.module.css";

type Props = {
  title: string,
  description: string,
  buttonLabel: string,
  imageSrc: string,
  link: string,
};

export const AboutUsInfoCard: FC<Props> = ({
  title,
  description,
  buttonLabel,
  imageSrc,
  link,
}) => {
    return (
    <article className={styles.card}>
      <Image
        src={`/images/components/AboutUs/${imageSrc}.jpg`}
        alt={title}
        width={100}
        height={304}
        className={styles.cardImage}
      />
      <div className={styles.cardTextBlock}>
        <div>
          <TextBlock
            as="h3"
            weight="bold"
            color="primary"
            className={styles.cardTitle}
          >
            {title}
          </TextBlock>
          <p
            dangerouslySetInnerHTML={{ __html: description }}
            className={styles.cardText}
          />
        </div>
          <Button
            as="a"
            href={link}
            variant="secondary"
            outlined
            className="w-max"
          >
            {buttonLabel}
          </Button>
        </div>
    </article>
  );
};
