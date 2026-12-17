"use client";

import * as React from "react";

import Grainient from "@/components/Grainient";
import { useTheme } from "@/components/providers/theme-provider";

const DARK = ["#0c0a08", "#1d130c", "#4a2410", "#a1531f", "#2f7d49"];
const LIGHT = ["#f3ebdd", "#f4d3ac", "#eaa97a", "#c5dcae"];

/** Warm grainy gradient behind the page (React Bits Grainient), still when motion is reduced. */
export function AmbientBackground() {
  const { theme, mounted } = useTheme();
  const [still, setStill] = React.useState(false);

  React.useEffect(() => {
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  if (!mounted) return null;
  const light = theme !== "dark";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10"
      style={{ opacity: light ? 1 : 0.55 }}
    >
      <Grainient
        key={light ? "light" : "dark"}
        colors={light ? LIGHT : DARK}
        lightMode={light}
        speed={still ? 0 : 0.35}
        grainAnimated={!still}
        saturation={light ? 1.4 : 1}
        interactive={false}
        dpr={1}
      />
    </div>
  );
}
