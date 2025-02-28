interface CarousalProps {
  name: string;
  review: string;
}

export default function ReviewCard({ review, name }: CarousalProps) {
  return (
    <div className="flex p-4  flex-col md:max-w-[700px] sm:max-w-[500px] ms:max-w-[400px] max-w-[300px] h-auto sm:h-auto rounded-md m-4 justify-between items-center space-y-2">
      <div>
        <h1 className="text-lg  text-black align-middle  text-center ">
          &quot;{review}&quot;
        </h1>
      </div>
      <p className="text-sm text-black align-middle  text-center font-bold">
        - {name}
      </p>
    </div>
  );
}
