import { CheckCircle2, ShieldCheck, Sparkles, MessageCircle, Building2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { consultantConfig } from '@/config/consultant';
import EnquiryForm from './EnquiryForm';
import SiteHeader from './SiteHeader';

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function PropertyEnquiryPage({ searchParams }: Props) {
  const params = await searchParams;
  const selectedId = typeof params.property === 'string' ? params.property : '';
  const sourceParam = typeof params.utm_source === 'string' ? params.utm_source : '';
  const mediumParam = typeof params.utm_medium === 'string' ? params.utm_medium : '';
  const campaign = typeof params.utm_campaign === 'string' ? params.utm_campaign : '';
  const content = typeof params.utm_content === 'string' ? params.utm_content : '';
  const initialSource =
    sourceParam.toLowerCase() === 'instagram' || !sourceParam
      ? 'Instagram Organic'
      : 'Website';

  return (
    <main className="enquiry-page">
      <SiteHeader />

      <section className="lead-hero">
        <div className="hero-backdrop" aria-hidden="true" />
        <div className="lead-layout">
          <div className="lead-intro">
            <span className="eyebrow">
              <span className="eyebrow-dot" /> {consultantConfig.copy.eyebrow}
            </span>
            <h1>
              {consultantConfig.copy.heroLeadBefore}
              <em>{consultantConfig.copy.heroHighlightOne}</em>
              {consultantConfig.copy.heroLeadMiddle}
              <em>{consultantConfig.copy.heroHighlightTwo}</em>
            </h1>
            <p className="intro-copy">{consultantConfig.copy.heroDescription}</p>

            <div className="intro-points">
              <div className="intro-point">
                <span className="point-icon">
                  <Building2 size={18} />
                </span>
                <span>
                  <strong>Property options that fit</strong>
                  <small>Tell us your preferences and budget.</small>
                </span>
              </div>
              <div className="intro-point">
                <span className="point-icon">
                  <MessageCircle size={18} />
                </span>
                <span>
                  <strong>Personal Assistance</strong>
                  <small>Our team can contact you about your enquiry.</small>
                </span>
              </div>
              <div className="intro-point">
                <span className="point-icon">
                  <ShieldCheck size={18} />
                </span>
                <span>
                  <strong>Your details stay purposeful</strong>
                  <small>Used to respond to your property enquiry.</small>
                </span>
              </div>
            </div>

            <div className="brand-note">
              <Sparkles size={16} />
              <span>
                Thoughtful property guidance, from first enquiry to next steps.
              </span>
            </div>
          </div>

          <div className="form-card" id="enquiry-form">
            <div className="form-card-head">
              <div className="form-icon">
                <Building2 size={20} />
              </div>
              <div>
                <span className="form-kicker">START YOUR ENQUIRY</span>
                <h2>Tell us what you’re looking for</h2>
                <p>Complete the form and our team will get in touch.</p>
              </div>
            </div>
            <div className="form-progress">
              <span />
              <span />
              <span />
            </div>
            <EnquiryForm
              selectedPropertyId={selectedId}
              source={initialSource}
              utmSource={sourceParam}
              utmMedium={mediumParam}
              campaign={campaign}
              content={content}
            />
            <div className="form-secure">
              <ShieldCheck size={15} />
              <span>
                Your information is handled in line with our{' '}
                <Link href="/privacy" target="_blank" rel="noreferrer">
                  Privacy Notice
                </Link>
                .
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="reassurance-strip">
        <div>
          <CheckCircle2 size={18} />
          <span>
            <strong>Simple and straightforward</strong>
            <small>Just a few details to get started</small>
          </span>
        </div>
        <div>
          <CheckCircle2 size={18} />
          <span>
            <strong>Property-focused support</strong>
            <small>Share your needs with our team</small>
          </span>
        </div>
        <div>
          <CheckCircle2 size={18} />
          <span>
            <strong>Hyderabad opportunities</strong>
            <small>Explore residential and investment options</small>
          </span>
        </div>
      </section>

      <footer className="site-footer">
        <a
          className="footer-logo"
          href={consultantConfig.mainWebsiteUrl}
          aria-label={`${consultantConfig.organization} main website`}
        >
          <Image
            src={consultantConfig.logo.src}
            alt={consultantConfig.logo.alt}
            width={consultantConfig.logo.width}
            height={consultantConfig.logo.height}
          />
        </a>
        <span>
          &copy; {new Date().getFullYear()} {consultantConfig.organization}. All
          rights reserved.
        </span>
        <nav>
          <a
            href={consultantConfig.mainWebsiteUrl}
            target="_blank"
            rel="noreferrer"
          >
            Main website
          </a>
          <Link href="/privacy">Privacy notice</Link>
        </nav>
      </footer>
    </main>
  );
}
