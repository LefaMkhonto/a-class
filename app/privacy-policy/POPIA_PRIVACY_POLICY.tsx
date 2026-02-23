import React from "react";

const POPIAPrivacyPolicy = () => {
  return (
    <div className="max-w-4xl mx-auto p-6 bg-white text-gray-800">
      {/* Header */}
      <h1 className="text-4xl font-bold text-center mb-2">PRIVACY POLICY</h1>
      <p className="text-center text-sm text-gray-600 mb-8">
        POPIA-Aligned Privacy Notice for A-Class Tutoring Platform
      </p>
      <p className="text-sm text-gray-500 text-center border-b pb-4">
        Last Updated: February 2025 | Effective Date: February 2025
      </p>

      {/* Section 1: Introduction */}
      <section className="mt-10">
        <h2 className="text-2xl font-bold mb-4">1. INTRODUCTION</h2>
        <div className="space-y-4">
          <p>
            <strong>Legal Entity Name:</strong> A-Class
          </p>
          <p>
            <strong>Business Type:</strong> Online Tutoring Platform
          </p>
          <p>
            <strong>Website:</strong>{" "}
            <a
              href="https://a-class-tutoring.co.za"
              className="text-blue-500 hover:underline"
            >
              a-class-tutoring.co.za
            </a>
          </p>
          <p>
            <strong>Privacy Contact Email:</strong>{" "}
            <a
              href="mailto:admin@a-class-tutoring.co.za"
              className="text-blue-500 hover:underline"
            >
              admin@a-class-tutoring.co.za
            </a>
          </p>
          <p>
            <strong>Regulation:</strong> This Privacy Policy is structured in
            compliance with the Protection of Personal Information Act 4 of 2013
            (POPIA), the primary privacy law in the Republic of South Africa.
          </p>
          <p>
            <strong>Responsible Party Status:</strong> A-Class acts as the
            "Responsible Party" under POPIA, meaning we determine the purposes
            and means of processing your personal information. Third-party
            service providers (such as Supabase, Tradesafe, and Resend) process
            data as "Operators" on our behalf under contract.
          </p>
          <p>
            This Privacy Policy describes what personal information we collect,
            how we process it, who we share it with, and what rights you have
            under POPIA. If you do not agree with our practices, please do not
            use our Platform.
          </p>
        </div>
      </section>

      {/* Section 2: Definitions */}
      <section className="mt-10">
        <h2 className="text-2xl font-bold mb-4">
          2. DEFINITIONS (POPIA TERMS)
        </h2>
        <div className="space-y-3">
          <div>
            <p className="font-semibold">
              "Personal Information" (POPIA Section 1(1)(a))
            </p>
            <p className="text-sm">
              Any information about a natural person (not a company) that can
              identify them directly or indirectly. Examples: name, email,
              phone, payment records, academic performance data, unique
              identifiers.
            </p>
          </div>
          <div>
            <p className="font-semibold">
              "Processing" (POPIA Section 1(1)(k))
            </p>
            <p className="text-sm">
              Any operation performed on personal information, including
              collection, use, storage, sharing, deletion, or analysis.
            </p>
          </div>
          <div>
            <p className="font-semibold">
              "Responsible Party" (POPIA Section 1(xii))
            </p>
            <p className="text-sm">
              A-Class – the legal entity that determines the purpose and means
              of processing. You are responsible for our privacy practices.
            </p>
          </div>
          <div>
            <p className="font-semibold">"Operator" (POPIA Section 1(xiv))</p>
            <p className="text-sm">
              Third parties (like Supabase, Tradesafe, Resend) that process data
              on our behalf. We remain responsible for their actions.
            </p>
          </div>
          <div>
            <p className="font-semibold">
              "Data Subject" (POPIA Section 1(xv))
            </p>
            <p className="text-sm">
              Any person whose personal information we process (parents, tutors,
              students).
            </p>
          </div>
          <div>
            <p className="font-semibold">
              "Data Breach" (POPIA Section 1(vii))
            </p>
            <p className="text-sm">
              An unauthorized or accidental loss, damage, or unlawful access to
              personal information. We will notify you and the Information
              Regulator if your data is compromised.
            </p>
          </div>
          <div>
            <p className="font-semibold">"Minor"</p>
            <p className="text-sm">
              Any child under 18 years old. A-Class requires parental consent to
              process a minor's personal information.
            </p>
          </div>
          <div>
            <p className="font-semibold">
              "Special Personal Information" (POPIA Section 1(1)(e))
            </p>
            <p className="text-sm">
              Sensitive data about health, race, religion, sex life, criminal
              record, or genetic data. A-Class does NOT collect this.
            </p>
          </div>
        </div>
      </section>

      {/* Section 3: About A-Class */}
      <section className="mt-10">
        <h2 className="text-2xl font-bold mb-4">3. ABOUT A-CLASS</h2>
        <div className="space-y-4">
          <p>
            <strong>What We Do:</strong> A-Class is an online tutoring platform
            that connects qualified tutors with students and their parents. We
            facilitate academic lessons (online or in-person), manage
            scheduling, coordinate payments, and provide tools for lesson
            tracking.
          </p>
          <p>
            <strong>Our Users Include:</strong>
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>
              <strong>Parents/Guardians:</strong> Create accounts, manage
              student profiles, book lessons, make payments in South African
              Rand (ZAR)
            </li>
            <li>
              <strong>Students (Minors):</strong> Typically aged 6-18; accounts
              owned/controlled by parents; receive tutoring services
            </li>
            <li>
              <strong>Tutors:</strong> Register to offer academic lessons;
              receive student matches; track lesson hours; withdraw earnings via
              TradeSafe
            </li>
            <li>
              <strong>Administrators:</strong> Manage platform operations,
              process payments, handle disputes
            </li>
          </ul>
          <p>
            <strong>How the Platform Works:</strong>
          </p>
          <ol className="list-decimal list-inside space-y-2 ml-4">
            <li>Parent creates account with name, email, phone</li>
            <li>Parent creates student profile(s) with academic details</li>
            <li>Parent searches and books tutors</li>
            <li>Tutors deliver lessons (tracked by hours completed)</li>
            <li>Parent pays via Tradesafe; tutor receives payout</li>
            <li>
              Lesson records maintained for dispute resolution and tax
              compliance
            </li>
          </ol>
        </div>
      </section>

      {/* Section 4: Categories of Personal Information */}
      <section className="mt-10">
        <h2 className="text-2xl font-bold mb-4">
          4. WHAT PERSONAL INFORMATION WE COLLECT
        </h2>

        <div className="space-y-6">
          {/* 4A: Parent/Guardian */}
          <div>
            <h3 className="font-bold text-lg mb-2">
              4A. Parent / Legal Guardian Information
            </h3>
            <p className="text-sm text-gray-700 mb-3">
              <em>
                Collected directly when you create an account. Lawful basis:
                Consent + Contractual Necessity.
              </em>
            </p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Full name</li>
              <li>Email address</li>
              <li>Phone number (unique per account)</li>
              <li>Account creation/modification timestamps</li>
              <li>
                Payment records (amount, lesson hours, charges, date of payment)
              </li>
              <li>Communication history (emails, lesson confirmations)</li>
            </ul>
          </div>

          {/* 4B: Student */}
          <div>
            <h3 className="font-bold text-lg mb-2">
              4B. Student Information (Minors)
            </h3>
            <p className="text-sm text-gray-700 mb-3">
              <em>
                Created by and controlled by the parent/guardian. Lawful basis:
                <strong>
                  Parental Consent (Critical for POPIA compliance)
                </strong>
                .
              </em>
            </p>
            <p className="font-semibold text-sm mb-2">
              🔐 Special Protections for Minors:
            </p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>
                <strong>Parental Ownership:</strong> Only the parent who created
                the account can modify or delete student data
              </li>
              <li>
                <strong>No Independent Access:</strong> Students cannot access
                their own profiles without parental mediation
              </li>
              <li>
                <strong>Deletion Rights:</strong> Parent may request deletion of
                all student data at any time, except financial records (retained
                7 years for tax compliance)
              </li>
            </ul>

            <p className="font-semibold text-sm mt-3">
              Data collected about students:
            </p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Student's full name</li>
              <li>Current grade / academic level</li>
              <li>School name</li>
              <li>Email address (for lesson notifications)</li>
              <li>Academic subjects being tutored</li>
              <li>
                Lesson records (dates, duration, subject, tutor name, completion
                status)
              </li>
              <li>Payment status per lesson</li>
              <li>
                Academic progress data (hours completed, subjects mastered, if
                tracked)
              </li>
            </ul>
          </div>

          {/* 4C: Tutor */}
          <div>
            <h3 className="font-bold text-lg mb-2">4C. Tutor Information</h3>
            <p className="text-sm text-gray-700 mb-3">
              <em>
                Collected directly during registration. Lawful basis: Consent +
                Contractual Necessity.
              </em>
            </p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Full name</li>
              <li>Email address</li>
              <li>Phone number</li>
              <li>Academic qualifications (degree, institution)</li>
              <li>Matric results (or other high school examination results)</li>
              <li>Current/past university affiliation ("varsity")</li>
              <li>State of study (current status if in university)</li>
              <li>Teaching subjects offered</li>
              <li>Hourly rate (default R75/hour, customizable per student)</li>
              <li>
                Banking details (account holder name, bank, account number —
                <strong>highly sensitive</strong> for payout processing)
              </li>
              <li>
                Payment history (amounts paid out, dates, frequency, balance
                withdrawn)
              </li>
              <li>
                TradeSafe token (payment processor identifier for secure
                transactions)
              </li>
              <li>
                Profile information (publicly visible bio/description if
                applicable)
              </li>
            </ul>
          </div>

          {/* 4D: Lesson & Payment Data */}
          <div>
            <h3 className="font-bold text-lg mb-2">
              4D. Lesson, Class & Payment Records
            </h3>
            <p className="text-sm text-gray-700 mb-3">
              <em>
                Generated by system when lessons are booked and completed.
                Lawful basis: Contractual Necessity + Legal Obligation
                (tax/audit).
              </em>
            </p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Class/lesson ID, tutor ID, student IDs enrolled</li>
              <li>Subject, grade level, duration (hours)</li>
              <li>Scheduled date and actual completion date/time</li>
              <li>Hours booked vs. hours completed (for payment accuracy)</li>
              <li>
                Pricing: price per hour, student rate charged, tutor rate paid,
                any custom overrides
              </li>
              <li>Payment status (pending, confirmed, disputed, refunded)</li>
              <li>Tradesafe transaction token (encrypted payment reference)</li>
              <li>Total amount charged to parent, amount paid to tutor</li>
              <li>Payment method fee (3.5% transaction fee)</li>
            </ul>
          </div>

          {/* 4E: Automatically Collected */}
          <div>
            <h3 className="font-bold text-lg mb-2">
              4E. Technical Information (Automatically Collected)
            </h3>
            <p className="text-sm text-gray-700 mb-3">
              <em>
                Collected automatically during platform use. Lawful basis:
                Legitimate Interest (platform security & improvement).
              </em>
            </p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>
                <strong>Internet Protocol (IP) Address:</strong> Your device's
                network address (helps us prevent fraud; identify location
                generally)
              </li>
              <li>
                <strong>Device Information:</strong> Browser type, operating
                system, device name, screen resolution
              </li>
              <li>
                <strong>Login Activity:</strong> Timestamps of when you access
                your account, session duration
              </li>
              <li>
                <strong>Language Preferences:</strong> Browser language settings
              </li>
              <li>
                <strong>Referring URLs:</strong> How you found our website
                (search engine, direct link, etc.)
              </li>
              <li>
                <strong>Cookie Identifiers:</strong> Authentication tokens used
                to keep you logged in
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 5: Special Personal Information */}
      <section className="mt-10">
        <h2 className="text-2xl font-bold mb-4">
          5. DO WE COLLECT SPECIAL PERSONAL INFORMATION?
        </h2>
        <p className="mb-4">
          <strong>In Short: NO.</strong> POPIA restricts processing of "special
          personal information" (health data, religion, race, sex life, criminal
          record, genetic data). A-Class does not intentionally collect any of
          the following:
        </p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          <li>🔒 Medical or health information</li>
          <li>🔒 Biometric data (fingerprints, facial recognition)</li>
          <li>🔒 Race, ethnicity, or national origin</li>
          <li>🔒 Religious or political beliefs</li>
          <li>🔒 Sexual orientation or gender identity</li>
          <li>🔒 Criminal records or criminal proceedings</li>
          <li>🔒 Trade union membership</li>
          <li>🔒 Genetic data</li>
        </ul>
        <p className="mt-4">
          If you voluntarily disclose sensitive information in lesson notes or
          messaging, we recommend you avoid doing so. We will safeguard it as
          much as practical, but we do not require it for our services.
        </p>
      </section>

      {/* Section 6: Cookies & Tracking */}
      <section className="mt-10">
        <h2 className="text-2xl font-bold mb-4">
          6. COOKIES & TRACKING TECHNOLOGIES
        </h2>

        <div className="space-y-4">
          <h3 className="font-bold text-lg">6A. What Cookies Do We Use?</h3>
          <p className="text-sm text-gray-700">
            A-Class uses <strong>essential cookies only</strong>. We do NOT use
            tracking pixels, advertising cookies, or user behavior monitoring.
          </p>

          <table className="w-full border-collapse my-4 text-sm">
            <thead>
              <tr className="bg-gray-200">
                <th className="border p-2 text-left">Cookie Name</th>
                <th className="border p-2 text-left">Type</th>
                <th className="border p-2 text-left">Duration</th>
                <th className="border p-2 text-left">Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border p-2">sb-access-token</td>
                <td className="border p-2">Authentication</td>
                <td className="border p-2">Session</td>
                <td className="border p-2">
                  Keeps you logged in to your account
                </td>
              </tr>
              <tr className="bg-gray-50">
                <td className="border p-2">sb-refresh-token</td>
                <td className="border p-2">Authentication</td>
                <td className="border p-2">7-30 days</td>
                <td className="border p-2">
                  Allows you to stay logged in longer
                </td>
              </tr>
              <tr>
                <td className="border p-2">Session cookies</td>
                <td className="border p-2">Authentication</td>
                <td className="border p-2">Until logout</td>
                <td className="border p-2">Maintains your active session</td>
              </tr>
            </tbody>
          </table>

          <h3 className="font-bold text-lg mt-6">
            6B. Do We Use Google Analytics?
          </h3>
          <p className="text-sm text-gray-700">
            <strong>No.</strong> A-Class does NOT currently use Google
            Analytics, Facebook Pixel, or other third-party tracking/analytics
            tools. We do not monitor user browsing patterns across the internet.
          </p>

          <h3 className="font-bold text-lg mt-6">6C. Managing Cookies</h3>
          <p className="text-sm text-gray-700">
            Most browsers allow you to refuse cookies or alert you when they are
            being sent. However, refusing authentication cookies will prevent
            you from using your A-Class account. You do not need to do anything
            to accept our essential cookies — they are necessary for the
            platform to function.
          </p>

          <h3 className="font-bold text-lg mt-6">6D. Future Changes</h3>
          <p className="text-sm text-gray-700">
            If we implement analytics or other tracking in the future, we will:
          </p>
          <ol className="list-decimal list-inside space-y-1 ml-4">
            <li>Update this privacy policy first</li>
            <li>
              Display a clear cookie banner requesting your explicit consent
            </li>
            <li>Allow you to opt out easily</li>
          </ol>
        </div>
      </section>

      {/* Section 7: How We Share Information */}
      <section className="mt-10">
        <h2 className="text-2xl font-bold mb-4">
          7. WITH WHOM DO WE SHARE YOUR INFORMATION?
        </h2>

        <p className="mb-4">
          <strong>In Short:</strong> We share your information only with
          third-party "Operators" who process data on our behalf under strict
          contracts. We never sell your data to marketing companies.
        </p>

        <h3 className="font-bold text-lg mb-4">
          7A. Third-Party Service Providers (Operators under POPIA)
        </h3>

        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-blue-100">
              <th className="border p-2 text-left">Service Provider</th>
              <th className="border p-2 text-left">What They Do</th>
              <th className="border p-2 text-left">Data Accessed</th>
              <th className="border p-2 text-left">Why</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2 font-semibold">Supabase</td>
              <td className="border p-2">Database hosting & authentication</td>
              <td className="border p-2">All personal data (encrypted)</td>
              <td className="border p-2">
                Store records securely; manage login
              </td>
            </tr>
            <tr className="bg-gray-50">
              <td className="border p-2 font-semibold">Tradesafe</td>
              <td className="border p-2">Payment processing</td>
              <td className="border p-2">
                Transaction amounts only (no banking details shared directly)
              </td>
              <td className="border p-2">
                Process parent payments; pay tutors securely
              </td>
            </tr>
            <tr>
              <td className="border p-2 font-semibold">Resend</td>
              <td className="border p-2">Email delivery</td>
              <td className="border p-2">
                Email address, lesson confirmation text only
              </td>
              <td className="border p-2">
                Send lesson reminders, password resets, important notices
              </td>
            </tr>
          </tbody>
        </table>

        <p className="text-sm mt-4">
          <strong>Note:</strong> These third parties are contracted as
          "Operators" under POPIA. They are prohibited from using your data for
          their own purposes and must follow our instructions on how to handle
          it.
        </p>

        <h3 className="font-bold text-lg mt-6 mb-4">
          7B. When We May Disclose Data
        </h3>

        <div className="space-y-3">
          <div className="border-l-4 border-blue-500 pl-4">
            <p className="font-semibold">As Required by Law</p>
            <p className="text-sm">
              We may disclose your data if required by government agencies, tax
              authorities (SARS), or courts. We will attempt to notify you
              unless legally prohibited.
            </p>
          </div>

          <div className="border-l-4 border-blue-500 pl-4">
            <p className="font-semibold">To Protect Rights & Safety</p>
            <p className="text-sm">
              We may share information to prevent fraud, enforce our Terms of
              Use, or protect the safety of users.
            </p>
          </div>

          <div className="border-l-4 border-blue-500 pl-4">
            <p className="font-semibold">Business Transfers</p>
            <p className="text-sm">
              If A-Class is sold, merged, or acquired, your data may transfer to
              the new owner (subject to this privacy policy).
            </p>
          </div>

          <div className="border-l-4 border-blue-500 pl-4">
            <p className="font-semibold">We Never Do This:</p>
            <p className="text-sm">
              ❌ Sell your personal information to marketing companies ❌ Share
              student data with tutors for non-lesson purposes ❌ Use your data
              for advertising without consent
            </p>
          </div>
        </div>
      </section>

      {/* Section 8: International Transfers */}
      <section className="mt-10">
        <h2 className="text-2xl font-bold mb-4">
          8. DO WE TRANSFER DATA ACROSS BORDERS?
        </h2>

        <p className="mb-4">
          <strong>In Short:</strong> Some of your data is processed outside
          South Africa, primarily by Supabase (database hosting). POPIA
          restricts this unless adequate safeguards are in place.
        </p>

        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
          <p className="font-semibold text-sm mb-2">⚠️ Important Notice:</p>
          <p className="text-sm">
            Your personal information may be transferred to, stored in, and
            processed in the United States and other countries where our service
            providers operate. These countries may not have the same data
            protection standards as South Africa.
          </p>
        </div>

        <h3 className="font-bold text-lg mb-4">8A. Where Data Goes</h3>

        <ul className="list-disc list-inside space-y-2 ml-4 text-sm">
          <li>
            <strong>Supabase (Database):</strong> Likely US-hosted
            infrastructure
          </li>
          <li>
            <strong>Tradesafe (Payments):</strong> Likely South Africa-based
          </li>
          <li>
            <strong>Resend (Email):</strong> Cloud-based, possibly US or EU
          </li>
        </ul>

        <h3 className="font-bold text-lg mt-6 mb-2">8B. How We Protect It</h3>

        <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
          <li>Encrypted during transmission (SSL/TLS)</li>
          <li>
            Encrypted at rest in databases (zero-knowledge encryption where
            possible)
          </li>
          <li>
            Contractual Data Processing Agreements requiring POPIA-equivalent
            safeguards
          </li>
          <li>
            Restricted access — only A-Class personnel and contracted processors
            can view data
          </li>
        </ul>

        <p className="mt-4 text-sm">
          By using our Platform, you consent to the transfer of your data
          outside South Africa as described here. If you object, please contact
          us before signing up.
        </p>
      </section>

      {/* Section 9: How Long We Keep Data */}
      <section className="mt-10">
        <h2 className="text-2xl font-bold mb-4">
          9. HOW LONG DO WE KEEP YOUR INFORMATION?
        </h2>

        <p className="mb-4">
          <strong>In Short:</strong> We keep data only as long as necessary for
          our purposes. When no longer needed, we securely delete it.
        </p>

        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-gray-200">
              <th className="border p-2 text-left">Data Category</th>
              <th className="border p-2 text-left">Retention Period</th>
              <th className="border p-2 text-left">Reason</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">Active Account Data</td>
              <td className="border p-2">Until account deleted</td>
              <td className="border p-2">Service delivery</td>
            </tr>
            <tr className="bg-gray-50">
              <td className="border p-2">Inactive Accounts</td>
              <td className="border p-2">2 years after last login</td>
              <td className="border p-2">Potential reactivation</td>
            </tr>
            <tr>
              <td className="border p-2">Payment Records (parent & tutor)</td>
              <td className="border p-2">7 years</td>
              <td className="border p-2">Tax compliance (SARS requirement)</td>
            </tr>
            <tr className="bg-gray-50">
              <td className="border p-2">Lesson Records</td>
              <td className="border p-2">5 years after completion</td>
              <td className="border p-2">Dispute resolution, audit trail</td>
            </tr>
            <tr>
              <td className="border p-2">Login Activity / Audit Logs</td>
              <td className="border p-2">6-12 months</td>
              <td className="border p-2">Security & fraud prevention</td>
            </tr>
            <tr className="bg-gray-50">
              <td className="border p-2">Marketing Opt-Out Records</td>
              <td className="border p-2">Indefinitely</td>
              <td className="border p-2">
                Ensure we never email you again after opting out
              </td>
            </tr>
          </tbody>
        </table>

        <h3 className="font-bold text-lg mt-6 mb-3">
          9A. What Happens When We Delete Data?
        </h3>

        <p className="text-sm">We securely delete your data by:</p>
        <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
          <li>Permanently removing it from active databases</li>
          <li>
            Ensuring backups containing old data are eventually overwritten
          </li>
          <li>Requiring third parties to delete their copies</li>
        </ul>

        <p className="text-sm mt-4">
          <strong>Exception:</strong> We retain financial records for 7 years as
          required by South African tax law (SARS). These may be accessed by tax
          authorities.
        </p>
      </section>

      {/* Section 10: Security */}
      <section className="mt-10">
        <h2 className="text-2xl font-bold mb-4">
          10. HOW DO WE KEEP YOUR INFORMATION SAFE?
        </h2>

        <p className="mb-4">
          <strong>In Short:</strong> We implement industry-standard technical
          and organizational safeguards. However, no system is 100% secure.
        </p>

        <h3 className="font-bold text-lg mb-3">10A. Technical Safeguards</h3>

        <div className="space-y-2 text-sm">
          <div className="flex items-start">
            <span className="text-green-600 font-bold mr-2">✓</span>
            <p>
              <strong>HTTPS Encryption:</strong> All data transmitted over the
              internet is encrypted (SSL/TLS)
            </p>
          </div>
          <div className="flex items-start">
            <span className="text-green-600 font-bold mr-2">✓</span>
            <p>
              <strong>Password Security:</strong> Passwords are hashed
              (bcryptjs) and never stored as plain text
            </p>
          </div>
          <div className="flex items-start">
            <span className="text-green-600 font-bold mr-2">✓</span>
            <p>
              <strong>Database Encryption:</strong> Data at rest encrypted via
              Supabase
            </p>
          </div>
          <div className="flex items-start">
            <span className="text-green-600 font-bold mr-2">✓</span>
            <p>
              <strong>Input Validation:</strong> All form data validated and
              sanitized before storage
            </p>
          </div>
          <div className="flex items-start">
            <span className="text-green-600 font-bold mr-2">✓</span>
            <p>
              <strong>Session Security:</strong> Authentication tokens are
              httpOnly (cannot be accessed by JavaScript)
            </p>
          </div>
        </div>

        <h3 className="font-bold text-lg mt-6 mb-3">
          10B. Organizational Safeguards
        </h3>

        <div className="space-y-2 text-sm">
          <div className="flex items-start">
            <span className="text-green-600 font-bold mr-2">✓</span>
            <p>
              <strong>Access Controls:</strong> Only authorized staff can access
              personal data
            </p>
          </div>
          <div className="flex items-start">
            <span className="text-green-600 font-bold mr-2">✓</span>
            <p>
              <strong>Audit Logging:</strong> All data access is logged and
              monitored
            </p>
          </div>
          <div className="flex items-start">
            <span className="text-green-600 font-bold mr-2">✓</span>
            <p>
              <strong>Third-Party Contracts:</strong> All processors bound by
              Data Processing Agreements
            </p>
          </div>
          <div className="flex items-start">
            <span className="text-green-600 font-bold mr-2">✓</span>
            <p>
              <strong>Incident Response:</strong> We have procedures to respond
              to and report data breaches
            </p>
          </div>
        </div>

        <div className="bg-red-50 border-l-4 border-red-400 p-4 mt-6">
          <p className="font-semibold text-sm mb-2">⚠️ Important Disclaimer:</p>
          <p className="text-sm">
            Despite our security measures, no electronic transmission or storage
            system is completely secure. We cannot guarantee your information
            will never be compromised. You use our Platform at your own risk. We
            are not responsible for unauthorized third-party breaches, although
            we will notify you promptly if your data is compromised.
          </p>
        </div>
      </section>

      {/* Section 11: Children & Minors */}
      <section className="mt-10">
        <h2 className="text-2xl font-bold mb-4">
          11. PROCESSING INFORMATION FROM MINORS (POPIA Section 8)
        </h2>

        <p className="mb-4">
          <strong>In Short:</strong> A-Class processes information from minors
          (children under 18). We do this only with parental/guardian consent
          and implement special protections.
        </p>

        <h3 className="font-bold text-lg mb-3">11A. How It Works</h3>

        <ol className="list-decimal list-inside space-y-2 ml-4 text-sm">
          <li>
            <strong>Account Ownership:</strong> Parent/guardian creates the
            student account. The parent is the "data subject" for consent
            purposes.
          </li>
          <li>
            <strong>Parental Consent:</strong> By creating a student account,
            you (the parent) consent to us collecting and processing that
            child's personal information as described in this policy.
          </li>
          <li>
            <strong>Data Control:</strong> Only the parent can edit, download,
            or delete student information.
          </li>
          <li>
            <strong>Communications:</strong> Lesson notifications and updates
            are sent to the parent email address (not directly to the child).
          </li>
        </ol>

        <h3 className="font-bold text-lg mt-6 mb-3">11B. Parental Rights</h3>

        <p className="text-sm mb-3">
          As a parent/guardian, you have the right to:
        </p>

        <ul className="list-disc list-inside space-y-2 ml-4 text-sm">
          <li>
            <strong>Access:</strong> Review all personal information we hold
            about your child
          </li>
          <li>
            <strong>Correct:</strong> Request updates to inaccurate information
          </li>
          <li>
            <strong>Delete:</strong> Request deletion of your child's account
            and all associated data (except financial records retained 7 years
            for tax compliance)
          </li>
          <li>
            <strong>Withdraw Consent:</strong> You can withdraw your consent to
            process your child's data at any time by requesting account deletion
          </li>
          <li>
            <strong>Complain:</strong> Lodge a complaint with the Information
            Regulator if you believe your child's rights are violated
          </li>
        </ul>

        <h3 className="font-bold text-lg mt-6 mb-3">11C. Protecting Minors</h3>

        <div className="space-y-2 text-sm">
          <p className="font-semibold">
            A-Class takes extra care to protect children:
          </p>
          <ul className="list-disc list-inside space-y-1 ml-4">
            <li>
              We do not collect health, biometric, or behavioral prediction data
              from children
            </li>
            <li>
              We do not use children's data for marketing or algorithmic
              recommendations
            </li>
            <li>
              We do not share children's data with unrelated third parties
            </li>
            <li>
              Student data is only shared with assigned tutors for lesson
              coordination
            </li>
            <li>
              Access to student data is restricted to authorized A-Class staff
              only
            </li>
          </ul>
        </div>

        <h3 className="font-bold text-lg mt-6 mb-3">
          11D. If You Believe We Violate a Child's Rights
        </h3>

        <p className="text-sm">
          If you believe A-Class is processing your child's data in violation of
          POPIA, you can:
        </p>
        <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
          <li>
            Contact us at{" "}
            <a
              href="mailto:admin@a-class-tutoring.co.za"
              className="text-blue-500 hover:underline"
            >
              admin@a-class-tutoring.co.za
            </a>
          </li>
          <li>
            Lodge a formal complaint with the Information Regulator (see Section
            16)
          </li>
        </ul>
      </section>

      {/* Section 12: Your POPIA Rights */}
      <section className="mt-10">
        <h2 className="text-2xl font-bold mb-4">12. YOUR RIGHTS UNDER POPIA</h2>

        <p className="mb-4">
          <strong>In Short:</strong> POPIA grants you several rights regarding
          your personal information. You can exercise them by contacting us.
        </p>

        <h3 className="font-bold text-lg mb-3">
          12A. Right of Access (POPIA Section 23)
        </h3>

        <p className="text-sm mb-2">
          <strong>You can request:</strong> A copy of all personal information
          we hold about you, how it is processed, and who has access to it.
        </p>
        <p className="text-sm">
          <strong>How to request:</strong> Contact us at{" "}
          <a
            href="mailto:admin@a-class-tutoring.co.za"
            className="text-blue-500 hover:underline"
          >
            admin@a-class-tutoring.co.za
          </a>{" "}
          or visit your Account Details page to download a copy of your profile
          data.
        </p>
        <p className="text-sm">
          <strong>Response time:</strong> Within 30 business days.
        </p>

        <h3 className="font-bold text-lg mt-4 mb-3">
          12B. Right to Correction (POPIA Section 24(2)(a))
        </h3>

        <p className="text-sm mb-2">
          <strong>You can request:</strong> Correction of inaccurate or
          incomplete personal information.
        </p>
        <p className="text-sm">
          <strong>How to request:</strong> Log in and update your profile, or
          contact us with details of inaccuracies.
        </p>
        <p className="text-sm">
          <strong>Response time:</strong> Within 30 business days.
        </p>

        <h3 className="font-bold text-lg mt-4 mb-3">
          12C. Right to Deletion (POPIA Section 24(2)(b))
        </h3>

        <p className="text-sm mb-2">
          <strong>You can request:</strong> Deletion of your personal
          information (also called "Right to be Forgotten").
        </p>
        <p className="text-sm">
          <strong>How to request:</strong> Contact us at{" "}
          <a
            href="mailto:admin@a-class-tutoring.co.za"
            className="text-blue-500 hover:underline"
          >
            admin@a-class-tutoring.co.za
          </a>{" "}
          with "Delete My Account" in the subject.
        </p>
        <p className="text-sm">
          <strong>Important exceptions:</strong>
        </p>
        <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
          <li>
            We must retain financial records for 7 years (SARS tax compliance)
          </li>
          <li>
            We may retain data needed for legal disputes or fraud prevention
          </li>
          <li>Deleted data may exist in backups for limited time</li>
        </ul>

        <h3 className="font-bold text-lg mt-4 mb-3">
          12D. Right to Withdraw Consent (POPIA Section 24(2)(d))
        </h3>

        <p className="text-sm mb-2">
          <strong>You can:</strong> Withdraw your consent to processing at any
          time.
        </p>
        <p className="text-sm">
          <strong>How to withdraw:</strong> Delete your account or email us at{" "}
          <a
            href="mailto:admin@a-class-tutoring.co.za"
            className="text-blue-500 hover:underline"
          >
            admin@a-class-tutoring.co.za
          </a>
          .
        </p>
        <p className="text-sm">
          <strong>Effect:</strong> We will cease processing new data, but may
          still retain historical data for compliance purposes.
        </p>

        <h3 className="font-bold text-lg mt-4 mb-3">
          12E. Right to Object (POPIA Section 24(2)(c))
        </h3>

        <p className="text-sm mb-2">
          <strong>You can:</strong> Object to processing of your data on grounds
          of your interests, beliefs, or preferences.
        </p>
        <p className="text-sm">
          <strong>Example:</strong> If we process your data for marketing
          purposes and you want to opt out.
        </p>
        <p className="text-sm">
          <strong>How to object:</strong> Email{" "}
          <a
            href="mailto:admin@a-class-tutoring.co.za"
            className="text-blue-500 hover:underline"
          >
            admin@a-class-tutoring.co.za
          </a>{" "}
          with "Objection to Processing" in the subject.
        </p>

        <h3 className="font-bold text-lg mt-4 mb-3">
          12F. Right to Lodge a Complaint
        </h3>

        <p className="text-sm">
          If you believe A-Class has violated your POPIA rights, you can lodge a
          complaint with the Information Regulator (see Section 16 for contact
          information).
        </p>
      </section>

      {/* Section 13: Data Breach Notification */}
      <section className="mt-10">
        <h2 className="text-2xl font-bold mb-4">
          13. DATA BREACH NOTIFICATION (POPIA Section 22)
        </h2>

        <p className="mb-4">
          <strong>In Short:</strong> If your personal information is
          compromised, we will notify you and the Information Regulator.
        </p>

        <h3 className="font-bold text-lg mb-3">
          13A. What Happens If There's a Breach?
        </h3>

        <ol className="list-decimal list-inside space-y-2 ml-4 text-sm">
          <li>
            <strong>Immediate Response:</strong> We isolate affected systems,
            investigate the breach, and assess the risk to you.
          </li>
          <li>
            <strong>Notification to You:</strong> If the breach is likely to
            adversely affect your privacy, we will email you within 30 business
            days with:
            <ul className="list-disc list-inside space-y-1 ml-6 mt-1">
              <li>What data was compromised</li>
              <li>When it happened</li>
              <li>What you should do to protect yourself</li>
              <li>Our contact information</li>
            </ul>
          </li>
          <li>
            <strong>Notification to Regulator:</strong> We will notify the
            Information Regulator within 30 days if required by law.
          </li>
          <li>
            <strong>Documentation:</strong> We maintain records of all breaches
            for regulatory review.
          </li>
        </ol>

        <h3 className="font-bold text-lg mt-6 mb-3">13B. What You Should Do</h3>

        <p className="text-sm mb-2">
          If you receive a breach notification from us:
        </p>
        <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
          <li>Change your A-Class password immediately</li>
          <li>
            Monitor your bank account for unauthorized transactions (if payment
            data was compromised)
          </li>
          <li>
            Report any suspicious activity to us and your bank immediately
          </li>
          <li>
            Check your email account if your email was compromised (reset
            password)
          </li>
        </ul>
      </section>

      {/* Section 14: Information Regulator Contact */}
      <section className="mt-10">
        <h2 className="text-2xl font-bold mb-4">
          14. INFORMATION REGULATOR (POPIA ENFORCEMENT)
        </h2>

        <p className="mb-4">
          <strong>In Short:</strong> South Africa's Information Regulator is the
          independent authority that enforces POPIA. You can lodge complaints if
          you believe your rights are violated.
        </p>

        <h3 className="font-bold text-lg mb-3">
          14A. Information Regulator Contact
        </h3>

        <div className="bg-gray-50 border p-4 space-y-2 text-sm">
          <p>
            <strong>Name:</strong> The Information Regulator (South Africa)
          </p>
          <p>
            <strong>General Enquiries:</strong>{" "}
            <a
              href="mailto:enquiries@inforegulator.org.za"
              className="text-blue-500 hover:underline"
            >
              enquiries@inforegulator.org.za
            </a>
          </p>
          <p>
            <strong>POPIA Complaints:</strong>{" "}
            <a
              href="mailto:POPIAComplaints@inforegulator.org.za"
              className="text-blue-500 hover:underline"
            >
              POPIAComplaints@inforegulator.org.za
            </a>
          </p>
          <p>
            <strong>Postal Address:</strong> Information Regulator, Deloitte &
            Touche Building, The Woodlands, Woodlands Drive, Woodmead, Sandton,
            2191
          </p>
          <p>
            <strong>Website:</strong>{" "}
            <a
              href="https://www.inforegulator.org.za"
              className="text-blue-500 hover:underline"
            >
              www.inforegulator.org.za
            </a>
          </p>
        </div>

        <h3 className="font-bold text-lg mt-6 mb-3">
          14B. How to Lodge a Complaint
        </h3>

        <ol className="list-decimal list-inside space-y-2 ml-4 text-sm">
          <li>
            <strong>Write a complaint letter</strong> describing:
            <ul className="list-disc list-inside space-y-1 ml-6 mt-1">
              <li>Your name and A-Class account details</li>
              <li>What data was mishandled</li>
              <li>How A-Class violated your rights</li>
              <li>What remedy you seek</li>
            </ul>
          </li>
          <li>
            <strong>Send to:</strong> POPIAComplaints@inforegulator.org.za
          </li>
          <li>
            <strong>Or mail to:</strong> The Regulator's postal address (above)
          </li>
          <li>
            <strong>Keep copies</strong> for your records
          </li>
        </ol>

        <p className="text-sm mt-4">
          <strong>Note:</strong> The Information Regulator is independent and
          has the power to investigate your complaint, impose fines, and require
          us to change our practices.
        </p>
      </section>

      {/* Section 15: Policy Changes */}
      <section className="mt-10">
        <h2 className="text-2xl font-bold mb-4">
          15. CHANGES TO THIS PRIVACY POLICY
        </h2>

        <p className="mb-4">
          <strong>In Short:</strong> We may update this policy as needed. We
          will notify you of material changes.
        </p>

        <div className="space-y-4 text-sm">
          <p>A-Class may revise this Privacy Policy to reflect:</p>
          <ul className="list-disc list-inside space-y-1 ml-4">
            <li>Changes to our practices</li>
            <li>New POPIA guidance from the Information Regulator</li>
            <li>Legal or regulatory requirements</li>
            <li>New features or technologies</li>
          </ul>

          <p>
            <strong>How we notify you:</strong>
          </p>
          <ul className="list-disc list-inside space-y-1 ml-4">
            <li>
              Non-material changes: Updated version published here with new
              "Last Updated" date
            </li>
            <li>
              Material changes: Email notification to your registered email
              address
            </li>
            <li>
              Your continued use of A-Class after changes means you accept the
              new policy
            </li>
          </ul>

          <p>
            <strong>Check back regularly</strong> to stay informed of our
            practices.
          </p>
        </div>
      </section>

      {/* Section 16: Contact Us */}
      <section className="mt-10 mb-10">
        <h2 className="text-2xl font-bold mb-4">
          16. HOW TO CONTACT US ABOUT THIS POLICY
        </h2>

        <p className="mb-6 text-sm">
          If you have questions, concerns, or requests regarding this Privacy
          Policy or your personal information, please contact us:
        </p>

        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 space-y-2 text-sm">
          <p>
            <strong>Email:</strong>{" "}
            <a
              href="mailto:admin@a-class-tutoring.co.za"
              className="text-blue-500 hover:underline"
            >
              admin@a-class-tutoring.co.za
            </a>
          </p>
          <p>
            <strong>Subject Line:</strong> Write "Privacy Question," "Data
            Access Request," "Account Deletion," or "Complaint" as appropriate
          </p>
          <p>
            <strong>Response Time:</strong> We aim to acknowledge your request
            within 5 business days and respond fully within 30 business days.
          </p>
        </div>

        <h3 className="font-bold text-lg mt-6 mb-3">
          16A. Data Access & Deletion Requests
        </h3>

        <p className="text-sm">
          For requests to access, correct, or delete your personal information,
          please email us with:
        </p>
        <ul className="list-disc list-inside space-y-1 ml-4 text-sm">
          <li>Your full name and email address</li>
          <li>Your A-Class account ID (if known)</li>
          <li>Clear description of your request</li>
          <li>
            Proof of identity (ID copy, if requesting on behalf of someone else)
          </li>
        </ul>

        <h3 className="font-bold text-lg mt-6 mb-3">
          16B. Complaints & Disputes
        </h3>

        <p className="text-sm mb-2">
          If you believe a-class has mishandled your data:
        </p>
        <ol className="list-decimal list-inside space-y-1 ml-4 text-sm">
          <li>
            <strong>Contact us first</strong> — we may resolve it quickly
          </li>
          <li>
            <strong>If unsatisfied,</strong> lodge a complaint with the
            Information Regulator (Section 14)
          </li>
        </ol>
      </section>

      {/* Final Section: Acknowledgment */}
      <div className="mt-10 pt-6 border-t-2 border-gray-300">
        <p className="text-sm text-center text-gray-600 mb-6">
          <strong>🔒 Your privacy matters to us.</strong> This policy reflects
          our commitment to protecting your personal information in compliance
          with POPIA and best practices.
        </p>
        <p className="text-xs text-center text-gray-500">
          Privacy Policy Last Updated: February 2025 | POPIA Compliant |
          Republic of South Africa
        </p>
      </div>
    </div>
  );
};

export default POPIAPrivacyPolicy;
