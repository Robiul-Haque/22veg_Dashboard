import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  FileText,
  Upload,
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  Loader2,
  Download,
  Info,
  ChevronDown,
  ChevronUp,
  RefreshCw,
} from 'lucide-react';
import { toast } from 'sonner';
import {
  useUploadPdfCatalogMutation,
  useGetProductImportByIdQuery,
} from '../../redux/features/productImport/productImportApi';
import type { ProductImport, ProductImportErrorItem } from '../../types/productImport';

interface PdfCatalogUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export const PdfCatalogUploadModal: React.FC<PdfCatalogUploadModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [replacePrevious, setReplacePrevious] = useState(true);
  const [activeImportId, setActiveImportId] = useState<string | null>(null);
  const [initialJob, setInitialJob] = useState<ProductImport | null>(null);
  const [showErrorDetails, setShowErrorDetails] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const notifiedJobIdRef = useRef<string | null>(null);

  const [uploadPdfCatalog, { isLoading: isUploading }] = useUploadPdfCatalogMutation();

  // Poll active import status every 1s while processing
  const { data: activeImportData } = useGetProductImportByIdQuery(
    activeImportId || '',
    {
      skip: !activeImportId,
      pollingInterval: activeImportId ? 1000 : 0,
      refetchOnMountOrArgChange: true,
    }
  );

  const currentJob: ProductImport | undefined = activeImportId
    ? (activeImportData?.data?.id === activeImportId
        ? activeImportData.data
        : initialJob?.id === activeImportId
          ? initialJob
          : undefined)
    : undefined;

  // Detect completion or failure
  useEffect(() => {
    if (!currentJob || !currentJob.id) return;
    if (
      notifiedJobIdRef.current === currentJob.id &&
      (currentJob.status === 'COMPLETED' || currentJob.status === 'PARTIAL' || currentJob.status === 'FAILED')
    ) {
      return;
    }

    if (currentJob.status === 'COMPLETED') {
      notifiedJobIdRef.current = currentJob.id;
      toast.success(
        `Price list imported successfully! Added: ${currentJob.successfulRows}, Updated: ${currentJob.updatedRows}`
      );
      if (onSuccess) onSuccess();
    } else if (currentJob.status === 'PARTIAL') {
      notifiedJobIdRef.current = currentJob.id;
      toast(
        `Import finished with warnings. ${currentJob.successfulRows + currentJob.updatedRows} processed, ${currentJob.failedRows} failed.`,
        { icon: '⚠️' }
      );
      if (onSuccess) onSuccess();
    } else if (currentJob.status === 'FAILED') {
      notifiedJobIdRef.current = currentJob.id;
      toast.error(currentJob.errorMessage || 'Price list processing failed.');
    }
  }, [currentJob?.id, currentJob?.status, onSuccess]);

  const handleFileSelect = (file: File) => {
    const ext = file.name.substring(file.name.lastIndexOf('.')).toLowerCase();
    const validExtensions = ['.xlsx', '.xls', '.csv', '.pdf', '.txt'];
    const validTypes = [
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.ms-excel',
      'text/csv',
      'text/plain',
      'application/pdf',
    ];

    if (!validExtensions.includes(ext) && !validTypes.includes(file.type)) {
      toast.error('Please upload a valid file format (.xlsx, .xls, .csv, .txt, or .pdf)');
      return;
    }

    if (file.size > 50 * 1024 * 1024) {
      toast.error('File exceeds maximum allowed size of 50MB');
      return;
    }

    setSelectedFile(file);
    setActiveImportId(null);
    setShowErrorDetails(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleUploadSubmit = async () => {
    if (!selectedFile) {
      toast.error('Please select a price list file first');
      return;
    }

    try {
      const formData = new FormData();
      formData.append('file', selectedFile);
      formData.append('replacePrevious', String(replacePrevious));

      const res = await uploadPdfCatalog(formData).unwrap();
      if (res.success && res.data) {
        setInitialJob(res.data);
        setActiveImportId(res.data.id);
        toast.success('Price list uploaded! Extracting product data in background...');
      } else {
        toast.error(res.message || 'Failed to start price list processing');
      }
    } catch (err: any) {
      const msg = err?.data?.message || err?.message || 'Error uploading price list catalog';
      toast.error(msg);
    }
  };

  const handleDownloadSamplePdf = () => {
    const lines = [
      'VENETA 22VEG PRICE LIST UPLOAD GUIDE (EXCEL / CSV / TXT / PDF)',
      '================================================================',
      'You can upload your supplier price lists in Excel (.xlsx, .xls), CSV, TXT, or PDF formats.',
      'No custom reformatting is needed — our smart parser extracts the following fields:',
      '',
      'AUTOMATED FIELD EXTRACTION:',
      '----------------------------------------------------------------',
      '1. Product Name (e.g. Maris Piper Potatoes, Dutch Washed Carrots)',
      '2. Size / Packaging (e.g. 25kg, 10kg box, 500g pack, 1 bunch)',
      '3. Unit Price / Current Price (e.g. 22.00, £14.50)',
      '4. SKU / Product Code (e.g. VEG-10294, SKU-8821, where available)',
      '',
      'EXAMPLE COLUMNS (EXCEL / CSV / PDF):',
      '----------------------------------------------------------------',
      'Item Code | Product Description | Pack Size | Unit | Price (£)',
      'VEG-101   | Baby Spinach         | 500g      | bag  | 4.20',
      'VEG-102   | Button Mushrooms     | 3kg       | box  | 8.90',
      'VEG-103   | Heirloom Tomatoes    | 5kg       | crate| 12.50',
      '',
      'PRICE LIST REPLACEMENT & DEACTIVATION:',
      '- By default, uploading an updated price list automatically updates prices for existing items.',
      '- Previously listed products not included in the new upload will be deactivated (Unlisted)',
      '  so customers always compare against your current live prices.',
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Veneta_Price_List_Upload_Guide.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast.success('Price list upload guide downloaded');
  };

  const formatFileSize = (bytes: number) => {
    if (!bytes || bytes <= 0) return '0 KB';
    if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    return `${(bytes / 1024).toFixed(1)} KB`;
  };

  const handleReset = () => {
    setSelectedFile(null);
    setActiveImportId(null);
    setInitialJob(null);
    setShowErrorDetails(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const isJobRunning = currentJob?.status === 'PENDING' || currentJob?.status === 'PROCESSING';

  const handleClose = () => {
    if (!isJobRunning) {
      handleReset();
      onClose();
    }
  };

  // Reset state whenever modal opens or closes if not currently processing
  useEffect(() => {
    if (!isOpen && !isJobRunning) {
      handleReset();
    }
  }, [isOpen, isJobRunning]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-[5px] sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget && !isJobRunning) handleClose();
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex w-full max-w-2xl flex-col max-h-[90vh] rounded-2xl bg-white shadow-2xl overflow-hidden"
          >
            {/* Persistent hidden file input */}
            <input
              ref={fileInputRef}
              type="file"
              accept=".xlsx,.xls,.csv,.pdf,.txt,text/plain,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel,text/csv,application/pdf"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handleFileSelect(f);
              }}
            />

            {/* Header */}
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-forest-green/10 text-forest-green">
                  <FileText size={22} />
                </div>
                <div>
                  <h3 className="font-cormorant text-xl font-bold text-[#0A0A0A]">
                    Upload Price List Catalog
                  </h3>
                  <p className="font-cormorant text-xs text-[#64748B]">
                    Multi-format parser (Excel, CSV, TXT, PDF) & price comparison sync
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                disabled={isJobRunning}
                className="flex size-8 items-center justify-center rounded-full text-[#64748B] hover:bg-gray-100 disabled:opacity-40 transition cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              {/* Dropzone */}
              {!currentJob && (
                <div className="space-y-4">
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragOver(true);
                    }}
                    onDragLeave={() => setIsDragOver(false)}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 text-center transition cursor-pointer ${isDragOver
                        ? 'border-forest-green bg-forest-green/5 ring-4 ring-forest-green/10'
                        : selectedFile
                          ? 'border-forest-green/60 bg-[#F4F9F5]'
                          : 'border-gray-200 bg-[#FAFAFC] hover:border-forest-green hover:bg-[#F4F9F5]'
                      }`}
                  >
                    <div className="mb-3 flex size-14 items-center justify-center rounded-full bg-white shadow-xs text-forest-green">
                      <Upload size={26} />
                    </div>

                    {selectedFile ? (
                      <div className="space-y-2">
                        <div className="inline-flex items-center gap-2 rounded-xl bg-forest-green/10 px-4 py-1.5 text-forest-green">
                          <FileText size={18} />
                          <span className="font-cormorant text-base font-bold">
                            {selectedFile.name}
                          </span>
                        </div>
                        <div className="flex items-center justify-center gap-2">
                          <span className="rounded-lg bg-white px-3 py-1 font-cormorant text-xs font-bold text-[#0F172A] border border-gray-200 shadow-2xs">
                            File Size: {formatFileSize(selectedFile.size)}
                          </span>
                          <span className="rounded-lg bg-emerald-100 px-3 py-1 font-cormorant text-xs font-bold text-emerald-800">
                            Ready to upload
                          </span>
                        </div>
                        <p className="font-cormorant text-xs text-forest-green/80 mt-1">
                          Click or drag another file to replace
                        </p>
                      </div>
                    ) : (
                      <div>
                        <p className="font-cormorant text-base font-bold text-[#1E293B]">
                          Click to select or drag & drop your Price List file
                        </p>
                        <p className="mt-1 font-cormorant text-xs text-[#94A3B8]">
                          Supports Excel (.xlsx, .xls), CSV (.csv), TXT (.txt), and PDF (.pdf) up to 50MB
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Replace/Deactivate Previous Price List Toggle */}
                  <div className="rounded-xl border border-gray-200 bg-[#F8FAFC] p-4">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={replacePrevious}
                        onChange={(e) => setReplacePrevious(e.target.checked)}
                        className="mt-0.5 size-4 rounded border-gray-300 text-forest-green focus:ring-forest-green cursor-pointer"
                      />
                      <div>
                        <span className="font-cormorant text-sm font-bold text-[#0F172A]">
                          Deactivate & Replace Previous Price List
                        </span>
                        <p className="font-cormorant text-xs text-[#64748B] mt-0.5">
                          Automatically unlists products from older uploads not present in this new file so customers always compare your latest prices.
                        </p>
                      </div>
                    </label>
                  </div>
                </div>
              )}

              {/* Progress & Live Ingestion Status */}
              {currentJob && (
                <div className="rounded-2xl border border-gray-200 bg-[#F8FAFC] p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {isJobRunning ? (
                        <div className="flex size-9 items-center justify-center rounded-full bg-blue-100 text-blue-600 animate-spin">
                          <RefreshCw size={18} />
                        </div>
                      ) : currentJob.status === 'COMPLETED' ? (
                        <div className="flex size-9 items-center justify-center rounded-full bg-green-100 text-green-600">
                          <CheckCircle2 size={20} />
                        </div>
                      ) : currentJob.status === 'PARTIAL' ? (
                        <div className="flex size-9 items-center justify-center rounded-full bg-amber-100 text-amber-600">
                          <AlertTriangle size={20} />
                        </div>
                      ) : (
                        <div className="flex size-9 items-center justify-center rounded-full bg-red-100 text-red-600">
                          <AlertCircle size={20} />
                        </div>
                      )}

                      <div>
                        <h4 className="font-cormorant text-base font-bold text-[#0F172A]">
                          {currentJob.status === 'PENDING' && 'Job Queued for Processing'}
                          {currentJob.status === 'PROCESSING' && 'Parsing File & Extracting Product Data...'}
                          {currentJob.status === 'COMPLETED' && 'Price List Ingested Successfully'}
                          {currentJob.status === 'PARTIAL' && 'Completed with Line Warnings'}
                          {currentJob.status === 'FAILED' && 'Ingestion Failed'}
                          {currentJob.status === 'CANCELLED' && 'Job Cancelled'}
                        </h4>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] mt-0.5">
                          <span className="font-cormorant font-medium text-[#334155]">
                            File: {currentJob.fileName}
                          </span>
                          <span>•</span>
                          <span className="rounded-md bg-white border border-gray-200 px-2 py-0.5 font-cormorant font-bold text-[#0F172A] shadow-2xs">
                            Size: {formatFileSize(currentJob.fileSize)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {!isJobRunning && (
                        <button
                          type="button"
                          onClick={handleReset}
                          className="flex items-center gap-1 rounded-lg border border-emerald-200 bg-white px-2.5 py-1 font-cormorant text-xs font-semibold text-forest-green hover:bg-emerald-50 transition cursor-pointer shadow-xs"
                          title="Upload another price list"
                        >
                          <Upload size={13} />
                          <span>New File</span>
                        </button>
                      )}
                      <span
                        className={`rounded-full px-3 py-1 font-cormorant text-xs font-bold ${currentJob.status === 'COMPLETED'
                          ? 'bg-green-100 text-green-800'
                          : currentJob.status === 'PARTIAL'
                            ? 'bg-amber-100 text-amber-800'
                            : currentJob.status === 'FAILED'
                              ? 'bg-red-100 text-red-800'
                              : 'bg-blue-100 text-blue-800'
                        }`}
                      >
                        {currentJob.status}
                      </span>
                    </div>
                  </div>

                  {/* Metrics Badges */}
                  <div className="grid grid-cols-4 gap-2 pt-1">
                    <div className="rounded-xl bg-white p-3 border border-gray-100 text-center">
                      <p className="font-cormorant text-xs text-[#64748B]">Total Lines</p>
                      <p className="font-cormorant text-lg font-bold text-[#0F172A]">
                        {currentJob.totalRows || currentJob.processedRows || 0}
                      </p>
                    </div>
                    <div className="rounded-xl bg-white p-3 border border-green-100 text-center">
                      <p className="font-cormorant text-xs text-green-700">Created</p>
                      <p className="font-cormorant text-lg font-bold text-green-700">
                        {currentJob.successfulRows || 0}
                      </p>
                    </div>
                    <div className="rounded-xl bg-white p-3 border border-blue-100 text-center">
                      <p className="font-cormorant text-xs text-blue-700">Updated</p>
                      <p className="font-cormorant text-lg font-bold text-blue-700">
                        {currentJob.updatedRows || 0}
                      </p>
                    </div>
                    <div className="rounded-xl bg-white p-3 border border-red-100 text-center">
                      <p className="font-cormorant text-xs text-red-600">Failed/Invalid</p>
                      <p className="font-cormorant text-lg font-bold text-red-600">
                        {currentJob.failedRows || 0}
                      </p>
                    </div>
                  </div>

                  {/* Error Inspection Toggle */}
                  {currentJob.errors && currentJob.errors.length > 0 && (
                    <div className="rounded-xl border border-red-200 bg-red-50/50 p-3">
                      <button
                        type="button"
                        onClick={() => setShowErrorDetails(!showErrorDetails)}
                        className="flex w-full items-center justify-between font-cormorant text-xs font-bold text-red-700 cursor-pointer"
                      >
                        <span>
                          View {currentJob.errors.length} Line Parsing Warning
                          {currentJob.errors.length > 1 ? 's' : ''}
                        </span>
                        {showErrorDetails ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                      </button>

                      {showErrorDetails && (
                        <div className="mt-3 max-h-40 overflow-y-auto space-y-1.5 pt-2 border-t border-red-100 text-left font-mono text-[11px]">
                          {currentJob.errors.map((err: ProductImportErrorItem) => (
                            <div
                              key={err.id}
                              className="rounded-md bg-white p-2 border border-red-100 text-red-800 space-y-0.5"
                            >
                              <div className="flex justify-between font-semibold">
                                <span>Line #{err.rowNumber || 'N/A'}</span>
                                <span className="text-[10px] text-red-500">{err.reason}</span>
                              </div>
                              {err.rawLine && (
                                <p className="truncate text-gray-500 font-normal">
                                  "{err.rawLine}"
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Error Message if Failed */}
                  {currentJob.errorMessage && (
                    <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-red-700 font-cormorant text-xs">
                      <p className="font-bold">Error Details:</p>
                      <p>{currentJob.errorMessage}</p>
                    </div>
                  )}
                </div>
              )}

              {/* Ingestion Rules & Features Callout */}
              <div className="rounded-2xl border border-emerald-100 bg-[#F4F9F5] p-4 text-[#2D3748]">
                <div className="flex items-start gap-2.5">
                  <Info size={18} className="text-forest-green shrink-0 mt-0.5" />
                  <div className="space-y-1 font-cormorant text-xs">
                    <p className="font-bold text-forest-green text-sm">
                      Smart Multi-Format Price List Extraction:
                    </p>
                    <ul className="list-disc pl-4 space-y-0.5 text-[#4A5568]">
                      <li>
                        <b>Excel, CSV & PDF Support:</b> Dynamic column detection for Product Name, Size/Packaging, Price, and SKU.
                      </li>
                      <li>
                        <b>Price Comparison Engine Sync:</b> Automatic replacement & deactivation of obsolete items.
                      </li>
                      <li>
                        <b>No Manual Reformatting:</b> Accepts varied supplier file layouts without prep work.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Sample Guide Download */}
              <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-white px-4 py-3">
                <div className="flex items-center gap-2">
                  <FileText size={16} className="text-[#64748B]" />
                  <span className="font-cormorant text-xs text-[#475569]">
                    Need a reference catalog structure guide?
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleDownloadSamplePdf}
                  className="flex items-center gap-1.5 font-cormorant text-xs font-semibold text-forest-green hover:underline cursor-pointer"
                >
                  <Download size={14} />
                  Download Format Guide
                </button>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-gray-100 bg-gray-50/50 px-6 py-4">
              {currentJob ? (
                <button
                  type="button"
                  onClick={handleReset}
                  disabled={isJobRunning}
                  className="flex items-center gap-1.5 rounded-xl border border-forest-green/30 bg-forest-green/10 px-3.5 py-2 font-cormorant text-xs font-bold text-forest-green hover:bg-forest-green hover:text-white transition cursor-pointer disabled:opacity-40 shadow-sm"
                >
                  <Upload size={14} />
                  Upload Another Catalog
                </button>
              ) : (
                <span className="font-cormorant text-xs text-[#94A3B8]">
                  Max file size: 50MB
                </span>
              )}

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleClose}
                  disabled={isJobRunning}
                  className="h-10 rounded-xl border border-gray-300 bg-white px-5 font-cormorant text-sm font-semibold text-[#334155] hover:bg-gray-50 transition cursor-pointer disabled:opacity-40"
                >
                  {currentJob && !isJobRunning ? 'Close' : 'Cancel'}
                </button>

                {!currentJob && (
                  <button
                    type="button"
                    onClick={handleUploadSubmit}
                    disabled={!selectedFile || isUploading}
                    className="flex h-10 items-center gap-2 rounded-xl bg-forest-green px-6 font-cormorant text-sm font-semibold text-white transition hover:bg-forest-green-hover disabled:opacity-50 shadow-sm cursor-pointer"
                  >
                    {isUploading ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Uploading...
                      </>
                    ) : (
                      <>
                        <Upload size={16} />
                        Process Price List
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PdfCatalogUploadModal;
