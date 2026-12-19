import type { Metadata } from "next";
import { MachinaLanding } from "@/components/machina/MachinaLanding";

export const metadata: Metadata = {
  title: "MachinaFusion — Intelligence that feels",
  description:
    "Bridging the gap between humanity and robotics for a safer, more connected future.",
};

export default function Home() {
  return <MachinaLanding />;
}
