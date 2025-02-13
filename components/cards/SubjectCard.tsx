import Image from "next/image";
import { Card } from "../ui/card";

interface CarousalProps {
  url: string;
  alt: string;
  title: string;
}

export function SubjectCard(props: CarousalProps) {
  return (
    <Card className="flex p-4  flex-col max-w-[120px] h-auto sm:h-auto rounded-md m-4 justify-between items-center">
      <div className=" flex flex-col justify-items-center items-center">
        <Image
          src={props.url}
          width={50}
          height={50}
          alt={props.alt}
          className="rounded-md object-cover"
        ></Image>
      </div>

      <h1 className="max-w-[100px] text-lg font-bold text-black align-middle text-center">
        {props.title}
      </h1>
    </Card>
  );
}
