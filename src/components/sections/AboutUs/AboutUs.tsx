import { Section } from "@/ui/Section";
import { TextBlock } from "@/ui/TextBlock";

import { aboutUsInfo } from "@/components/sections/AboutUs/constants";
import { AboutUsInfoCard } from "@/components/sections/AboutUs/AboutUsInfoCard";

import styles from "@/components/sections/AboutUs/style.module.css";

export const AboutUs = () => {
  return (
    <Section>
      <TextBlock
        as="h2"
        size="3xl"
        weight="bold"
        color="secondary"
      >
        О нас
      </TextBlock>
      <div className={styles.list}>
        {aboutUsInfo.map((data) => (
          <AboutUsInfoCard
            key={data.imageSrc}
            title={data.title}
            description={data.description}
            buttonLabel={data.buttonLabel}
            imageSrc={data.imageSrc}
            link={data.link}
          />
        ))}
      </div>
    </Section>
  );
};
