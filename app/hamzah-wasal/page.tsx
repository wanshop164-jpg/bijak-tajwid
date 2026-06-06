import type { Metadata } from "next";
import { HamzahWasalPageClient } from "@/components/HamzahWasalPageClient";
export const metadata: Metadata = { title: "Hamzah Wasal · Bijak Tajwid", description: "Cara bacaan Hamzah Wasal pada kata nama dan kata perbuatan." };
export default function Page() { return <HamzahWasalPageClient />; }
