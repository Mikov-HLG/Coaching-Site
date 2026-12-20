import type { Metadata } from "next";
import Assessment from "@/components/Assessment";

export const metadata: Metadata = {
  title: "Кой съм аз? · тест",
  robots: { index: false }, // тестова версия, не се показва в търсачките
};

export default function Page() {
  return <Assessment />;
}
