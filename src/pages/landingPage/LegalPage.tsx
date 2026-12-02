import React, { useEffect, useMemo } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { useLandingCms } from '../../hooks/useLandingCms';
import { useGetPublicDocumentsQuery } from '../../redux/api/documentApi';
import Footer from '../../components/landingPage/Footer';
import SeoHead from '../../components/ui/SeoHead';
import { ArrowLeft, ShieldCheck, FileText, CheckCircle2 } from 'lucide-react';
import { renderMarkdownToHtml } from '../../utils/markdownRenderer';

export const LegalPage: React.FC = () => {
  const location = useLocation();
  const cms = useLandingCms();
  const { data: publicDocsResponse } = useGetPublicDocumentsQuery();
  const isTerms = location.pathname.includes('/terms');
  const isCookies = location.pathname.includes('/cookies');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  const publishedDocs = useMemo(() => publicDocsResponse?.data || [], [publicDocsResponse]);

  const matchedDoc = useMemo(() => {
    if (isTerms) {
      return (
        publishedDocs.find((d) => d.type === 'VENUE_TERMS') ||
        publishedDocs.find((d) => d.type === 'SUPPLIER_TERMS')
      );
    }
    if (isCookies) {
      return publishedDocs.find((d) => d.type === 'COOKIE_POLICY');
    }
    return publishedDocs.find((d) => d.type === 'PRIVACY_NOTICE');
  }, [publishedDocs, isTerms, isCookies]);

  const rawContent = matchedDoc?.content
    ? matchedDoc.content
    : isTerms
      ? cms?.legalDocs?.termsOfService || ''
      : isCookies
        ? cms?.legalDocs?.cookiePolicy || ''
        : cms?.legalDocs?.privacyPolicy || '';

  const title = matchedDoc?.title || (isTerms ? 'Terms of Service' : isCookies ? 'Cookie Policy' : 'Privacy Notice');
  const subtitle = isTerms
    ? 'Official wholesale marketplace terms and legal agreement between 22Veg, participating venues, and verified suppliers.'
    : isCookies
      ? 'How 22Veg uses essential cookies and similar technologies.'
      : 'How 22Veg Wholesale Ltd securely collects, manages, and protects corporate and individual data in compliance with UK GDPR.';

  const canonicalUrl = isTerms
    ? 'https://22veg.co.uk/terms'
    : isCookies
      ? 'https://22veg.co.uk/cookies'
      : 'https://22veg.co.uk/privacy';

  return (
    <div className="min-h-screen bg-[#F8FAF9] flex flex-col justify-between text-gray-900 font-sans">
      <SeoHead
        title={`${title} | Veneta 22Veg Wholesale`}
        description={subtitle}
        canonicalUrl={canonicalUrl}
        keywords={
          isTerms
            ? '22Veg terms of service, wholesale produce contract, UK venue agreement, supplier terms'
            : isCookies
              ? '22Veg cookie policy, UK GDPR cookies'
              : '22Veg privacy notice, UK GDPR produce data protection, wholesale privacy notice'
        }
      />

      {/* Brand Header */}
      <header className="w-full bg-[#013220] text-white py-5 px-6 sm:px-12 md:px-20 lg:px-28 border-b border-white/10 shadow-sm">
        <div className="max-w-[1400px] mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <span className="text-2xl font-bold font-serif tracking-tight text-white group-hover:text-emerald-300 transition-colors">
              22Veg
            </span>
            <span className="text-xs bg-white/15 px-2.5 py-0.5 rounded-full text-emerald-200 border border-white/10 hidden sm:inline-block">
              Wholesale Exchange
            </span>
          </Link>

          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-bold text-white/90 hover:text-white bg-white/10 hover:bg-white/20 px-3.5 py-2 rounded-xl transition-all"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      {/* Page Hero Banner */}
      <section className="bg-white border-b border-gray-200/80 py-10 sm:py-14 px-6 sm:px-12">
        <div className="max-w-4xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-900 border border-emerald-200/60">
            {isTerms ? <FileText className="w-3.5 h-3.5 text-[#013220]" /> : <ShieldCheck className="w-3.5 h-3.5 text-[#013220]" />}
            <span>UK Regulatory Compliance</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-[#013220] tracking-tight">
            {title}
          </h1>

          <p className="text-sm sm:text-base text-gray-600 max-w-2xl leading-relaxed">
            {subtitle}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-medium text-gray-500">
            <span className="inline-flex items-center gap-1.5 text-emerald-700 font-bold">
              <CheckCircle2 className="w-4 h-4" />
              {matchedDoc ? `Published Version ${matchedDoc.version}` : 'Verified & Live Synchronized'}
            </span>
            <span>•</span>
            <span>Registered in England &amp; Wales</span>
          </div>
        </div>
      </section>

      {/* Document Content */}
      <main className="max-w-4xl mx-auto w-full px-6 sm:px-12 py-12 flex-1">
        <div className="bg-white rounded-3xl border border-gray-200/90 shadow-sm p-8 sm:p-12">
          <article
            className="prose prose-emerald max-w-none text-gray-800"
            dangerouslySetInnerHTML={{ __html: renderMarkdownToHtml(rawContent) }}
          />
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default LegalPage;
