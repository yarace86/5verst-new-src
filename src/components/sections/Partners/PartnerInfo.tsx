import { FC } from "react";
import Image from "next/image";
import Link from "next/link";

import styles from "@/components/sections/Partners/style.module.css";

type Props = {
  name: string,
  link: string,
  imageSrc: string,
};

export const PartnerInfo: FC<Props> = ({name, link, imageSrc}) => {
  return (
    <Link
      href={link}
      target="_blank"
      rel="noopener"
      className={styles.sectionLink}
    >
      <Image
        src={`/images/components/Partners/${imageSrc}.webp`}
        alt={name}
        width={260}
        height={90}
      />
    </Link>
  );
};
