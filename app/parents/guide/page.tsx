import { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  Clock,
  DollarSign,
  Users,
  Video,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Parent Guide",
};

export default function ParentGuidePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <div className="bg-blue-900 text-white py-8 px-4 md:px-8 shadow-md">
        <div className="max-w-6xl mx-auto">
          <Link href="/parents">
            <Button
              variant="ghost"
              className="text-white hover:bg-blue-800 hover:text-white mb-4 -ml-2"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Button>
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold">Parent Guide</h1>
          <p className="text-blue-100 mt-2 text-sm md:text-base">
            Learn how to get your child started with tutoring and make the most
            of our services
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto py-12 px-4">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg shadow-md p-8 mb-12 border-l-4 border-blue-600">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Welcome to A-Class Tutoring
          </h2>
          <p className="text-gray-700 mb-4">
            We're committed to providing quality education tailored to your
            child's needs. This guide will help you understand how our tutoring
            service works and what to expect.
          </p>
          <div className="grid md:grid-cols-3 gap-4 mt-6">
            <div className="flex items-center gap-2 text-gray-700">
              <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
              <span>First lesson free</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
              <span>Flexible scheduling</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
              <span>Quality instruction</span>
            </div>
          </div>
        </div>

        {/* Pricing Section */}
        <div className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3">
            <DollarSign className="h-8 w-8 text-green-600" />
            Pricing & Packages
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Online Group Classes */}
            <div className="bg-white rounded-lg shadow-md p-8 border-t-4 border-blue-500">
              <div className="flex items-start gap-4 mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-blue-600 flex-shrink-0">
                  <Users className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">
                  Online Group Classes
                </h3>
              </div>
              <div className="bg-blue-50 rounded p-4 mb-4">
                <p className="text-3xl font-bold text-blue-600">R125/hr</p>
                <p className="text-sm text-gray-600 mt-1">
                  Per student per lesson
                </p>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold mt-1">✓</span>
                  <span className="text-gray-700">
                    Maximum 5 students per class
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold mt-1">✓</span>
                  <span className="text-gray-700">
                    Minimum lesson duration: 2 hours
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold mt-1">✓</span>
                  <span className="text-gray-700">
                    Students from the same school grouped together when possible
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold mt-1">✓</span>
                  <span className="text-gray-700">
                    Interactive and personalized attention
                  </span>
                </li>
              </ul>
              <div className="bg-blue-100 border border-blue-300 p-3 rounded text-sm">
                <p className="text-gray-800">
                  <strong>💡 Value:</strong> Groups of same-school students
                  ensure peer familiarity and relevant curriculum focus.
                </p>
              </div>
            </div>

            {/* Private Online Sessions */}
            <div className="bg-white rounded-lg shadow-md p-8 border-t-4 border-purple-500">
              <div className="flex items-start gap-4 mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100 text-purple-600 flex-shrink-0">
                  <Video className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">
                  Private Online Sessions
                </h3>
              </div>
              <div className="bg-purple-50 rounded p-4 mb-4">
                <p className="text-3xl font-bold text-purple-600">R175</p>
                <p className="text-sm text-gray-600 mt-1">
                  Per academic season
                </p>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold mt-1">✓</span>
                  <span className="text-gray-700">
                    One-on-one personalized instruction
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold mt-1">✓</span>
                  <span className="text-gray-700">
                    Flexible scheduling tailored to your child
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold mt-1">✓</span>
                  <span className="text-gray-700">
                    Customized curriculum and pace
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold mt-1">✓</span>
                  <span className="text-gray-700">
                    Direct communication with tutor
                  </span>
                </li>
              </ul>
              <div className="bg-purple-100 border border-purple-300 p-3 rounded text-sm">
                <p className="text-gray-800">
                  <strong>💡 Note:</strong> Perfect for students needing
                  targeted help in specific subjects.
                </p>
              </div>
            </div>
          </div>

          {/* In-Person Option */}
          <div className="mt-8 bg-amber-50 rounded-lg shadow-md p-6 border-l-4 border-amber-600">
            <div className="flex items-start gap-4">
              <AlertCircle className="h-6 w-6 text-amber-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  In-Person Lessons
                </h4>
                <p className="text-gray-700 mb-2">
                  We also offer in-person tutoring upon request. Pricing varies
                  depending on the nearest available tutor location and travel
                  considerations. Please contact us for a personalized quote.
                </p>
                <p className="text-sm text-gray-600">
                  📍 To inquire about in-person lessons, please visit your
                  parent dashboard and submit a request.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* How It Works */}
        <div className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3">
            <CheckCircle className="h-8 w-8 text-blue-600" />
            How to Get Started
          </h2>

          <div className="space-y-6">
            {/* Step 1 */}
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-600">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white font-bold flex-shrink-0">
                  1
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Register Your Child
                  </h3>
                  <p className="text-gray-700">
                    Create an account from your parent dashboard. Provide your
                    child's information, including their grade level, subjects
                    of interest, and any specific areas where they need help.
                  </p>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-600">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white font-bold flex-shrink-0">
                  2
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Join or Create a Class
                  </h3>
                  <p className="text-gray-700">
                    Browse available group classes or request a private lesson.
                    If joining a group class, you'll be placed with other
                    students from the same school when available.
                  </p>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-600">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white font-bold flex-shrink-0">
                  3
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Enjoy Your First Free Lesson
                  </h3>
                  <p className="text-gray-700">
                    Your child's first lesson is completely free! This is an
                    excellent opportunity for you to see our tutoring style and
                    for your child to meet the tutor and determine if it's a
                    good fit.
                  </p>
                </div>
              </div>
            </div>

            {/* Step 4 */}
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-600">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white font-bold flex-shrink-0">
                  4
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Make Payment for Continued Lessons
                  </h3>
                  <p className="text-gray-700">
                    After the first lesson, payment is required before each
                    lesson or series of lessons begins. Once payment is
                    confirmed, your child can join the class or receive their
                    private tutoring session.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Important Information */}
        <div className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3">
            <AlertCircle className="h-8 w-8 text-orange-600" />
            Important Information
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Payment Required */}
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-red-500">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-red-500" />
                Payment is Required
              </h3>
              <p className="text-gray-700 mb-3">
                Your child will only be able to join a class or receive tutoring
                sessions after payment has been processed. This ensures:
              </p>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">•</span>
                  <span>Confirmed commitment to the lesson</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">•</span>
                  <span>Sufficient resources for the tutor</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">•</span>
                  <span>Reliable class composition</span>
                </li>
              </ul>
            </div>

            {/* Class Size */}
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Users className="h-5 w-5 text-purple-500" />
                Class Size Limits
              </h3>
              <p className="text-gray-700 mb-3">
                We keep group classes at a maximum of 5 students to ensure:
              </p>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-purple-500 font-bold">•</span>
                  <span>Personalized attention for each student</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-500 font-bold">•</span>
                  <span>Optimal learning environment</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-500 font-bold">•</span>
                  <span>Better engagement and results</span>
                </li>
              </ul>
              <p className="text-gray-700 text-sm mt-3 pt-3 border-t border-gray-200">
                <strong>Single lessons available upon request</strong> if your
                child prefers one-on-one attention.
              </p>
            </div>

            {/* Lesson Duration */}
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Clock className="h-5 w-5 text-green-500" />
                Minimum Lesson Duration
              </h3>
              <p className="text-gray-700 mb-3">
                Group classes require a minimum of 2 hours per lesson session.
                This ensures:
              </p>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 font-bold">•</span>
                  <span>Sufficient time to cover material thoroughly</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 font-bold">•</span>
                  <span>Time for practice and Q&A</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 font-bold">•</span>
                  <span>Effective learning outcomes</span>
                </li>
              </ul>
            </div>

            {/* Online Format */}
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Video className="h-5 w-5 text-blue-500" />
                Online Learning Format
              </h3>
              <p className="text-gray-700 mb-3">
                All lessons are currently delivered online, which provides:
              </p>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 font-bold">•</span>
                  <span>Convenience and flexibility</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 font-bold">•</span>
                  <span>Access to qualified tutors anywhere</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 font-bold">•</span>
                  <span>Interactive and engaging digital learning</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* School Grouping */}
        <div className="mb-12 bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg shadow-md p-8 border-l-4 border-indigo-600">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
            <Users className="h-7 w-7 text-indigo-600" />
            Students from the Same School Stay Together
          </h2>
          <p className="text-gray-700 mb-4">
            Whenever possible, we group students from the same school in the
            same class. This is beneficial because:
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="flex gap-3">
              <span className="text-2xl">🏫</span>
              <div>
                <p className="font-semibold text-gray-900 mb-1">
                  Familiar Faces
                </p>
                <p className="text-gray-700 text-sm">
                  Your child learns alongside schoolmates, creating a
                  comfortable environment.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-2xl">📚</span>
              <div>
                <p className="font-semibold text-gray-900 mb-1">
                  Relevant Curriculum
                </p>
                <p className="text-gray-700 text-sm">
                  The tutor can align lessons with your child's school syllabus
                  and pace.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-2xl">👫</span>
              <div>
                <p className="font-semibold text-gray-900 mb-1">Peer Support</p>
                <p className="text-gray-700 text-sm">
                  Students can help each other and share challenges, enhancing
                  learning.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tips for Success */}
        <div className="bg-white rounded-lg shadow-md p-8 border-t-4 border-green-500 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Tips for Your Child's Success
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex gap-4">
              <span className="text-3xl">✅</span>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">
                  Attend Regularly
                </h4>
                <p className="text-gray-700 text-sm">
                  Consistent attendance leads to better progress and
                  understanding.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="text-3xl">🎯</span>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">
                  Set Clear Goals
                </h4>
                <p className="text-gray-700 text-sm">
                  Work with the tutor to identify specific areas for
                  improvement.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="text-3xl">📝</span>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Take Notes</h4>
                <p className="text-gray-700 text-sm">
                  Encourage your child to write down important concepts and
                  practice problems.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="text-3xl">💬</span>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">
                  Communicate with Tutor
                </h4>
                <p className="text-gray-700 text-sm">
                  Provide feedback on your child's progress and address any
                  concerns promptly.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <p className="text-gray-600 mb-6 text-lg">
            Ready to get your child started on the path to academic success?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/parents">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg">
                Back to Dashboard
              </Button>
            </Link>
            <Link href="/get-tutor">
              <Button
                variant="outline"
                className="border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-lg text-lg"
              >
                Browse Classes
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
