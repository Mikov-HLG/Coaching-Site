import type { Metadata } from "next";
import Quiz from "@/components/Quiz";

export const metadata: Metadata = {
  title: "Колелото на живота · тест",
};

export default function Page() {
  return <Quiz />;
}
