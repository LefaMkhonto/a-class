import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="w-full py-6 drop-shadow-md bg-green-900">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Some Legal Stuff */}
        <div>
          <Link href={"/"}>
            <Image
              src={"/Logo.svg"}
              alt="A-Class logo"
              width={170}
              height={96.62}
              className="align-middle justify-self-start filter invert brightness-"
            />
          </Link>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-2 text-white">
            Some Legal Stuff
          </h3>
          <ul className="space-y-2">
            <li>
              <Link
                href="/privacy-policy"
                className="text-white hover:underline"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                href="/terms-of-service"
                className="text-white hover:underline"
              >
                Terms of Service/Use
              </Link>
            </li>
            {/* <li>
              <Link
                href="/cookie-policy"
                className="text-white hover:underline"
              >
                Cookie Policy
              </Link>
            </li> */}
          </ul>
        </div>

        {/* General Stuff */}
        {/* <div>
          <h3 className="text-lg font-semibold mb-2 text-white">
            General Stuff
          </h3>
          <ul className="space-y-2">
            <li>
              <Link href="/about" className="text-white hover:underline">
                About Us
              </Link>
            </li>
            <li>
              <Link
                href="/safetyPrecautions"
                className="text-white hover:underline"
              >
                How the magic happens
              </Link>
            </li>
          </ul>
        </div> */}

        {/* Talk to Us */}
        <div>
          <h3 className="text-lg font-semibold mb-2 text-white">Talk to Us</h3>
          <ul className="space-y-2">
            <li>
              <a
                href="mailto:support@pagepeddle.co.za"
                className="text-white hover:underline"
              >
                Email Us: admin@a-class-tutoring.co.za
              </a>
            </li>
            <li>
              <p className="text-white">Call us: 0663551122</p>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
