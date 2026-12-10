import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { usePreloadImages } from "@/components/kit/kitMotion";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const EXPO_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

type TeamMember = {
  name: string;
  role: string;
  imageSrc: string;
  imageAlt?: string;
};

type TeamSaturateCardsProps = {
  title: string;
  items: TeamMember[];
  ariaLabel?: string;
  className?: string;
};

const useCanHover = () => {
  const [canHover, setCanHover] = useState(true);
  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setCanHover(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return canHover;
};

type PortraitProps = { item: TeamMember; index: number; columns: number; canHover: boolean };

const Portrait = ({ item, index, columns, canHover }: PortraitProps) => {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLLIElement>(null);
  const centred = useInView(ref, { margin: "-40% 0px -40% 0px" });
  const lit = !canHover && centred;

  return (
    <motion.li
      ref={ref}
      initial={reduce ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, ease: EXPO_OUT, delay: (index % columns) * 0.08 }}
      className="group flex min-w-0 flex-col gap-[clamp(0.75rem,1.4vw,1.25rem)]"
    >
      <div className="relative aspect-square w-full overflow-hidden rounded-[var(--radius-image)]">
        <Media
          src={item.imageSrc}
          alt={item.imageAlt ?? item.name}
          loading="lazy"
          decoding="async"
          className={cn(
            "absolute inset-0 size-full object-cover transition-[filter] duration-[400ms] ease-[cubic-bezier(0.33,1,0.68,1)]",
            lit ? "brightness-100 saturate-100" : "brightness-[0.92] saturate-0",
            canHover && "group-hover:brightness-100 group-hover:saturate-100",
          )}
        />
      </div>
      <div className="flex flex-col gap-1">
        <h3 className="text-[length:var(--text-h3)] leading-none [overflow-wrap:anywhere]">{item.name}</h3>
        <p className="text-[length:var(--text-small)] leading-[1.4] text-muted-foreground">{item.role}</p>
      </div>
    </motion.li>
  );
};

const TeamSaturateCards = ({ title, items, ariaLabel, className }: TeamSaturateCardsProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  usePreloadImages(sectionRef);
  const canHover = useCanHover();
  const four = items.length === 4 || items.length >= 7;

  return (
    <section ref={sectionRef} aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <MaskedLineReveal
          tag="h2"
          text={title}
          duration={0.6}
          stagger={0.04}
          ease={EXPO_OUT}
          className="pb-[clamp(1.5rem,3vw,3rem)] text-[length:var(--text-h1)] leading-[1.1] [overflow-wrap:anywhere]"
        />
        <ul className={cn("grid grid-cols-2 gap-x-[var(--gap)] gap-y-[clamp(2rem,4vw,3.5rem)] lg:grid-cols-3", four && (items.length % 4 === 0 ? "lg:grid-cols-4" : "xl:grid-cols-4"))}>
          {items.map((item, index) => (
            <Portrait key={index} item={item} index={index} columns={four ? 4 : 3} canHover={canHover} />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default TeamSaturateCards;
