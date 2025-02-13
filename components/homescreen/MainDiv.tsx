import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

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
            <Dialog>
              <DialogTrigger asChild>
                <Button className="rounded-sm bg-white text-black p-4 w-full hover:bg-green-50">
                  Get a Tutor
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Interested in Lessons?</DialogTitle>
                </DialogHeader>
                <p className="text-gray-600 mt-2">
                  Please email the student's Grade, Subject they wish to be
                  tutored in, and their preferred start date to:
                </p>
                <p className="mt-2 font-medium text-green-900">
                  <a
                    href="mailto:support@pagepeddle.co.za"
                    className=" hover:underline"
                  >
                    admin@a-class.co.za
                  </a>
                </p>
                <DialogFooter>
                  <Button className="bg-green-900 hover:bg-green-700 text-white px-4 transition rounded-sm">
                    Got it!
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </div>
  );
}
