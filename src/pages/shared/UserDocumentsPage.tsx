import { useMemo, useState } from 'react';
import { CheckCircle2, Clock, FileText, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';
import { showErrorToast } from '../../utils/toastError';
import {
  useAcceptManagedDocumentMutation,
  useGetAvailableDocumentsQuery,
  useGetDocumentAcceptancesQuery,
} from '../../redux/api/documentApi';
import { DOCUMENT_TYPE_LABELS } from '../../types/documents';
import { renderMarkdownToHtml } from '../../utils/markdownRenderer';
import StatsCards from '../../components/ui/StatsCards';
import Button from '../../components/ui/Button';
import Loading from '../../components/ui/Loading';

export default function UserDocumentsPage() {
  const { data: documentsData, isLoading } = useGetAvailableDocumentsQuery();
  const { data: acceptancesData } = useGetDocumentAcceptancesQuery();
  const [acceptDocument, { isLoading: accepting }] = useAcceptManagedDocumentMutation();

  const documents = useMemo(() => documentsData?.data || [], [documentsData]);
  const acceptances = useMemo(() => acceptancesData?.data || [], [acceptancesData]);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedDocument = useMemo(() => {
    if (documents.length === 0) return null;
    return documents.find((d) => d.id === selectedId) || documents[0];
  }, [documents, selectedId]);

  const acceptanceForDocument = (documentId: string) =>
    acceptances
      .filter((acceptance) => acceptance.documentId === documentId)
      .sort((a, b) => b.documentVersion - a.documentVersion)[0];

  const acceptedCount = useMemo(
    () =>
      documents.filter((doc) => {
        const latestAcc = acceptances
          .filter((a) => a.documentId === doc.id)
          .sort((a, b) => b.documentVersion - a.documentVersion)[0];
        return latestAcc?.documentVersion === doc.version;
      }).length,
    [documents, acceptances],
  );

  const pendingCount = Math.max(0, documents.length - acceptedCount);

  const statsItems = useMemo(
    () => [
      { id: 'applicable', title: 'Applicable Documents', value: documents.length },
      { id: 'accepted', title: 'Accepted Current Versions', value: acceptedCount },
      { id: 'pending', title: 'Action Required', value: pendingCount },
    ],
    [documents.length, acceptedCount, pendingCount],
  );

  const accept = async (documentId: string) => {
    try {
      await acceptDocument({ documentId }).unwrap();
      toast.success('Document acceptance recorded');
    } catch (error) {
      showErrorToast(error, 'Unable to record acceptance');
    }
  };

  const selectedAcceptance = selectedDocument ? acceptanceForDocument(selectedDocument.id) : undefined;
  const selectedNeedsAcceptance =
    Boolean(selectedDocument) && selectedAcceptance?.documentVersion !== selectedDocument?.version;

  return (
    <div className="space-y-4 sm:space-y-6 font-cormorant text-left">
      {/* Header Banner Card */}
      <section className="rounded-3xl bg-white p-5 sm:p-6 border border-[#F4F4F4] shadow-xs">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#013220]/70">
              Compliance &amp; Agreements
            </p>
            <h1 className="mt-1 text-2xl sm:text-[32px] font-bold text-[#013220] tracking-tight leading-tight">
              Legal &amp; Commercial Documents
            </h1>
            <p className="mt-1 text-sm sm:text-base text-[#64748B]">
              Review the latest published agreements applicable to your account and confirm acceptance.
            </p>
          </div>
          {!isLoading && documents.length > 0 && (
            <span
              className={`inline-flex items-center gap-1.5 self-start rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-bold border shadow-2xs ${
                pendingCount === 0
                  ? 'bg-[#E8F5EE] border-[#013220]/20 text-[#013220]'
                  : 'bg-[#FFFBEB] border-[#D97706]/30 text-[#D97706]'
              }`}
            >
              {pendingCount === 0 ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  <span>All Agreements Accepted</span>
                </>
              ) : (
                <>
                  <Clock className="h-4 w-4" />
                  <span>{pendingCount} Pending Acceptance</span>
                </>
              )}
            </span>
          )}
        </div>
      </section>

      {/* Summary Metrics Matching InvoicesPage & OrdersPage */}
      <StatsCards items={statsItems} />

      {/* Main Viewer Card */}
      <section className="bg-white rounded-3xl p-4 sm:p-6 border border-[#F4F4F4] shadow-xs">
        {isLoading ? (
          <div className="py-8">
            <Loading />
          </div>
        ) : documents.length === 0 ? (
          <div className="flex h-40 items-center justify-center rounded-2xl border border-dashed border-[#E5E7EB] bg-[#FAFAFA] p-8 text-center text-base text-[#64748B]">
            No published documents are currently available for your account.
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[340px_1fr] items-start">
            {/* Document List */}
            <aside className="overflow-hidden rounded-2xl border border-[#F0F0F0] bg-[#FAFAFA] self-start">
              <div className="border-b border-[#F0F0F0] bg-[#F8F9FA] px-4 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#363B54]">
                Applicable Documents ({documents.length})
              </div>
              <div className="divide-y divide-[#F0F0F0]">
                {documents.map((document) => {
                  const acceptance = acceptanceForDocument(document.id);
                  const isAccepted = acceptance?.documentVersion === document.version;
                  const isSelected = selectedDocument?.id === document.id;
                  return (
                    <button
                      key={document.id}
                      type="button"
                      onClick={() => setSelectedId(document.id)}
                      className={`flex w-full items-start gap-3 px-4 py-4 text-left transition cursor-pointer ${
                        isSelected
                          ? 'bg-[#E8F5EE]/75 border-l-4 border-[#013220]'
                          : 'bg-white hover:bg-[#F9FAFB]'
                      }`}
                    >
                      <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#013220]" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-base font-bold text-[#171515]">{document.title}</p>
                        <p className="text-xs sm:text-sm text-[#64748B]">
                          {DOCUMENT_TYPE_LABELS[document.type]} · v{document.version}
                        </p>
                        <div className="mt-2">
                          {isAccepted && acceptance ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#E8F5EE] border border-[#013220]/20 px-2.5 py-0.5 text-xs font-bold text-[#013220]">
                              <CheckCircle2 className="h-3 w-3" /> Accepted{' '}
                              {new Date(acceptance.acceptedAt).toLocaleDateString('en-GB')}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#FFFBEB] border border-[#D97706]/25 px-2.5 py-0.5 text-xs font-semibold text-[#D97706]">
                              <Clock className="h-3 w-3" /> Acceptance required
                            </span>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Document Content Viewer */}
            {selectedDocument && (
              <div className="rounded-2xl border border-[#F0F0F0] bg-white p-5 sm:p-7 space-y-5 shadow-2xs">
                <header className="flex flex-wrap items-start justify-between gap-4 border-b border-[#F0F0F0] pb-5">
                  <div>
                    <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#013220]">
                      {DOCUMENT_TYPE_LABELS[selectedDocument.type]}
                    </p>
                    <h2 className="mt-1 text-2xl sm:text-[28px] font-bold text-[#0A0A0A] leading-tight">
                      {selectedDocument.title}
                    </h2>
                    <p className="mt-1 text-xs sm:text-sm text-[#64748B]">
                      Version {selectedDocument.version}
                      {selectedDocument.publishedAt
                        ? ` · Published ${new Date(selectedDocument.publishedAt).toLocaleDateString('en-GB', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                          })}`
                        : ''}
                    </p>
                  </div>

                  {selectedNeedsAcceptance ? (
                    <Button
                      loading={accepting}
                      onClick={() => accept(selectedDocument.id)}
                    >
                      {accepting ? 'Recording...' : `Accept v${selectedDocument.version}`}
                    </Button>
                  ) : (
                    selectedAcceptance && (
                      <div className="inline-flex items-center gap-2 rounded-full bg-[#E8F5EE] border border-[#013220]/20 px-4 py-1.5 text-xs sm:text-sm font-bold text-[#013220] shadow-2xs">
                        <ShieldCheck className="h-4 w-4 shrink-0" />
                        <span>
                          Accepted v{selectedAcceptance.documentVersion} on{' '}
                          {new Date(selectedAcceptance.acceptedAt).toLocaleString('en-GB', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                      </div>
                    )
                  )}
                </header>

                <article
                  className="prose prose-emerald max-w-none text-[#363B54] text-base leading-relaxed font-sans"
                  dangerouslySetInnerHTML={{ __html: renderMarkdownToHtml(selectedDocument.content) }}
                />
              </div>
            )}
          </div>
        )}
      </section>

      {/* Historical Acceptance Log Matching Supplier/Venue Tables */}
      {acceptances.length > 0 && (
        <section className="rounded-3xl bg-white p-4 sm:p-6 border border-[#F4F4F4] shadow-xs space-y-4">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-[#013220]">
              Recorded Document Acceptances
            </h3>
            <p className="text-xs sm:text-sm text-[#64748B]">
              Timestamped history of every agreement version accepted by your account.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#F0F0F0]">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-[#F8F9FA] border-b border-[#F0F0F0] font-cormorant text-xs sm:text-sm font-bold text-[#363B54] uppercase tracking-wider">
                  <th className="px-4 sm:px-6 py-3.5">Document</th>
                  <th className="px-4 sm:px-6 py-3.5">Version</th>
                  <th className="px-4 sm:px-6 py-3.5">Accepted Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0F0F0]">
                {acceptances.map((record) => (
                  <tr key={record.id} className="hover:bg-[#F9FAFB] transition-colors">
                    <td className="px-4 sm:px-6 py-4 text-sm sm:text-base font-bold text-[#171515]">
                      {record.document?.title || DOCUMENT_TYPE_LABELS[record.documentType]}
                    </td>
                    <td className="px-4 sm:px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F5EE] border border-[#013220]/20 px-3 py-0.5 text-xs sm:text-sm font-bold text-[#013220]">
                        v{record.documentVersion}
                      </span>
                    </td>
                    <td className="px-4 sm:px-6 py-4 text-sm sm:text-base text-[#363B54] whitespace-nowrap tabular-nums">
                      {new Date(record.acceptedAt).toLocaleString('en-GB', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
