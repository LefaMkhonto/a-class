"use client";
import * as React from "react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

interface CardRecord {
  id: number;
  content: string;
}

const cardContent = [
  { id: 1, content: " Become " },
  { id: 2, content: " Acquire " },
  { id: 3, content: " Become " },
  { id: 4, content: " Acquire " },
];

function createCard(record: CardRecord) {
  return (
    <CarouselItem key={record.id} className="flex items-center justify-center">
      <h1 className="text-2xl font-extrabold text-green-900 mt-1 mx-2 font-serif">
        {record.content}
      </h1>
    </CarouselItem>
  );
}

export function CustomCarousalHeading() {
  return (
    <Carousel
      className="items-center justify-center text-center h-[50px] flex flex-col mt-2 "
      opts={{ loop: true }}
      plugins={[
        Autoplay({
          delay: 2000,
        }),
      ]}
      orientation="vertical"
    >
      <CarouselContent className="h-full">
        {cardContent.map((record) => createCard(record))}
      </CarouselContent>
    </Carousel>
  );
}
