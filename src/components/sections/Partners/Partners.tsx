import { FC } from "react";
import clsx from "classnames";

import { Section } from "@/ui/Section";
import { partnersList } from "@/components/sections/Partners/constants";
import { PartnerInfo } from "@/components/sections/Partners/PartnerInfo";

import styles from "@/components/sections/Partners/style.module.css";

type Props = {
  className: string,
};

export const Partners: FC<Props> = ({className}) => {
  return (
    <Section className={clsx(styles.section, className)}>
      <ul className={styles.sectionList}>
        {partnersList.map((partner) => (
          <li key={partner.imageSrc}>
            <PartnerInfo
              name={partner.name}
              link={partner.link}
              imageSrc={partner.imageSrc}
            />
          </li>
        ))}
      </ul>
    </Section>
  );
};
