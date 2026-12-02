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
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[#013220]">Legal &amp; Commercial Documents</h1>
        <p className="mt-1 text-sm text-[#64748B]">
          Review the latest published agreements applicable to your account and confirm acceptance.
        </p>
      </div>

      {isLoading ? (
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-8 text-sm text-gray-500">
          Loading published documents...
        </div>
      ) : documents.length === 0 ? (
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-8 text-sm text-gray-500">
          No published documents are currently available for your account.
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
          {/* Document List */}
          <aside className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white self-start">
            <div className="border-b px-4 py-3 text-xs font-bold uppercase tracking-wider text-gray-500">
              Applicable Documents ({documents.length})
            </div>
            <div className="divide-y">
              {documents.map((document) => {
                const acceptance = acceptanceForDocument(document.id);
                const isAccepted = acceptance?.documentVersion === document.version;
                const isSelected = selectedDocument?.id === document.id;
                return (
                  <button
                    key={document.id}
                    type="button"
                    onClick={() => setSelectedId(document.id)}
                    className={`flex w-full items-start gap-3 px-4 py-3.5 text-left transition ${
                      isSelected ? 'bg-emerald-50/70 border-l-4 border-[#013220]' : 'hover:bg-gray-50'
                    }`}
                  >
                    <FileText className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-[#111827]">{document.title}</p>
                      <p className="text-xs text-gray-500">
                        {DOCUMENT_TYPE_LABELS[document.type]} · v{document.version}
                      </p>
                      <div className="mt-1.5">
                        {isAccepted && acceptance ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100/80 px-2 py-0.5 text-[11px] font-bold text-emerald-800">
                            <CheckCircle2 className="h-3 w-3" /> Accepted{' '}
                            {new Date(acceptance.acceptedAt).toLocaleDateString('en-GB')}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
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
            <section className="rounded-2xl border border-[#E5E7EB] bg-white p-6 space-y-5">
              <header className="flex flex-wrap items-start justify-between gap-4 border-b border-gray-100 pb-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                    {DOCUMENT_TYPE_LABELS[selectedDocument.type]}
                  </p>
                  <h2 className="mt-1 text-2xl font-bold text-[#013220]">{selectedDocument.title}</h2>
                  <p className="mt-1 text-xs text-gray-500">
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
                  <button
                    type="button"
                    disabled={accepting}
                    onClick={() => accept(selectedDocument.id)}
                    className="rounded-xl bg-[#013220] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#02472d] disabled:opacity-60 cursor-pointer"
                  >
                    {accepting ? 'Recording...' : `Accept v${selectedDocument.version}`}
                  </button>
                ) : (
                  selectedAcceptance && (
                    <div className="inline-flex items-center gap-2 rounded-xl bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-800 border border-emerald-200">
                      <ShieldCheck className="h-4 w-4" />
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
                className="prose prose-emerald max-w-none text-gray-800"
                dangerouslySetInnerHTML={{ __html: renderMarkdownToHtml(selectedDocument.content) }}
              />
            </section>
          )}
        </div>
      )}

      {/* Historical Acceptance Log */}
      {acceptances.length > 0 && (
        <section className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white">
          <div className="border-b px-5 py-3.5 text-sm font-bold text-[#013220]">
            Your Recorded Document Acceptances
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-gray-50 text-xs font-bold uppercase tracking-wider text-gray-600">
                <tr>
                  <th className="px-5 py-3">Document</th>
                  <th className="px-5 py-3">Version</th>
                  <th className="px-5 py-3">Accepted Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {acceptances.map((record) => (
                  <tr key={record.id}>
                    <td className="px-5 py-3 font-medium text-gray-900">
                      {record.document?.title || DOCUMENT_TYPE_LABELS[record.documentType]}
                    </td>
                    <td className="px-5 py-3 text-emerald-800 font-semibold">v{record.documentVersion}</td>
                    <td className="px-5 py-3 text-gray-600">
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
