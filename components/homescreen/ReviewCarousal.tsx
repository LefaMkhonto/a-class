"use client";

import * as React from "react";
import { useState, useCallback } from "react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import Autoplay from "embla-carousel-autoplay";
import WhyAClassCard from "../cards/WhyAClassCard";
import ReviewCard from "../cards/ReviewCard";

const customerReviews = [
  {
    id: 1,
    name: "Alice Johnson",
    review:
      "Absolutely love this product! It's super easy to use and exceeded my expectations.",
  },
  {
    id: 2,
    name: "Mark Peterson",
    review:
      "Good quality and fast delivery. I'll definitely recommend this to my friends.",
  },
  {
    id: 3,
    name: "Sophie Turner",
    review:
      "Great customer service and the product works as described. Very satisfied!",
  },
  {
    id: 4,
    name: "James Carter",
    review:
      "The product was decent, but the packaging could be improved. Overall, not bad.",
  },
  {
    id: 5,
    name: "Emma Roberts",
    review:
      "I had a great experience shopping here. Will definitely be back for more!",
  },
];

function createCard(record: any) {
  return (
    <CarouselItem key={record.id}>
      <ReviewCard review={record.review} name={record.name} />
    </CarouselItem>
  );
}

export default function ReviewCarousal() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [embla, setEmbla] = useState<any>(null);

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
      <Carousel
        className="md:max-w-[600px] sm:max-w-[500px] max-w-[300px] h-auto sm:h-auto relative items-center"
        opts={{ loop: true }}
        setApi={setEmbla}
        plugins={[Autoplay({ delay: 4000, stopOnInteraction: true })]}
      >
        <CarouselContent>
          {customerReviews.map((record: any) => createCard(record))}
        </CarouselContent>
        <CarouselPrevious className="hidden carousal:flex" />
        <CarouselNext className="hidden carousal:flex" />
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
