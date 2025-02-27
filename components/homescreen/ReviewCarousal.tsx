"use client";

import * as React from "react";
import { useState, useCallback } from "react";

import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import Autoplay from "embla-carousel-autoplay";
import ReviewCard from "../cards/ReviewCard";

const customerReviews = [
  {
    id: 1,
    name: "Khanyi",
    review:
      "A-Class helped me immensely during my matric year... The tutors are always ready to support you and guide in areas where you need attention",
  },
  {
    id: 2,
    name: "Lefa",
    review:
      "A-class is really punctual in paying me for the lessons I tutored. It was great assisting grade 11 students with Physics.",
  },
  {
    id: 3,
    name: "Parent",
    review:
      "My daughters's math grade improved significantly because you taught her the skill of breaking complex concepts into understandable pieces.",
  },
  {
    id: 4,
    name: "Tshepo",
    review:
      "I was able to make it into my dream university and degree, because of the tutors at A-class",
  },
  {
    id: 5,
    name: "Neo",
    review:
      "As an engineering student I enjoyed tutoring maths, being able tp help students and also have extra income.",
  },
];

interface CardRecord {
  id: number;
  review: string;
  name: string;
}

function createCard(record: CardRecord) {
  return (
    <CarouselItem key={record.id}>
      <ReviewCard review={record.review} name={record.name} />
    </CarouselItem>
  );
}

export default function ReviewCarousal() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [embla, setEmbla] = useState<CarouselApi | null>(null);

  // Callback to handle slide changes
  const onSlideChange = useCallback(() => {
    if (!embla) return;
    setActiveIndex(embla.selectedScrollSnap());
  }, [embla]);

  // Initialize Embla's event listeners
  React.useEffect(() => {
    if (!embla) return;
    embla.on("select", onSlideChange);
    onSlideChange(); // Initial state
  }, [embla, onSlideChange]);

  return (
    <div className="m-4 flex flex-col items-center justify-center space-y-2 py-6">
      <h1 className="text-4xl text-justify font-bold text-black">
        Some
        <span className="text-green-900 font-serif font-bold text-2xl">
          {" "}
          Reviews
        </span>
      </h1>
      <Carousel
        className="md:max-w-[600px] sm:max-w-[500px] ms:max-w-[400px] max-w-[300px] h-auto sm:h-auto relative items-center justify-center"
        opts={{ loop: true }}
        setApi={setEmbla}
        plugins={[Autoplay({ delay: 4000, stopOnInteraction: true })]}
      >
        <CarouselContent>
          {customerReviews.map((record) => createCard(record))}
        </CarouselContent>
        <CarouselPrevious className="hidden " />
        <CarouselNext className="hidden " />
      </Carousel>
      <div className="flex space-x-2 my-4 sm:mt-6">
        {customerReviews.map((_, index) => (
          <button
            key={index}
            onClick={() => embla?.scrollTo(index)}
            className={`w-3 h-3 rounded-full ${
              activeIndex === index ? "bg-green-900" : "bg-green-200"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
