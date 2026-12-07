import React, { memo } from "react";

import { Hero } from "@/components/sections/Hero";
import { AboutUs } from "@/components/sections/AboutUs";
import { Partners } from "@/components/sections/Partners";
import { Faq } from "@/components/sections/Faq";

export default memo(async function Home() {
  return (
    <main className="flex flex-col">
      <Hero />
      <AboutUs />
      <Partners className="mt-20" />
      <Faq />
    </main>
  );
});
