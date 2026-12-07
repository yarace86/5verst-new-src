import { FC, MouseEvent, ReactNode, useEffect, useRef, useState } from "react";
import clsx from "classnames";

import { useDidMount } from "@/hooks/useDidMount";

import styles from "@/ui/Accordion/style.module.css";

interface AccordionProps {
  renderHeader: (
    handleToggle: (event: MouseEvent<HTMLButtonElement & HTMLAnchorElement>) => void,
    active?: boolean
  ) => ReactNode;
  renderPanel: (active?: boolean) => ReactNode;
  bodyClass?: string;
  headerClass?: string;
  isActive?: boolean;
}

const getInitialState = (value: boolean): Record<string, boolean> => {
  switch (value) {
    case true:
      return { [styles.isOpen]: true };
    default:
      return { hidden: true, [styles.isClose]: true };
  }
}

const TIME_OUT = 520

export const Accordion: FC<AccordionProps> = (
  { bodyClass = '',  headerClass = '', renderPanel, renderHeader, isActive = false }
) => {
  const [active, setActive] = useState<boolean>(isActive);
  const [animation, setAnimation] = useState<Record<string, boolean>>(getInitialState(isActive));
  const timeout = useRef<NodeJS.Timeout | null>(null);
  const didMount = useDidMount()

  const animate = async (state: boolean = false) => {
    timeout.current && clearTimeout(timeout.current);
    const blockState: Record<string, boolean> = {};
    if (state) {
      blockState[styles.openAnimation] = true;
      blockState[styles.isOpen] = true;
      setAnimation(blockState);
    } else {
      blockState[styles.closeAnimation] = true;
      blockState[styles.isClose] = true;
      setAnimation(blockState);
      await new Promise((resolve) => timeout.current = setTimeout(resolve, TIME_OUT));
      blockState[styles.hidden] = true;
      setAnimation(blockState);
    }
  };

  const handleToggle = (event?: MouseEvent<HTMLButtonElement>) => {
    event?.preventDefault();
    setActive(!active);
  };

  useEffect(() => {
    if (isActive !== active) {
      setActive(isActive);
    }
  }, [isActive])

  useEffect(() => {
    if (didMount) {
      animate(active);
    }
  }, [active])

  const panelClasses = clsx(bodyClass, animation, 'overflow-hidden');

  return (
    <div className="flex flex-col w-full">
      <div className={headerClass}>
        {renderHeader(handleToggle, active)}
      </div>

      <div className={panelClasses}>
        {renderPanel(active)}
      </div>
    </div>
  );
};
