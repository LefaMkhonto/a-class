import Link from "next/link";
import { Button } from "../ui/button";

export default function MainDiv() {
  return (
    <div className=" flex flex-col w-full bg-green-900 items-center justify-center">
      <div className="flex flex-col items-center max-w-[400px] m-6 md:m-12 ">
        <h1 className="text-3xl text-center font-semibold mb-4 text-white">
          Improve your marks with{" "}
          <span className="font-serif text-base font-bold">A-Class</span>{" "}
          Tutoring
        </h1>
        <div className=" flex flex-col items-center">
          <p className=" pb-4 text-gray-200 text-center">
            Get personalised online tutoring for all grades
          </p>
          <div className="flex justify-self-center">
            <Link href="/get-tutor">
              <Button className="rounded-sm bg-white text-black p-4 w-full hover:bg-green-50">
                Get a Tutor
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
