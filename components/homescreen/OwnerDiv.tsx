"use client";

import * as React from "react";

export default function OwnerDiv() {
  const [isExpanded, setIsExpanded] = React.useState(false);

  return (
    <div className="m-4 flex flex-col items-center justify-center space-y-2 bg-orange-200 rounded-3xl py-6">
      <h1 className="text-4xl text-justify font-bold text-black">
        About
        <span className="text-orange-800 font-serif font-bold text-2xl">
          {" "}
          Us
        </span>
      </h1>
      <div className="lg:max-w-[800px] md:max-w-[600px] sm:max-w-[500px] ms:max-w-[400px] max-w-[300px] h-auto sm:h-auto relative items-center">
        <div className="flex p-4 sm:flex-row flex-col lg:max-w-[800px] md:max-w-[600px] ms:max-w-[400px] sm:max-w-[500px] max-w-[300px] h-auto sm:h-auto rounded-md m-4 justify-between items-center space-y-2">
          <div className="lg:max-w-[800px] md:max-w-[600px] sm:max-w-[500px] ms:max-w-[400px] max-w-[300px]">
            <p
              className={`text-lg text-justify leading-relaxed ${
                isExpanded ? "" : "line-clamp-7"
              }`}
            >
              A-Class is an innovative online tutoring platform designed to make
              quality education more accessible and affordable. Founded in 2023
              by students who understood the real challenges of school, A-Class
              connects learners with tutors who have firsthand experience
              navigating the same academic journey.
            </p>
            <p
              className={`text-lg text-justify leading-relaxed mt-4 ${
                isExpanded ? "" : "line-clamp-7 hidden sm:flex"
              }`}
            >
              We believe that students learn best from those who have recently
              been in their shoes— peers who understand not just the content but
              also the strategies to excel. Our platform empowers students to
              become tutors, giving them an opportunity to share their knowledge
              while earning, and allows parents to access affordable tutoring
              for their children.
            </p>
            <p
              className={`text-lg text-justify leading-relaxed mt-4 ${
                isExpanded ? "" : "line-clamp-7 hidden sm:flex"
              }`}
            >
              At A-Class, we’re rethinking tutoring by making it practical,
              relatable, and within reach for everyone. Whether you need help
              grasping a tough concept or want to share your expertise, A-Class
              is the place to connect, learn, and grow.
            </p>
            <p className="text-lg font-semibold mt-6">
              Join us in redefining education—one lesson at a time.
            </p>

            {/* Toggle Button */}
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="mt-4 text-orange-800 font-semibold sm:hidden hover:underline"
            >
              {isExpanded ? "Read Less" : "Read More"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
