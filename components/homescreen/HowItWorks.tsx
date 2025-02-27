import * as React from "react";

import { HowToCard } from "../cards/HowToCard";
import { CustomCarousalHeading } from "../custom/CustomHeadingCarousal";

const getTutorCardContent = [
  {
    id: 1,
    image: "/one.svg",
    title: "Complete Form",
    description:
      "Fill out a short form on our website with the student's details, including name, grade, and subject.",
    alt: "one vector",
  },
  {
    id: 2,
    image: "/two.svg",
    title: "Confirmation",
    description:
      "We’ll match you with an available tutor for the selected subject and confirm their availability.",
    alt: "two vector",
  },
  {
    id: 3,
    image: "/three.svg",
    title: "Dates & Payment",
    description:
      "Discuss lesson dates with the tutor, then make payment for the required number of lessons.",
    alt: "three vector",
  },
  {
    id: 4,
    image: "/Four.svg",
    title: "Start Learning",
    description:
      "Begin your lessons and work toward improving your academic performance!",
    alt: "four vector",
  },
];

const cardBecomeTutorContent = [
  {
    id: 1,
    image: "/one.svg",
    title: "Application",
    description:
      "Fill out a form with your details, including name, academic background,and high school marks.",
    alt: "one vector",
  },
  {
    id: 2,
    image: "/two.svg",
    title: "Interview",
    description:
      "If your application meets our requirements, we’ll schedule an interview to assess your suitability as a tutor.",
    alt: "two vector",
  },
  {
    id: 3,
    image: "/three.svg",
    title: "Assignments",
    description:
      "Once approved, you’ll be notified when students become available and can discuss lesson details, including scheduling and format (online or in-person).",
    alt: "three vector",
  },
  {
    id: 4,
    image: "/Four.svg",
    title: "Get Paid",
    description:
      "At the end of each month, you’ll receive payment based on the number of lessons you’ve completed.",
    alt: "four vector",
  },
];

interface CardRecord {
  id: number;
  title: string;
  description: string;
  alt: string;
  image: string;
}

function createGetTutorCard(record: CardRecord) {
  return (
    <HowToCard
      key={record.id}
      title={record.title}
      content={record.description}
      alt={record.alt}
      url={record.image}
      type="normal"
    />
  );
}

function createBecomeTutorCard(record: CardRecord) {
  return (
    <HowToCard
      key={record.id}
      title={record.title}
      content={record.description}
      alt={record.alt}
      url={record.image}
      type="reverse"
    />
  );
}

export default function MainDiv() {
  return (
    <>
      <div className="flex flex-col pb-4 items-center justify-center">
        <div className="flex flex-row pb-4 mt-4 px-4 items-center">
          <h1 className="text-3xl font-extrabold hidden xs:flex">How to </h1>
          <CustomCarousalHeading />
          <h1 className="text-3xl font-extrabold"> a tutor?</h1>
        </div>
        <p className="text-gray-600 items-center justify-center text-center max-w-[500px] px-4">
          Finding the right tutor for your child or becoming a tutor is simple
          and hassle-free. Follow these four easy steps to get started:
        </p>
      </div>
      <div className="flex flex-col mlg:flex-row w-full gap-8 justify-center h-full">
        <div className="flex items-start justify-center bg-white w-full">
          <div className=" flex flex-col items-center justify-center mb-0 mlg:mb-12">
            <h1 className="text-2xl text-green-900 text-justify font-extrabold pb-4 md:pb-0">
              Need a Tutor?
            </h1>
            <div className="flex flex-col gap-y-4 md:gap-1 bg-white w-full ">
              {getTutorCardContent.map((record) => createGetTutorCard(record))}
            </div>
          </div>
        </div>
        <div className="w-auto h-0.5 mx-16 mlg:h-auto mlg:w-0.5 mlg:my-16 mlg:mx-0 bg-black "></div>
        <div className="flex items-start justify-center bg-white w-full">
          <div className=" flex flex-col items-center justify-center mb-12">
            <h1 className="text-2xl text-green-900 text-justify font-extrabold pb-4 md:pb-0">
              Becoming a Tutor?
            </h1>
            <div className="flex flex-col gap-y-4 md:gap-1 bg-white w-full">
              {cardBecomeTutorContent.map((record) =>
                createBecomeTutorCard(record)
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
