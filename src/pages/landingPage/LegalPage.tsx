import React, { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { useLandingCms } from '../../hooks/useLandingCms';
import Footer from '../../components/landingPage/Footer';
import SeoHead from '../../components/ui/SeoHead';
import { ArrowLeft, ShieldCheck, FileText, CheckCircle2 } from 'lucide-react';

// Parse Markdown tables into responsive styled HTML tables
function parseMarkdownTables(text: string): string {
  const tableRegex = /((?:\|[^\n]+\|\r?\n)+)/g;
  return text.replace(tableRegex, (match) => {
    const lines = match.trim().split(/\r?\n/).filter((line) => line.trim().startsWith('|'));
    if (lines.length < 2) return match;

    const isSeparator = (line: string) => /^\|(?:\s*:?-+:?\s*\|)+$/.test(line.trim());
    const hasSeparator = isSeparator(lines[1]);

    let html = '<div class="overflow-x-auto my-6 rounded-2xl border border-gray-200/90 shadow-sm"><table class="w-full text-sm text-left text-gray-700 border-collapse bg-white">';

    const headerCols = lines[0].split('|').slice(1, -1).map((c) => c.trim());
    html += '<thead class="bg-gray-100/90 text-[#013220] font-black uppercase text-xs tracking-wider border-b border-gray-200"><tr>';
    for (const col of headerCols) {
      html += `<th class="px-5 py-3.5 border-r last:border-r-0 border-gray-200">${col}</th>`;
    }
    html += '</tr></thead><tbody class="divide-y divide-gray-100">';

    const bodyRows = hasSeparator ? lines.slice(2) : lines.slice(1);
    for (const row of bodyRows) {
      const cells = row.split('|').slice(1, -1).map((c) => c.trim());
      html += '<tr class="hover:bg-emerald-50/40 transition-colors">';
      for (const cell of cells) {
        html += `<td class="px-5 py-3 border-r last:border-r-0 border-gray-100">${cell}</td>`;
      }
      html += '</tr>';
    }

    html += '</tbody></table></div>';
    return html;
  });
}

function renderMarkdownToHtml(markdown: string): string {
  if (!markdown) return '<p class="text-gray-500">Document loading or not configured yet.</p>';

  // Process tables
  let formatted = parseMarkdownTables(markdown);

  // Images: ![alt](url)
  formatted = formatted.replace(
    /!\[([^\]]*)\]\(([^)]+)\)/g,
    '<div class="my-6 text-center"><img src="$2" alt="$1" class="max-w-full mx-auto rounded-2xl border border-gray-200 shadow-sm max-h-96 object-cover" loading="lazy"/><span class="block text-xs text-gray-500 mt-2 italic">$1</span></div>'
  );

  // Links: [text](url)
  formatted = formatted.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-emerald-700 font-bold underline hover:text-[#013220] transition-colors inline-flex items-center gap-0.5">$1 ↗</a>'
  );

  // Text Color: [color=#hex]text[/color]
  formatted = formatted.replace(
    /\[color=([#a-zA-Z0-9]+)\]([\s\S]*?)\[\/color\]/g,
    '<span style="color: $1; font-weight: 600;">$2</span>'
  );

  // Background Highlight Color: [bg=#hex]text[/bg]
  formatted = formatted.replace(
    /\[bg=([#a-zA-Z0-9]+)\]([\s\S]*?)\[\/bg\]/g,
    '<span style="background-color: $1; padding: 2px 8px; border-radius: 6px; font-weight: 600; display: inline-block;">$2</span>'
  );

  // Headings, Bold, Italic, Quotes, Lists
  formatted = formatted
    .replace(/^### (.*$)/gim, '<h3 class="text-lg font-bold text-gray-900 mt-6 mb-2 tracking-tight">$1</h3>')
    .replace(/^## (.*$)/gim, '<h2 class="text-xl sm:text-2xl font-extrabold text-[#013220] mt-8 mb-3 pb-2 border-b border-gray-200 tracking-tight">$1</h2>')
    .replace(/^# (.*$)/gim, '<h1 class="text-2xl sm:text-3xl font-black text-[#013220] mb-4 tracking-tight">$1</h1>')
    .replace(/\*\*(.*?)\*\*/gim, '<strong class="font-bold text-gray-900">$1</strong>')
    .replace(/\*(.*?)\*/gim, '<em class="italic text-gray-800">$1</em>')
    .replace(/^&gt; (.*$)/gim, '<blockquote class="border-l-4 border-[#013220] pl-4 py-2 my-4 bg-emerald-50/70 text-gray-800 italic rounded-r text-sm leading-relaxed">$1</blockquote>')
    .replace(/^- (.*$)/gim, '<li class="ml-5 list-disc text-gray-700 my-1.5 leading-relaxed text-sm">$1</li>')
    .replace(/^---$/gim, '<hr class="my-6 border-gray-200"/>')
    .replace(/\n\n/gim, '</p><p class="text-sm text-gray-700 leading-relaxed my-3">')
    .replace(/\n/gim, '<br/>');

  return formatted;
}

const DEFAULT_TERMS = `# Terms of Service

Last Updated: November 2026

## 1. Introduction and Platform Agreement
Welcome to **22Veg Wholesale Ltd** ("22Veg", "we", "us", or "our"), a company registered in England and Wales. These Terms of Service govern your commercial access to and use of the 22Veg digital wholesale marketplace, ordering engine, supplier clearing, credit assessment, and dispute resolution platforms (collectively, the "Platform").

By registering an account, submitting trade documents, or transacting as a **Venue** (restaurant, hotel, café, caterer) or **Supplier** (produce grower, merchant, importer, wholesaler), you irrevocably agree to comply with and be bound by these Terms.

## 2. Platform Eligibility & Account Onboarding
- **Strictly Commercial B2B Use:** The Platform operates exclusively for business-to-business commerce. Consumers and non-registered private individuals are not eligible to transact.
- **Verification & Due Diligence:** Access is contingent upon successfully completing commercial onboarding, including verification of UK Companies House registration, valid UK VAT documentation, business premises, and trade references.
- **Account Security:** Account holders must maintain the confidentiality of their credentials and two-factor authentication tokens. You are strictly responsible for all activities, orders, and declarations issued under your account.

## 3. Marketplace Ordering, Live Pricing & Delivery Cut-Offs
- **Dynamic Wholesale Pricing:** Produce prices displayed on the Platform reflect live wholesale market valuations and are quoted exclusive of VAT unless explicitly indicated otherwise.
- **Order Placement & Cut-Off Schedules:** To receive next-business-day morning delivery, orders must be submitted and confirmed prior to the supplier’s published cut-off deadline (standard: 23:00 GMT). Orders submitted after the cut-off will default to the subsequent delivery cycle.
- **Order Confirmation:** An order constitutes a binding commercial commitment between Venue and Supplier once confirmed by the Platform engine.

## 4. Trade Credit Facility, Billing & Payment Terms
- **30-Day Net Trade Credit:** Approved Venues may access a rolling trade credit facility subject to automated credit risk assessment and trade reference verification.
- **Payment Obligations:** All invoices must be settled strictly within agreed commercial payment terms (standard: Net 30 days from invoice date) via approved electronic payment methods (Direct Debit, BACS, or debit/credit card).
- **Statutory Interest on Overdue Balances:** 22Veg and participating suppliers reserve the right to claim interest and debt recovery compensation under the UK *Late Payment of Commercial Debts (Interest) Act 1998* on any delinquent balances.

## 5. Delivery, Inspection & Risk Transfer
- **Title and Risk:** Risk of loss or damage to perishable produce passes to the Venue upon physical handover at the designated delivery point. Title to produce remains reserved until invoices are settled in full.
- **Inspection Obligation:** Venues must inspect delivered crates, boxes, and perishable items immediately upon delivery.

## 6. Produce Quality, Discrepancies & Dispute Window
- **12-Hour Reporting Window:** In the event of damaged, substandard, incorrect, or missing produce, a dispute must be lodged via the **22Veg Dispute Portal within twelve (12) hours of delivery**.
- **Photographic Evidence:** All damage or quality disputes must include timestamped photographic evidence of the item, label, and batch stamp.
- **Credit Notes:** Upon verification by the supplier or adjudication by 22Veg platform administration, an automated credit note will be issued against the pending invoice or trade credit balance.

## 7. Supplier Standards & Food Safety Compliance
- **Regulatory Standards:** All Suppliers warrant that produce supplied conforms strictly to UK Food Standards Agency (FSA) regulations, Red Tractor / GlobalG.A.P standards, and applicable cold-chain logistics requirements.
- **Platform Commission:** Suppliers agree to standard platform commission deductions on completed orders as agreed in their commercial supplier schedule.

## 8. Limitation of Liability & Force Majeure
- Neither party shall be liable for delivery failures or delays resulting from severe weather events, transport industrial actions, border delays, agricultural crop failures, or other *Force Majeure* events beyond reasonable control.
- To the maximum extent permitted under English law, 22Veg’s aggregate liability arising out of platform use shall not exceed the fees retained by 22Veg for the relevant transaction.

## 9. Governing Law & Jurisdiction
These Terms and any dispute or claim arising out of or in connection with them (including non-contractual disputes) shall be governed by and construed in accordance with the laws of **England and Wales**, subject to the exclusive jurisdiction of the English courts.

## 10. Contact and Registered Office
For legal notices, platform terms clarification, or contract inquiries:
- **Email:** legal@22veg.co.uk
- **Headquarters:** 22Veg Wholesale Ltd, New Covent Garden Market, London SW8 5NX, United Kingdom.`;

const DEFAULT_PRIVACY = `# Privacy Policy

Last Updated: November 2026

## 1. Data Controller Overview
**22Veg Wholesale Ltd** ("22Veg", "we", "us", or "our"), registered at New Covent Garden Market, London SW8 5NX, is committed to safeguarding the privacy, confidentiality, and security of corporate and individual personal data. 

We act as Data Controller in accordance with the **UK General Data Protection Regulation (UK GDPR)** and the **Data Protection Act 2018 (DPA 2018)**.

## 2. Information We Collect and Process
To provide a secure, compliant wholesale marketplace, we collect and process the following categories of data:
- **Commercial & Corporate Data:** Registered company name, trading name, Companies House registration number, UK VAT number, company registered office, and trading address.
- **Account & Contact Data:** Names of account owners, finance managers, chefs, procurement leads, business email addresses, telephone numbers, and secure password hashes.
- **Trade & Credit Verification Data:** Bank details for Direct Debit mandates, credit assessment history, and contact details of commercial trade referees provided during venue onboarding.
- **Transactional & Operational Data:** Order histories, itemized produce volumes, delivery logs, driver delivery signatures, photo records of disputed items, and billing/invoice statements.
- **Technical & Security Logs:** IP addresses, browser user-agent, two-factor authentication timestamps, and session security cookies.

## 3. Lawful Bases for Processing (UK GDPR Article 6)
We only process data when an established lawful basis applies:
- **Contractual Performance (Art. 6(1)(b)):** Processing necessary to execute commercial onboarding, fulfill produce deliveries, issue trade invoices, and settle supplier disbursements.
- **Legal Obligation (Art. 6(1)(c)):** Retaining statutory tax, VAT, and accounting records in compliance with HM Revenue & Customs (HMRC) regulations and the UK Companies Act.
- **Legitimate Interests (Art. 6(1)(f)):** Verifying trade credit eligibility, preventing commercial payment fraud, maintaining cybersecurity, and resolving marketplace disputes.

## 4. Data Sharing & Third-Party Processors
We never sell, rent, or trade your data to commercial advertisers. We share data only with authorized entities strictly necessary for operational delivery:
- **Suppliers & Logistics Partners:** Venue delivery addresses, order manifests, and contact numbers shared strictly to execute wholesale delivery.
- **Payment & Banking Services:** FCA-regulated payment institutions and clearing banks for BACS/Direct Debit processing.
- **Credit Reference Agencies:** Data provided for trade credit limit approvals.
- **Regulatory Authorities:** HM Revenue & Customs (HMRC), the Food Standards Agency (FSA), or law enforcement agencies when legally required by English law.

## 5. Security & Technical Safeguards
- **Encryption Standards:** All network transmissions are protected using TLS 1.3 cryptographic protocols. Databases and digital backups are encrypted at rest using AES-256 standards.
- **Access Control:** Strict role-based access control (RBAC), multi-factor authentication (MFA/2FA), and continuous automated intrusion monitoring protect all admin and platform infrastructure.

## 6. Data Retention Schedule
- **Financial & Order Records:** Retained for a minimum of **six (6) full accounting years** to comply with UK HMRC statutory accounting rules.
- **Active Account Information:** Retained for the duration of your commercial trading agreement plus statutory limitation periods.
- **Security Logs:** Retained for up to twelve (12) months for intrusion detection and compliance auditing.

## 7. Your Statutory Rights Under UK GDPR
As a data subject located in the United Kingdom, you hold the following rights:
- **Right of Access:** Request copies of your personal data held by 22Veg.
- **Right to Rectification:** Request correction of inaccurate, incomplete, or outdated business contact details.
- **Right to Erasure ("Right to be Forgotten"):** Request deletion of personal data where legal retention obligations (such as HMRC tax records) no longer apply.
- **Right to Restrict or Object:** Object to processing based on legitimate interest grounds.
- **Right to Lodge a Complaint:** You have the right to lodge a complaint with the UK supervisory authority: **Information Commissioner’s Office (ICO)** at [ico.org.uk](https://ico.org.uk).

## 8. Cookies and Session Tokens
The 22Veg platform strictly utilizes essential operational cookies and local session tokens required for user authentication, security rate-limiting, and CSRF protection. We do not use third-party behavioral advertising or tracking trackers.

## 9. Contact Our Data Protection Officer (DPO)
If you have questions regarding this Privacy Policy or wish to exercise your UK GDPR rights:
- **Email:** privacy@22veg.co.uk
- **Postal Address:** Data Protection Officer, 22Veg Wholesale Ltd, New Covent Garden Market, London SW8 5NX.`;

export const LegalPage: React.FC = () => {
  const location = useLocation();
  const cms = useLandingCms();
  const isTerms = location.pathname.includes('/terms');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  const rawContent = isTerms
    ? cms?.legalDocs?.termsOfService || DEFAULT_TERMS
    : cms?.legalDocs?.privacyPolicy || DEFAULT_PRIVACY;

  const title = isTerms ? 'Terms of Service' : 'Privacy Policy';
  const subtitle = isTerms
    ? 'Official wholesale marketplace terms and legal agreement between 22Veg, participating venues, and verified suppliers.'
    : 'How 22Veg Wholesale Ltd securely collects, manages, and protects corporate and individual data in compliance with UK GDPR.';

  return (
    <div className="min-h-screen bg-[#F8FAF9] flex flex-col justify-between text-gray-900 font-sans">
      <SeoHead
        title={`${title} | Veneta 22Veg Wholesale`}
        description={subtitle}
        canonicalUrl={isTerms ? 'https://22veg.co.uk/terms' : 'https://22veg.co.uk/privacy'}
        keywords={
          isTerms
            ? '22Veg terms of service, wholesale produce contract, UK venue agreement, supplier terms'
            : '22Veg privacy policy, UK GDPR produce data protection, wholesale privacy notice'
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
              Verified &amp; Live Synchronized
            </span>
            <span>•</span>
            <span>Registered in England &amp; Wales (No. 14892019)</span>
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
