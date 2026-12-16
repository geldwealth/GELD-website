import type { Metadata } from "next";
import React from "react";
import styles from "../shared/subpageShell.module.css";
import Background from "../components/Background/Background";
import InTheRoom from "../components/HomeSections/InTheRoom";

export const metadata: Metadata = {
  title: "Events",
  description: "GELD at industry events and with India's top fund managers: the Wealth Creation Study, investor meets and more.",
  alternates: { canonical: "/events" },
  openGraph: { title: "Events | GELD Wealth", description: "GELD at industry events and with India's top fund managers.", url: "/events" },
};

export default function EventsPage() {
  return (
    <div className={styles.container}>
      <Background />
      <InTheRoom showAllLink={false} />
    </div>
  );
}
