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

const cardContent = [
  {
    id: 1,
    image: "/Flexible schedule.jpg",
    title: "Flexible schedule",
    content:
      "Flexible tutoring tailored to your schedule and needs. Choose the number of lessons and get help exactly when you need it!",
    alt: "Vector of calander with flexible calander",
  },
  {
    id: 2,
    image: "/StudentsToStudents.jpg",
    title: "Student tips",
    content:
      "Get practical tips from students who have been through the same challenges. Learn the strategies that helped our tutors achieve top marks in school!",
    alt: "Vector of two students shaking hands",
  },
  {
    id: 3,
    image: "/CompetitivePricing.jpg",
    title: "Competitive pricing",
    content:
      "A-Class offers the most affordable pricing, helping parents save while ensuring students succeed.",
    alt: "Vector of a hand with a floating dollar sign",
  },
  {
    id: 4,
    image: "/PersonalisedLessons.jpg",
    title: "Personalised lessons",
    content:
      "Get one-on-one tutoring in a comfortable environment where you can ask questions freely. Your tutor's full attention is on helping you succeed.",
    alt: "Vector of student gettign tutored by a tutor online",
  },
];

interface CardRecord {
  id: number;
  image: string;
  title: string;
  content: string;
  alt: string;
}

function createCard(record: CardRecord) {
  return (
    <CarouselItem key={record.id}>
      <WhyAClassCard
        url={record.image}
        alt={record.alt}
        title={record.title}
        content={record.content}
      />
    </CarouselItem>
  );
}

export default function WhyAClassCarousal() {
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
    <div className="m-4 flex flex-col items-center justify-center space-y-2 bg-purple-200 rounded-3xl py-6">
      <h1 className="text-4xl text-justify font-bold  text-black">
        Why <span className="text-purple-800 text-2xl font-serif">A-Class</span>
      </h1>
      <Carousel
        className="lg:max-w-[800px] md:max-w-[600px] sm:max-w-[500px] ms:max-w-[400px] max-w-[300px] h-auto sm:h-auto relative items-center"
        opts={{ loop: true }}
        setApi={setEmbla}
        plugins={[Autoplay({ delay: 4000, stopOnInteraction: true })]}
      >
        <CarouselContent>
          {cardContent.map((record) => createCard(record))}
        </CarouselContent>
        <CarouselPrevious className="hidden " />
        <CarouselNext className="hidden " />
      </Carousel>
      <div className="flex space-x-2 my-4 sm:mt-6">
        {cardContent.map((_, index) => (
          <button
            key={index}
            onClick={() => embla?.scrollTo(index)}
            className={`w-3 h-3 rounded-full ${
              activeIndex === index ? "bg-purple-800" : "bg-white"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
