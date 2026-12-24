import Link from 'next/link';
import { consultantConfig } from '@/config/consultant';

export default function PrivacyPage() {
  return (
    <main className="privacy-page">
      <Link href="/property-enquiry">← Back to {consultantConfig.organization}</Link>
      <h1>Privacy Notice</h1>
      <p>
        <strong>
          Draft notice — review with your company/legal adviser before
          publishing.
        </strong>
      </p>
      <p>
        {consultantConfig.organization} (consultant portal:{' '}
        {consultantConfig.name} at {consultantConfig.domain}) collects the
        information you submit through this property enquiry page to respond to
        your request and provide details about suitable property options.
      </p>
      <h2>Information we collect</h2>
      <p>
        Depending on the fields you complete, this may include your name, phone
        number, email address, selected property preferences, budget range,
        buying purpose, message, enquiry timestamp and limited campaign
        attribution information such as the page or campaign that brought you
        here.
      </p>
      <h2>How we use your information</h2>
      <p>
        We use the submitted details to respond to your enquiry, route it to{' '}
        {consultantConfig.name} and the relevant {consultantConfig.organization}{' '}
        property team, maintain enquiry records and understand which pages
        generate enquiries. Submitted lead details may be recorded in our
        enquiry spreadsheet and forwarded to our customer relationship
        management provider, Wylto CRM, for these purposes.
      </p>
      <h2>Sharing and retention</h2>
      <p>
        Access should be limited to staff and service providers who need the
        information to handle your enquiry. The company should establish a
        retention period and delete or anonymise information when it is no
        longer needed, subject to applicable legal requirements.
      </p>
      <h2>Your choices</h2>
      <p>
        Submitting the form is voluntary. Do not submit sensitive personal or
        financial information. For questions, access requests, correction or
        deletion requests, contact {consultantConfig.organization} using its
        officially approved contact details.
      </p>
      <h2>Contact and updates</h2>
      <p>
        Before launch, add the correct legal entity name, privacy contact email
        or phone, applicable retention policy, and any additional notices
        required under applicable law. Update this notice if the data use or
        service providers change.
      </p>
    </main>
  );
}
