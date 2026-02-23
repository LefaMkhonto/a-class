import { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  Video,
  Zap,
  DollarSign,
  MessageSquare,
  CheckCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Tutor Guide",
};

export default function TutorGuidePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Header */}
      <div className="bg-green-900 text-white py-8 px-4 md:px-8 shadow-md">
        <div className="max-w-6xl mx-auto">
          <Link href="/tutoring">
            <Button
              variant="ghost"
              className="text-white hover:bg-green-800 hover:text-white mb-4 -ml-2"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Button>
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold">Tutor Guide</h1>
          <p className="text-gray-200 mt-2 text-sm md:text-base">
            Everything you need to know to get started and succeed as a tutor
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto py-12 px-4">
        {/* Getting Started Section */}
        <div className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3">
            <CheckCircle className="h-8 w-8 text-green-600" />
            Getting Started
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Setup Requirements */}
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-600">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-blue-600 flex-shrink-0">
                  <Video className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    Equipment Required
                  </h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 font-bold mt-1">•</span>
                      <span>
                        <strong>Webcam</strong> - For clear video communication
                        with students
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 font-bold mt-1">•</span>
                      <span>
                        <strong>Writing Tool</strong> - Digital pen, stylus, or
                        iPad for interactive lessons
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 font-bold mt-1">•</span>
                      <span>
                        <strong>Stable Internet</strong> - Reliable connection
                        is essential
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Initial Interview */}
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-600">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100 text-purple-600 flex-shrink-0">
                  <Zap className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    Initial Interview
                  </h3>
                  <p className="text-gray-700 mb-3">
                    Your first interaction with us includes:
                  </p>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 font-bold mt-1">•</span>
                      <span>Assessment of your teaching approach</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 font-bold mt-1">•</span>
                      <span>Verification of your qualifications</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 font-bold mt-1">•</span>
                      <span>Discussion of availability and rates</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* How It Works Section */}
        <div className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3">
            <MessageSquare className="h-8 w-8 text-orange-600" />
            How It Works
          </h2>

          <div className="space-y-6">
            {/* Scheduling */}
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-orange-600">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-orange-100 text-orange-600 flex-shrink-0">
                  <Calendar className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Schedule with Flexibility
                  </h3>
                  <p className="text-gray-700 mb-3">
                    Work with your students to set a mutually convenient time
                    for lessons. You have the flexibility to choose your own
                    schedule, which makes it easy to balance tutoring with other
                    commitments.
                  </p>
                  <div className="bg-orange-50 border border-orange-200 rounded p-3">
                    <p className="text-sm text-gray-700">
                      <strong>💡 Tip:</strong> Use our group chat feature to
                      communicate with students about scheduling and lesson
                      updates. This ensures everyone stays informed and
                      informed.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Communication */}
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-600">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-blue-600 flex-shrink-0">
                  <MessageSquare className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Keep Communication on Group Chat
                  </h3>
                  <p className="text-gray-700 mb-3">
                    All communication with your students should happen through
                    our group chat platform. This ensures:
                  </p>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 font-bold">✓</span>
                      <span>Clear communication records for everyone</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 font-bold">✓</span>
                      <span>Easy rescheduling and coordination</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 font-bold">✓</span>
                      <span>Transparency and accountability</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Teaching Methods */}
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-emerald-600">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600 flex-shrink-0">
                  <Zap className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Choose Your Teaching Method
                  </h3>
                  <p className="text-gray-700 mb-3">
                    Currently, all lessons are conducted online. You'll need to
                    demonstrate your ability to teach effectively through
                    digital platforms. This includes:
                  </p>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 font-bold">•</span>
                      <span>
                        Clear explanation of concepts using screen sharing
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 font-bold">•</span>
                      <span>
                        Interactive demonstrations with your writing tool
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 font-bold">•</span>
                      <span>
                        Engagement and responsiveness to student questions
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Trial Period */}
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-teal-600">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-teal-100 text-teal-600 flex-shrink-0">
                  <CheckCircle className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Your First Lesson is Free
                  </h3>
                  <p className="text-gray-700 mb-3">
                    The first lesson with any student is complimentary. This
                    gives both you and the student a chance to:
                  </p>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 font-bold">•</span>
                      <span>Ensure compatibility and teaching style fit</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 font-bold">•</span>
                      <span>Test your equipment and internet connection</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 font-bold">•</span>
                      <span>Establish rapport and expectations</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Payments Section */}
        <div className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3">
            <DollarSign className="h-8 w-8 text-green-600" />
            Payments & Compensation
          </h2>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg shadow-md p-8 border border-green-200">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-green-600 text-white flex-shrink-0">
                <DollarSign className="h-7 w-7" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                  Payment Schedule
                </h3>
                <div className="bg-white rounded p-4 border-l-4 border-green-600">
                  <p className="text-gray-700 mb-2">
                    <strong>Payment Processing:</strong> You will receive
                    payment for completed lessons at the end of each month.
                  </p>
                  <p className="text-gray-700 text-sm">
                    This monthly payment cycle allows us to properly reconcile
                    all lesson completions and ensure accurate compensation for
                    your work.
                  </p>
                </div>
                <div className="mt-4 p-4 bg-green-100 rounded border border-green-300">
                  <p className="text-sm text-gray-800">
                    <strong>✓ Note:</strong> Only completed and confirmed
                    lessons will be included in your monthly payout. Ensure
                    students confirm lesson completion through the platform.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tips Section */}
        <div className="bg-white rounded-lg shadow-md p-8 border-t-4 border-yellow-500">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Tips for Success
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex gap-3">
              <span className="text-2xl">⚡</span>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">
                  Be Professional
                </h4>
                <p className="text-gray-700">
                  Show up on time, be prepared, and maintain a professional
                  demeanor during all lessons.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-2xl">💬</span>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">
                  Communicate Proactively
                </h4>
                <p className="text-gray-700">
                  Use group chat to stay in touch and address any questions or
                  concerns promptly.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-2xl">🎯</span>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">
                  Track Your Progress
                </h4>
                <p className="text-gray-700">
                  Keep records of lessons completed and ensure students confirm
                  each session.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-2xl">👥</span>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">
                  Build Relationships
                </h4>
                <p className="text-gray-700">
                  Foster positive relationships with students to encourage
                  repeat bookings and referrals.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-6">
            Have questions? Visit your tutoring dashboard or contact our support
            team.
          </p>
          <Link href="/tutoring">
            <Button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg text-lg">
              Back to Dashboard
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
