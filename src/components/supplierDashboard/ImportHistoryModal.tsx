import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  History,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  RefreshCw,
  Ban,
  FileText,
} from 'lucide-react';
import { toast } from 'sonner';
import {
  useListProductImportsQuery,
  useGetProductImportByIdQuery,
  useCancelProductImportMutation,
} from '../../redux/features/productImport/productImportApi';
import type { ProductImport, ProductImportErrorItem } from '../../types/productImport';

interface ImportHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ImportHistoryModal: React.FC<ImportHistoryModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);

  const {
    data: importsData,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useListProductImportsQuery(undefined, {
    skip: !isOpen,
    pollingInterval: isOpen ? 2000 : 0,
    refetchOnMountOrArgChange: true,
  });

  const { data: jobDetailData, isLoading: isLoadingJobDetail } = useGetProductImportByIdQuery(
    selectedJobId || '',
    {
      skip: !selectedJobId,
      pollingInterval: selectedJobId ? 2000 : 0,
      refetchOnMountOrArgChange: true,
    }
  );

  const [cancelImport, { isLoading: isCancelling }] = useCancelProductImportMutation();

  const rawList =
    (importsData as any)?.data?.items ||
    (importsData as any)?.data?.data ||
    (importsData as any)?.data?.imports ||
    (importsData as any)?.data?.result ||
    (importsData as any)?.data ||
    (importsData as any)?.items ||
    (importsData as any)?.imports ||
    importsData;

  const importList: ProductImport[] = Array.isArray(rawList) ? rawList : [];
  const selectedJob = jobDetailData?.data;

  const handleCancel = async (id: string) => {
    try {
      await cancelImport(id).unwrap();
      toast.success('Import job cancelled');
      refetch();
    } catch (err: any) {
      toast.error(err?.data?.message || 'Failed to cancel job');
    }
  };

  const formatFileSize = (bytes: number) => {
    if (!bytes) return '0 KB';
    if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    return `${(bytes / 1024).toFixed(1)} KB`;
  };

  const formatDate = (dateStr: string) => {
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-[5px] sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex w-full max-w-3xl flex-col max-h-[85vh] rounded-2xl bg-white shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <History size={22} />
                </div>
                <div>
                  <h3 className="font-cormorant text-xl font-bold text-[#0A0A0A]">
                    Price List Ingestion History
                  </h3>
                  <p className="font-cormorant text-xs text-[#64748B]">
                    Audit log of uploaded Excel, CSV and PDF price lists, parsing stats and errors
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => refetch()}
                  disabled={isFetching}
                  className="flex size-8 items-center justify-center rounded-full text-[#64748B] hover:bg-gray-100 disabled:opacity-40 transition cursor-pointer"
                  title="Refresh List"
                >
                  <RefreshCw size={16} className={isFetching ? 'animate-spin' : ''} />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="flex size-8 items-center justify-center rounded-full text-[#64748B] hover:bg-gray-100 transition cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Content Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {isLoading && !importsData && !isError ? (
                <div className="flex flex-col items-center justify-center py-14 text-center">
                  <RefreshCw size={28} className="animate-spin text-forest-green mb-2" />
                  <p className="font-cormorant text-sm text-[#64748B]">
                    Loading ingestion history...
                  </p>
                </div>
              ) : isError && importList.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center rounded-xl border border-red-200 bg-red-50/50 p-6">
                  <AlertCircle size={32} className="text-red-500 mb-2" />
                  <p className="font-cormorant text-base font-bold text-red-800">
                    Failed to load ingestion history
                  </p>
                  <p className="font-cormorant text-xs text-red-600 mt-1 max-w-sm">
                    {(error as any)?.data?.message || (error as any)?.message || 'Could not connect to the backend server.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => refetch()}
                    className="mt-4 px-4 py-2 bg-white border border-red-300 text-red-700 rounded-xl text-xs font-semibold hover:bg-red-50 transition cursor-pointer shadow-xs"
                  >
                    Retry Connection
                  </button>
                </div>
              ) : importList.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-14 text-center rounded-xl border border-dashed border-gray-200">
                  <FileText size={32} className="text-gray-300 mb-2" />
                  <p className="font-cormorant text-base font-bold text-[#334155]">
                    No price list imports found
                  </p>
                  <p className="font-cormorant text-xs text-[#94A3B8] mt-0.5">
                    Upload your first Excel, CSV or PDF price list to see execution logs here.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {importList.map((job) => {
                    const isExpanded = selectedJobId === job.id;
                    const isRunning = job.status === 'PENDING' || job.status === 'PROCESSING';

                    return (
                      <div
                        key={job.id}
                        className="rounded-xl border border-gray-200 bg-white overflow-hidden transition hover:border-gray-300"
                      >
                        <div className="flex flex-wrap items-center justify-between p-4 gap-3 bg-white">
                          <div className="flex items-center gap-3">
                            {job.status === 'COMPLETED' ? (
                              <div className="flex size-9 items-center justify-center rounded-full bg-green-100 text-green-600">
                                <CheckCircle2 size={18} />
                              </div>
                            ) : job.status === 'PARTIAL' ? (
                              <div className="flex size-9 items-center justify-center rounded-full bg-amber-100 text-amber-600">
                                <AlertTriangle size={18} />
                              </div>
                            ) : isRunning ? (
                              <div className="flex size-9 items-center justify-center rounded-full bg-blue-100 text-blue-600 animate-spin">
                                <RefreshCw size={18} />
                              </div>
                            ) : job.status === 'CANCELLED' ? (
                              <div className="flex size-9 items-center justify-center rounded-full bg-gray-100 text-gray-500">
                                <Ban size={18} />
                              </div>
                            ) : (
                              <div className="flex size-9 items-center justify-center rounded-full bg-red-100 text-red-600">
                                <AlertCircle size={18} />
                              </div>
                            )}

                            <div>
                              <div className="flex items-center gap-2">
                                <h4 className="font-cormorant text-base font-bold text-[#0F172A]">
                                  {job.fileName}
                                </h4>
                                <span
                                  className={`rounded-full px-2.5 py-0.5 font-cormorant text-[11px] font-bold ${
                                    job.status === 'COMPLETED'
                                      ? 'bg-green-100 text-green-800'
                                      : job.status === 'PARTIAL'
                                      ? 'bg-amber-100 text-amber-800'
                                      : job.status === 'FAILED'
                                      ? 'bg-red-100 text-red-800'
                                      : job.status === 'CANCELLED'
                                      ? 'bg-gray-100 text-gray-600'
                                      : 'bg-blue-100 text-blue-800'
                                  }`}
                                >
                                  {job.status}
                                </span>
                              </div>
                              <p className="font-cormorant text-xs text-[#64748B]">
                                Uploaded {formatDate(job.createdAt)} • {formatFileSize(job.fileSize)}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-4">
                            {/* Summary Numbers */}
                            <div className="flex items-center gap-3 text-right">
                              <div>
                                <span className="block font-cormorant text-xs text-[#64748B]">
                                  Ingested
                                </span>
                                <span className="font-cormorant text-sm font-bold text-green-700">
                                  {(job.successfulRows || 0) + (job.updatedRows || 0)} items
                                </span>
                              </div>
                              {(job.failedRows || 0) > 0 && (
                                <div>
                                  <span className="block font-cormorant text-xs text-[#64748B]">
                                    Warnings
                                  </span>
                                  <span className="font-cormorant text-sm font-bold text-red-600">
                                    {job.failedRows}
                                  </span>
                                </div>
                              )}
                            </div>

                            {/* Actions */}
                            {isRunning && (
                              <button
                                type="button"
                                onClick={() => handleCancel(job.id)}
                                disabled={isCancelling}
                                className="flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 font-cormorant text-xs font-semibold text-red-600 hover:bg-red-100 transition cursor-pointer"
                              >
                                <Ban size={14} />
                                Cancel
                              </button>
                            )}

                            <button
                              type="button"
                              onClick={() => setSelectedJobId(isExpanded ? null : job.id)}
                              className="flex size-8 items-center justify-center rounded-lg border border-gray-200 text-[#475569] hover:bg-gray-50 transition cursor-pointer"
                              title="Toggle Details"
                            >
                              {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                            </button>
                          </div>
                        </div>

                        {/* Expandable Details */}
                        {isExpanded && (
                          <div className="border-t border-gray-100 bg-[#F8FAFC] p-4 space-y-3">
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center font-cormorant text-xs">
                              <div className="rounded-lg bg-white p-2.5 border border-gray-200">
                                <span className="text-gray-500">Total Lines</span>
                                <p className="text-base font-bold text-[#0F172A]">
                                  {job.totalRows || job.processedRows || 0}
                                </p>
                              </div>
                              <div className="rounded-lg bg-white p-2.5 border border-green-200">
                                <span className="text-green-600 font-semibold">Created New</span>
                                <p className="text-base font-bold text-green-700">
                                  {job.successfulRows || 0}
                                </p>
                              </div>
                              <div className="rounded-lg bg-white p-2.5 border border-blue-200">
                                <span className="text-blue-600 font-semibold">Updated</span>
                                <p className="text-base font-bold text-blue-700">
                                  {job.updatedRows || 0}
                                </p>
                              </div>
                              <div className="rounded-lg bg-white p-2.5 border border-red-200">
                                <span className="text-red-600 font-semibold">Failed Lines</span>
                                <p className="text-base font-bold text-red-600">
                                  {job.failedRows || 0}
                                </p>
                              </div>
                            </div>

                            {/* Job Error List if loaded */}
                            {isLoadingJobDetail ? (
                              <div className="flex items-center justify-center py-4">
                                <RefreshCw size={16} className="animate-spin text-gray-400" />
                              </div>
                            ) : selectedJob?.errors && selectedJob.errors.length > 0 ? (
                              <div className="rounded-xl border border-red-200 bg-white p-3 space-y-2">
                                <h5 className="font-cormorant text-xs font-bold text-red-800">
                                  Detailed Parse Errors ({selectedJob.errors.length}):
                                </h5>
                                <div className="max-h-40 overflow-y-auto space-y-1.5 font-mono text-[11px]">
                                  {selectedJob.errors.map((err: ProductImportErrorItem) => (
                                    <div
                                      key={err.id}
                                      className="rounded-md bg-red-50/50 p-2 border border-red-100 text-red-800"
                                    >
                                      <div className="flex justify-between font-semibold">
                                        <span>Line #{err.rowNumber || 'N/A'}</span>
                                        <span className="text-[10px] text-red-500">{err.reason}</span>
                                      </div>
                                      {err.rawLine && (
                                        <p className="truncate text-gray-600 font-normal">
                                          "{err.rawLine}"
                                        </p>
                                      )}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            ) : job.errorMessage ? (
                              <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-red-700 font-cormorant text-xs">
                                <p className="font-bold">Error Message:</p>
                                <p>{job.errorMessage}</p>
                              </div>
                            ) : null}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex justify-end border-t border-gray-100 bg-gray-50/50 px-6 py-4">
              <button
                type="button"
                onClick={onClose}
                className="h-10 rounded-xl border border-gray-300 bg-white px-5 font-cormorant text-sm font-semibold text-[#334155] hover:bg-gray-50 transition cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ImportHistoryModal;
