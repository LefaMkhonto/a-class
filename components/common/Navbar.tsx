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
                tutor, Matric results, Year of Study, Faculty, and Degree to:
              </p>
              <p className="mt-2 font-medium text-green-900">
                <a
                  href="mailto:aclasstut@gmail.com"
                  className="hover:underline"
                >
                  aclasstut@gmail.com
                </a>
              </p>
            </DialogContent>
          </Dialog>
          <DropdownMenu>
            <DropdownMenuTrigger>
              <Menu />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>Contact us:</DropdownMenuSubTrigger>
                <DropdownMenuPortal>
                  <DropdownMenuSubContent>
                    <div>
                      <ul>
                        <li>aclasstut@gmail.com</li>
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
              <DropdownMenuSeparator />
              <Link href={"/parents"}>
                <DropdownMenuItem className="font-bold">
                  Manage Classes
                </DropdownMenuItem>
              </Link>
              {props.admin && (
                <Link href={"/admin"}>
                  <DropdownMenuItem className="font-bold">
                    Admin
                  </DropdownMenuItem>
                </Link>
              )}
              {props.tutoring && (
                <Link href={"/tutoring"}>
                  <DropdownMenuItem className="font-bold">
                    Tutoring
                  </DropdownMenuItem>
                </Link>
              )}
              {props.session && (
                <Link href={"/account-details"}>
                  <DropdownMenuItem className="font-bold">
                    Account Details
                  </DropdownMenuItem>
                </Link>
              )}
              {!props.session && (
                <Link href={"/login"}>
                  <DropdownMenuItem className="font-bold">
                    Login
                  </DropdownMenuItem>
                </Link>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </nav>
    </div>
  );
}
