import Link from "next/link";
import Wheel from "@/components/Wheel";

export default function Home() {
  return (
    <section className="hero">
      <div className="wrap">
        <h1>
          Колко балансиран е <span>животът ти</span>?
        </h1>
        <p>
          16 кратки въпроса в осем области на живота. Отговаряй честно, с първото, което ти дойде наум. Накрая ще
          видиш своето колело и къде е най-голямото ти поле за растеж.
        </p>
        <div className="facts">
          <span>
            <strong>16</strong> въпроса
          </span>
          <span>
            <strong>3–4</strong> минути
          </span>
          <span>
            Резултат <strong>веднага</strong>
          </span>
        </div>
        <Wheel className="hero-wheel" values={[0.9, 0.6, 0.75, 0.95, 0.5, 0.8, 0.7, 0.45]} size={300} />
        <Link href="/testove/koleloto" className="cta">
          Започни теста
        </Link>
      </div>
    </section>
  );
}
