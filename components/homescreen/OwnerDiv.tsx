"use client";

import * as React from "react";
import Image from "next/image";

export default function OwnerDiv() {
  return (
    <div className="m-4 flex flex-col items-center justify-center space-y-2 bg-orange-200 rounded-3xl py-6">
      <h1 className="text-4xl text-justify  text-black">
        Meet the
        <span className="text-orange-800 font-serif text-3xl"> Owner</span>
      </h1>
      <div className="md:max-w-[600px] sm:max-w-[500px] max-w-[300px] h-auto sm:h-auto relative items-center">
        <div className="flex p-4 sm:flex-row flex-col md:max-w-[600px] sm:max-w-[500px] max-w-[300px] h-auto sm:h-auto rounded-md m-4 justify-between items-center space-y-2">
          <div className="flex flex-col justify-items-center items-center">
            <Image
              src="/vercel.svg"
              width={297}
              height={210}
              alt="Picture of Amohelang Chueu"
              className="rounded-md object-cover"
            ></Image>
          </div>
          <div className="md:max-w-[300px] max-w-[200px]">
            <p className="text-sm text-black align-middle sm:text-left text-justify">
              Hi, I am Alex Harper, the founder of [Your Business Name]. I’m
              passionate about [your passion] and committed to providing [your
              mission]. Thank you for supporting my dream and allowing me to
              share it with you!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
