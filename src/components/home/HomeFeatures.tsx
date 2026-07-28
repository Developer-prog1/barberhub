import { Container } from "@/components/ui/Container";
import {
  FeatureIconWrap,
  IconCalendar,
  IconPercent,
  IconPin,
  IconStar,
} from "@/components/home/HomeIcons";

const FEATURES = [
  {
    title: "Լավագույն որակ",
    description: "Միայն ստուգված սրահներ և փորձառու վարպետներ։",
    Icon: IconStar,
  },
  {
    title: "Հեշտ ամրագրում",
    description: "Ընտրիր ժամը և հաստատիր ամրագրումը մի քանի վայրկյանում։",
    Icon: IconCalendar,
  },
  {
    title: "Քո մոտակայքում",
    description: "Գտիր սրահներ ըստ թաղամասի և հասցեի։",
    Icon: IconPin,
  },
  {
    title: "VIP արտոնություններ",
    description: "Առանձնահատուկ սրահներ և լավագույն առաջարկներ։",
    Icon: IconPercent,
  },
] as const;

export function HomeFeatures() {
  return (
    <section id="features" className="border-y border-line bg-ink-soft py-14 sm:py-16">
      <Container>
        <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {FEATURES.map(({ title, description, Icon }) => (
            <li key={title} className="flex flex-col items-start">
              <FeatureIconWrap>
                <Icon className="h-8 w-8" />
              </FeatureIconWrap>
              <h2 className="text-base font-semibold text-cream">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
