import Image from "next/image";
import { IconCrown } from "@/components/home/HomeIcons";

interface HeroCollageProps {
  readonly main: string;
  readonly top: string;
  readonly bottom: string;
}

export function HeroCollage({ main, top, bottom }: HeroCollageProps) {
  return (
    <div className="relative mx-auto grid w-full max-w-lg grid-cols-[1.15fr_0.85fr] gap-3 sm:max-w-none sm:gap-4">
      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
        <Image
          src={main}
          alt="Վարսավիրանոց"
          fill
          priority
          sizes="(max-width: 1024px) 60vw, 30vw"
          className="object-cover"
        />
        <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2 rounded-xl bg-panel/95 px-3 py-2.5 shadow-sm">
          <IconCrown className="h-5 w-5 shrink-0 text-gold" />
          <p className="text-xs font-medium leading-snug text-cream sm:text-sm">
            VIP՝ առանձնահատուկ սրահներ
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-3 sm:gap-4">
        <div className="relative min-h-[8rem] flex-1 overflow-hidden rounded-2xl">
          <Image
            src={top}
            alt=""
            fill
            sizes="(max-width: 1024px) 35vw, 18vw"
            className="object-cover"
          />
        </div>
        <div className="relative min-h-[8rem] flex-1 overflow-hidden rounded-2xl">
          <Image
            src={bottom}
            alt=""
            fill
            sizes="(max-width: 1024px) 35vw, 18vw"
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}
