import Link from "next/link";
import { ArrowLeft, FileText, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

async function getData(slug: string) {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";

  const res = await fetch(
    `${baseUrl}/api/database/tutors/getClasses?tutor_id=${slug}`,
  );

  const data = await res.json();

  if (data.success != true) {
    console.error("Error:", data.error);
  }
  return data.data;
}

export default async function MatricResultsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const data = await getData(resolvedParams.slug);
  const matricResults = data?.updatedTutorInfo?.matric_results;
  const tutorName = `${data?.updatedTutorInfo.name} ${data?.updatedTutorInfo.surname}`;

  if (!matricResults) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
        <div className="bg-green-900 text-white py-8 px-4 md:px-8 shadow-md">
          <div className="max-w-7xl mx-auto">
            <Link href={`/admin/tutors/${resolvedParams.slug}`}>
              <Button
                variant="ghost"
                className="text-white hover:bg-green-800 hover:text-white mb-4 -ml-2"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Tutor Details
              </Button>
            </Link>
            <h1 className="text-3xl md:text-4xl font-bold">Matric Results</h1>
          </div>
        </div>
        <div className="container mx-auto py-12 px-4">
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <FileText className="mx-auto h-16 w-16 text-gray-400 mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              No Matric Results Available
            </h2>
            <p className="text-gray-600">
              {tutorName} has not uploaded their matric results yet.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <div className="bg-green-900 text-white py-8 px-4 md:px-8 shadow-md">
        <div className="max-w-7xl mx-auto">
          <Link href={`/admin/tutors/${resolvedParams.slug}`}>
            <Button
              variant="ghost"
              className="text-white hover:bg-green-800 hover:text-white mb-4 -ml-2"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Tutor Details
            </Button>
          </Link>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold">Matric Results</h1>
              <p className="text-gray-200 mt-2 text-sm md:text-base">
                {tutorName}
              </p>
            </div>
            <a href={matricResults} download className="inline-block">
              <Button className="bg-white text-green-900 hover:bg-gray-100">
                <Download className="mr-2 h-4 w-4" />
                Download PDF
              </Button>
            </a>
          </div>
        </div>
      </div>
      <div className="container mx-auto py-8 px-4">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="p-4 md:p-8">
            <iframe
              src={`${matricResults}#toolbar=1&navpanes=0&scrollbar=1`}
              className="w-full h-screen md:h-[800px] rounded-lg"
              title="Matric Results PDF"
            />
          </div>
        </div>
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-800">
            <strong>Note:</strong> If the PDF does not display correctly above,
            you can download it using the button in the header to view it in
            your preferred PDF reader.
          </p>
        </div>
      </div>
    </div>
  );
}
