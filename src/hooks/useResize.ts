import { useState, useEffect } from "react";

import { BREAKPOINTS } from "@/constants";

export const useResize = () => {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    setWidth(window.innerWidth);

    const handleResize = (event: any) => {
      setWidth(event.target?.innerWidth);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return {
    width,
    isScreenSm: width >= BREAKPOINTS.sm,
    isScreenMd: width >= BREAKPOINTS.md,
    isScreenLg: width >= BREAKPOINTS.lg,
    isScreenXl: width >= BREAKPOINTS.xl,
    isScreenXxl: width >= BREAKPOINTS.xxl,
  };
};
