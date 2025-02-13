import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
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
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuPortal,
} from "@/components/ui/dropdown-menu";

export default function Navbar(props: any) {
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
                tutor, Year of Study, Faculty, and Degree to:
              </p>
              <p className="mt-2 font-medium text-green-900">
                <a
                  href="mailto:support@pagepeddle.co.za"
                  className="hover:underline"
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
          <DropdownMenu>
            <DropdownMenuTrigger>
              <Menu />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <Link href={"/becomeTutor"}></Link>
              <DropdownMenuItem>Payment Information</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>Contact us:</DropdownMenuSubTrigger>
                <DropdownMenuPortal>
                  <DropdownMenuSubContent>
                    <div>
                      <ul>
                        <li>email: </li>
                        <li>phone:</li>
                      </ul>
                    </div>
                  </DropdownMenuSubContent>
                </DropdownMenuPortal>
              </DropdownMenuSub>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>Legal</DropdownMenuSubTrigger>
                <DropdownMenuPortal>
                  <DropdownMenuSubContent>
                    <DropdownMenuItem>Terms of use</DropdownMenuItem>
                    <DropdownMenuItem>Cookies</DropdownMenuItem>
                    <DropdownMenuItem>Privacy</DropdownMenuItem>
                  </DropdownMenuSubContent>
                </DropdownMenuPortal>
              </DropdownMenuSub>

              <DropdownMenuSub>
                <DropdownMenuSubTrigger>Socials</DropdownMenuSubTrigger>
                <DropdownMenuPortal>
                  <DropdownMenuSubContent>
                    <DropdownMenuItem>Instagram</DropdownMenuItem>
                    <DropdownMenuItem>FaceBook</DropdownMenuItem>
                    <DropdownMenuItem>Yelp</DropdownMenuItem>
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
