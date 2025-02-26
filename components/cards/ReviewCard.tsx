import Image from "next/image";

interface CarousalProps {
  name: string;
  review: string;
}

export default function ReviewCard({ review, name }: CarousalProps) {
  return (
    <div className="flex p-4 sm:flex-row flex-col md:max-w-[600px] sm:max-w-[500px] ms:max-w-[400px] max-w-[300px] h-auto sm:h-auto rounded-md m-4 justify-between items-center space-y-2">
      <h1 className="text-lg  text-black align-middle sm:text-left text-center">
        "{review}"
      </h1>
      <p className="text-sm text-black align-middle sm:text-left text-center">
        -{name}
      </p>
    </div>
  );
}
