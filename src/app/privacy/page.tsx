import { Metadata } from 'next'
import Link from 'next/link'
import { formatDate } from '@/lib/utils'
import { ChevronLeft } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy policy for Oscar\'s Mechanical Engineering Portfolio',
}

export default function PrivacyPage() {
  const lastUpdated = '2024-12-01'

  return (
    <main className="min-h-screen pt-32 pb-16">
      <div className="container-custom max-w-3xl">
        <Link href="/" className="inline-flex items-center gap-2 text-qut-blue-600 dark:text-qut-blue-400 hover:underline mb-8">
          <ChevronLeft className="w-5 h-5" />
          Back to Portfolio
        </Link>

        <header className="mb-12">
          <h1 className="text-display-lg font-display font-bold tracking-tight text-qut-neutral-950 dark:text-white mb-4">
            Privacy Policy
          </h1>
          <p className="text-qut-neutral-600 dark:text-qut-neutral-400">
            Last updated: {formatDate(lastUpdated)}
          </p>
        </header>

        <article className="prose prose-lg dark:prose-invert max-w-none space-y-8">
          <section>
            <h2>Overview</h2>
            <p>
              This privacy policy explains how personal information is collected, used, and protected
              when you visit this portfolio website (<code>oscar-portfolio.vercel.app</code>) or submit
              the contact form.
            </p>
          </section>

          <section>
            <h2>Information We Collect</h2>
            <h3>Contact Form Data</h3>
            <p>When you submit the contact form, we collect:</p>
            <ul>
              <li>Name</li>
              <li>Email address</li>
              <li>Subject selection</li>
              <li>Message content</li>
            </ul>
            <p>This data is sent directly to my email and is not stored in any database on this website.</p>

            <h3>Analytics & Usage Data</h3>
            <p>This site uses <strong>no third-party analytics</strong> (no Google Analytics, no tracking pixels, no cookies for analytics).
            Vercel provides basic aggregated metrics (page views, bandwidth) that cannot identify individual visitors.</p>
          </section>

          <section>
            <h2>How We Use Your Information</h2>
            <p>Contact form submissions are used solely to:</p>
            <ul>
              <li>Respond to your inquiry</li>
              <li>Evaluate collaboration or employment opportunities</li>
              <li>Improve the portfolio content based on common questions</li>
            </ul>
            <p>Your information is <strong>never sold, rented, or shared</strong> with third parties for marketing purposes.</p>
          </section>

          <section>
            <h2>Data Storage & Security</h2>
            <ul>
              <li>Contact form data is transmitted via HTTPS to a serverless function</li>
              <li>Email delivery uses a reputable transactional email service (e.g., Resend, SendGrid)</li>
              <li>No personal data is stored in this website's repository or build artifacts</li>
              <li>Email retention follows the email provider's standard policies</li>
            </ul>
          </section>

          <section>
            <h2>Cookies & Local Storage</h2>
            <p>This site uses <strong>no cookies</strong> and <strong>no localStorage/sessionStorage</strong> for tracking.</p>
            <p>The only client-side storage is a <code>theme</code> key in <code>localStorage</code> to remember your dark/light mode preference.
            This contains no personal information.</p>
          </section>

          <section>
            <h2>Third-Party Links</h2>
            <p>This portfolio contains links to external sites (GitHub, LinkedIn, email).
            This privacy policy does not apply to those sites — please review their policies separately.</p>
          </section>

          <section>
            <h2>Your Rights</h2>
            <p>You may request deletion of your contact form data by emailing <code>oscar.engineering@qut.edu.au</code>.
            I will process such requests within 30 days.</p>
          </section>

          <section>
            <h2>Changes to This Policy</h2>
            <p>Any updates will be posted on this page with a revised "Last updated" date.
            Continued use of the site after changes constitutes acceptance.</p>
          </section>

          <section>
            <h2>Contact</h2>
            <p>Questions about this policy? Email <a href="mailto:oscar.engineering@qut.edu.au">oscar.engineering@qut.edu.au</a>.</p>
          </section>
        </article>
      </div>
    </main>
  )
}