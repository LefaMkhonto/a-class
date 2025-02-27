"use client";

import * as React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import AutoScroll from "embla-carousel-auto-scroll";
import { SubjectCard } from "../cards/SubjectCard";

const icons = [
  {
    id: 1,
    src: "/Accounting.svg",
    alt: "Accounting vector",
    title: "Accounting",
  },
  {
    id: 2,
    src: "/Geography.svg",
    alt: "Geographgy vector",
    title: "Geograghy",
  },
  { id: 3, src: "/History.svg", alt: "History vector", title: "History" },
  { id: 4, src: "/Language.svg", alt: "Language vector", title: "Languages" },
  {
    id: 5,
    src: "/Mathematics.svg",
    alt: "Mathematics vector",
    title: "Math",
  },
  {
    id: 6,
    src: "/PhysicalScience.svg",
    alt: "Physical Science vector",
    title: "Science",
  },
  {
    id: 7,
    src: "/BusinessAndEconomics.svg",
    alt: "Business vector",
    title: "Business",
  },
];

interface CardRecord {
  id: number;
  src: string;
  alt: string;
  title: string;
}

function createCard(record: CardRecord) {
  return (
    <CarouselItem key={record.id} className="basis-1/2 pl-4 lg:basis-1/3">
      <SubjectCard title={record.title} alt={record.alt} url={record.src} />
    </CarouselItem>
  );
}

export default function ScrollingIcons() {
  const plugin = React.useRef(
    AutoScroll({ startDelay: 2000, stopOnInteraction: true, speed: 0.5 })
  );

  return (
    <div className="m-4 flex flex-col items-center justify-center space-y-4">
      <Carousel
        className="lg:max-w-[800px] md:max-w-[600px] sm:max-w-[500px] ms:max-w-[400px] max-w-[300px] h-auto sm:h-auto relative items-center"
        opts={{ loop: true }}
        plugins={[plugin.current]}
      >
        <CarouselContent className="-ml-4">
          {icons.map((record) => createCard(record))}
        </CarouselContent>
        <CarouselPrevious className="hidden " />
        <CarouselNext className="hidden " />
      </Carousel>
    </div>
  );
}
