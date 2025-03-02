import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import Link from "next/link";
import Image from "next/image";
import { Button } from "../ui/button";
import { Menu } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  // DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuPortal,
} from "@/components/ui/dropdown-menu";

export default function Navbar() {
  return (
    <div className="w-full filter ">
      <nav className="h-[100px] bg-white w-full sticky top-0 flex justify-between items-center">
        <span>
          <Link href={"/"}>
            <Image
              src={"/Logo.svg"}
              alt="A-class logo"
              width={99}
              height={99}
              className="align-middle justify-self-start ml-3"
            />
          </Link>
        </span>
        <div className="flex flex-row align-middle justify-self-end mx-6 items-center space-x-6">
          <Dialog>
            <DialogTrigger asChild>
              <div className="bg-gradient-to-tr from-green-900 p-1 rounded-md">
                <Button className="rounded-sm bg-white hover:bg-green-50 text-black">
                  Become A Tutor
                </Button>
              </div>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Want To Become a Tutor</DialogTitle>
              </DialogHeader>
              <p className="text-gray-600 mt-2">
                Please email your Name, Surname, Subject you would like to
                tutor, Matric results, Year of Study, Faculty, and Degree to:
              </p>
              <p className="mt-2 font-medium text-green-900">
                <a
                  href="mailto:admin@a-class-tutoring.co.za"
                  className="hover:underline"
                >
                  admin@a-class-tutoring.co.za
                </a>
              </p>
            </DialogContent>
          </Dialog>
          <DropdownMenu>
            <DropdownMenuTrigger>
              <Menu />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              {/* <DropdownMenuSub>
                <DropdownMenuSubTrigger>
                  Payment Information:
                </DropdownMenuSubTrigger>
                <DropdownMenuPortal>
                  <DropdownMenuSubContent>
                    <div>
                      <p className="text-gray-900 mt-1">
                        <span className="font-bold">Account Number:</span>{" "}
                        62818983901
                      </p>
                      <p className="text-gray-900 mt-1">
                        <span className="font-bold">Branch Code:</span> 250655
                      </p>
                      <p className="text-gray-900 mt-1">
                        <span className="font-bold">Bank:</span> FNB/RMB
                      </p>
                      <p className="text-gray-900 mt-1">
                        <span className="font-bold">Reference:</span> *The
                        students name
                      </p>
                      <p className="text-gray-900 mt-1 font-bold">
                        Email POP to:
                      </p>
                      <p className="mt-2 font-medium text-green-900 items-center justify-center">
                        <a
                          href="mailto:admin@a-class-tutoring.co.za"
                          className=" hover:underline"
                        >
                          admin@a-class-tutoring.co.za
                        </a>
                      </p>
                    </div>
                  </DropdownMenuSubContent>
                </DropdownMenuPortal>
              </DropdownMenuSub> */}

              {/* <DropdownMenuSeparator /> */}
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>Contact us:</DropdownMenuSubTrigger>
                <DropdownMenuPortal>
                  <DropdownMenuSubContent>
                    <div>
                      <ul>
                        <li>admin@a-class-tutoring.co.za</li>
                        <li>064 468 0641</li>
                      </ul>
                    </div>
                  </DropdownMenuSubContent>
                </DropdownMenuPortal>
              </DropdownMenuSub>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>Legal</DropdownMenuSubTrigger>
                <DropdownMenuPortal>
                  <DropdownMenuSubContent>
                    <Link href={"terms-of-use"}>
                      <DropdownMenuItem>Terms of use</DropdownMenuItem>
                    </Link>

                    {/* <DropdownMenuItem>Cookies</DropdownMenuItem> */}
                    <Link href={"privacy-policy"}>
                      <DropdownMenuItem>Privacy</DropdownMenuItem>
                    </Link>
                  </DropdownMenuSubContent>
                </DropdownMenuPortal>
              </DropdownMenuSub>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </nav>
    </div>
  );
}
