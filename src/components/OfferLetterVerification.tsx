import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  CheckCircle2,
  AlertCircle,
  FileText,
  FileCheck,
  Download,
  Building2,
  Mail,
  Phone,
  Calendar,
  ShieldCheck,
  Loader2,
  X,
  RefreshCw,
  Copy,
  Check,
  Clock,
  ChevronRight,
  Info
} from 'lucide-react';

export interface CompanyInfo {
  _id?: string;
  name?: string;
  email?: string;
  phone?: string;
  website?: string;
  address?: string;
}

export interface OfferFile {
  url: string;
  originalName?: string;
  size?: number;
  format?: string;
}

export interface OfferData {
  _id?: string;
  reference: string;
  status?: string;
  company?: CompanyInfo;
  file?: OfferFile;
  notes?: string;
  createdAt?: string;
  candidateName?: string;
  position?: string;
  salary?: string;
  validUntil?: string;
  [key: string]: unknown;
}

export interface OfferApiResponse {
  success: boolean;
  message?: string;
  data?: OfferData;
  errors?: unknown[];
}

export interface OfferLetterVerificationProps {
  defaultCompanyId?: string;
  initialReference?: string;
  className?: string;
  title?: string;
  subtitle?: string;
}

const DEFAULT_COMPANY_ID = '6b0814aad616ffec9c0c1a86';
const API_BASE_URL = 'https://offer-letter-app.onrender.com/api/v1/public/offers';

export const OfferLetterVerification: React.FC<OfferLetterVerificationProps> = ({
  defaultCompanyId = DEFAULT_COMPANY_ID,
  initialReference = '',
  className = '',
  title = 'Offer Letter Verification & Document Lookup',
  subtitle = 'Verify the authenticity of official employment documents, contracts, and letters issued by our organisation.'
}) => {
  const [referenceInput, setReferenceInput] = useState(initialReference.trim().toUpperCase());
  const [companyId] = useState(defaultCompanyId);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<OfferData | null>(null);
  const [lastSearchedRef, setLastSearchedRef] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [iframeError, setIframeError] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  // Sync if initialReference changes
  useEffect(() => {
    if (initialReference) {
      setReferenceInput(initialReference.trim().toUpperCase());
    }
  }, [initialReference]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Automatically convert to uppercase and trim spaces
    const cleanValue = e.target.value.trim().toUpperCase();
    setReferenceInput(cleanValue);
    if (error) setError(null);
  };

  const handleClear = () => {
    setReferenceInput('');
    setError(null);
  };

  const handleSampleClick = (sampleRef: string) => {
    setReferenceInput(sampleRef);
    executeLookup(sampleRef);
  };

  const executeLookup = async (refToSearch?: string) => {
    const rawRef = refToSearch !== undefined ? refToSearch : referenceInput;
    const trimmedRef = rawRef.trim().toUpperCase();

    if (!trimmedRef) {
      setError('Please enter a valid Offer Letter Reference Number.');
      setResult(null);
      return;
    }

    setIsLoading(true);
    setError(null);
    setIframeError(false);
    setLastSearchedRef(trimmedRef);

    try {
      const queryParams = new URLSearchParams({
        companyId: companyId.trim(),
        reference: trimmedRef
      });

      const response = await fetch(`${API_BASE_URL}?${queryParams.toString()}`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json'
        }
      });

      const json: OfferApiResponse = await response.json().catch(() => ({
        success: false,
        message: 'Unable to parse server response. Please try again.'
      }));

      if (response.ok && json.success && json.data) {
        setResult(json.data);
        setError(null);
        // Smooth scroll into view of the result card
        setTimeout(() => {
          resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 150);
      } else {
        setResult(null);
        const errMsg = json.message || (response.status === 404
          ? `Offer reference "${trimmedRef}" was not found. Please verify the code and try again.`
          : 'Unable to verify offer reference. Please check your network connection and try again.');
        setError(errMsg);
      }
    } catch (err: unknown) {
      setResult(null);
      const isTypeError = err instanceof TypeError && String(err).includes('fetch');
      setError(
        isTypeError
          ? 'Network request failed. Please check your internet connection and try again.'
          : (err instanceof Error ? err.message : 'An unexpected error occurred during verification.')
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeLookup();
  };

  const handleCopyReference = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Helper detection for PDF vs Image
  const fileUrl = result?.file?.url || '';
  const fileFormat = (result?.file?.format || '').toLowerCase();
  const cleanUrl = fileUrl.split('?')[0].toLowerCase();

  const isPdf = fileFormat === 'pdf' || cleanUrl.endsWith('.pdf') || fileUrl.includes('/pdf/');
  const isImage =
    ['png', 'jpg', 'jpeg', 'webp', 'svg', 'gif', 'avif'].includes(fileFormat) ||
    ['.png', '.jpg', '.jpeg', '.webp', '.svg', '.gif'].some((ext) => cleanUrl.endsWith(ext));

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return 'N/A';
    try {
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) return dateStr;
      return d.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      });
    } catch {
      return dateStr;
    }
  };

  const getStatusBadge = (status?: string) => {
    const s = (status || 'Approved').toLowerCase();
    if (s.includes('approv') || s.includes('accept') || s.includes('valid')) {
      return {
        bg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        dot: 'bg-emerald-500',
        label: status || 'Approved'
      };
    }
    if (s.includes('sent') || s.includes('pend') || s.includes('issue')) {
      return {
        bg: 'bg-blue-50 text-blue-700 border-blue-200',
        dot: 'bg-blue-500',
        label: status || 'Sent'
      };
    }
    if (s.includes('draft')) {
      return {
        bg: 'bg-amber-50 text-amber-700 border-amber-200',
        dot: 'bg-amber-500',
        label: status || 'Draft'
      };
    }
    return {
      bg: 'bg-slate-50 text-slate-700 border-slate-200',
      dot: 'bg-slate-500',
      label: status || 'Active'
    };
  };

  return (
    <div className={`w-full max-w-5xl mx-auto ${className}`}>
      {/* Executive Card Container */}
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200/90 overflow-hidden transition-all duration-300">
        {/* Top Decorative Header Strip */}
        <div className="h-2 w-full bg-gradient-to-r from-[#1558C9] via-indigo-600 to-[#D4FF24]" />

        {/* Section Header */}
        <div className="p-6 sm:p-8 md:p-10 border-b border-slate-100 bg-slate-50/50">
          <div className="max-w-2xl mx-auto text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-[#1558C9] bg-indigo-50 border border-indigo-100/80 shadow-xs">
              <ShieldCheck className="w-4 h-4 text-[#1558C9]" />
              <span>Official Verification Portal</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight font-display">
              {title}
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {subtitle}
            </p>
          </div>

          {/* Search Form */}
          <form onSubmit={handleSubmit} className="mt-8 max-w-2xl mx-auto">
            <div className="relative flex flex-col sm:flex-row items-stretch gap-2.5 bg-white p-2 rounded-2xl border-2 border-slate-200 shadow-md focus-within:border-[#1558C9] focus-within:ring-4 focus-within:ring-indigo-100 transition-all">
              <div className="relative flex-1 flex items-center">
                <div className="absolute left-3.5 text-slate-400 pointer-events-none">
                  <Search className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  value={referenceInput}
                  onChange={handleInputChange}
                  placeholder="Enter Reference (e.g. OFF-2026-CZY9LD)"
                  className="w-full pl-11 pr-9 py-3 text-sm sm:text-base font-mono font-medium tracking-wide text-slate-900 placeholder:text-slate-400 placeholder:font-sans focus:outline-none uppercase bg-transparent"
                  aria-label="Offer Reference Number"
                  disabled={isLoading}
                  autoComplete="off"
                  spellCheck="false"
                />
                {referenceInput && !isLoading && (
                  <button
                    type="button"
                    onClick={handleClear}
                    className="absolute right-3 p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
                    aria-label="Clear input"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <button
                type="submit"
                disabled={isLoading || !referenceInput.trim()}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-white bg-[#1558C9] hover:bg-[#0f439c] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed transition-all shadow-sm shrink-0 cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Verifying...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4 text-[#D4FF24]" />
                    <span>Verify Reference</span>
                  </>
                )}
              </button>
            </div>

            {/* Helper hints & Sample Reference */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-2 text-xs text-slate-500 font-sans">
              <span className="flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span>Reference codes are case-insensitive and match official records.</span>
              </span>

              <div className="flex items-center gap-1.5">
                <span className="text-slate-400">Sample:</span>
                <button
                  type="button"
                  onClick={() => handleSampleClick('OFF-2026-CZY9LD')}
                  className="inline-flex items-center gap-1 font-mono font-semibold text-[#1558C9] hover:text-[#0f439c] hover:underline cursor-pointer bg-indigo-50/80 px-2 py-0.5 rounded border border-indigo-100"
                >
                  <span>OFF-2026-CZY9LD</span>
                  <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Content Body: Loading, Error, or Results */}
        <div className="p-6 sm:p-8 md:p-10">
          {/* 1. Loading State */}
          {isLoading && (
            <div className="py-16 text-center space-y-4 animate-pulse">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-[#1558C9] shadow-inner">
                <Loader2 className="w-8 h-8 animate-spin" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-lg font-bold text-slate-900">
                  Contacting Verification Authority...
                </h3>
                <p className="text-sm text-slate-500 max-w-md mx-auto">
                  Validating cryptographic credentials, company authorization, and retrieving signed digital documents for reference <span className="font-mono font-semibold text-slate-700">{lastSearchedRef}</span>.
                </p>
              </div>
            </div>
          )}

          {/* 2. Error State */}
          {!isLoading && error && (
            <div className="max-w-2xl mx-auto rounded-xl border border-red-200 bg-red-50/70 p-5 sm:p-6 text-red-900 shadow-sm animate-fade-in">
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-xl bg-red-100 text-red-700 shrink-0 mt-0.5">
                  <AlertCircle className="w-6 h-6" />
                </div>
                <div className="space-y-2 flex-1">
                  <h4 className="text-base font-bold text-red-900">
                    Verification Unsuccessful
                  </h4>
                  <p className="text-sm text-red-800 leading-relaxed">
                    {error}
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-3 text-xs text-red-700">
                    <span className="font-semibold">Suggested checks:</span>
                    <ul className="list-disc list-inside space-y-0.5 text-red-600">
                      <li>Ensure there are no typographical errors in the reference code</li>
                      <li>Reference numbers typically follow the format <code className="font-mono bg-red-100/80 px-1 py-0.5 rounded">OFF-YYYY-XXXXXX</code></li>
                      <li>Contact HR or our hiring desk if you believe this is in error</li>
                    </ul>
                  </div>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => executeLookup()}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-700 hover:text-red-900 underline cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Retry Verification</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 3. Empty State (Before searching) */}
          {!isLoading && !error && !result && (
            <div className="py-12 text-center max-w-lg mx-auto space-y-4 text-slate-500">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400">
                <FileCheck className="w-7 h-7" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-slate-800">
                  Ready to Authenticate
                </h3>
                <p className="text-sm text-slate-500">
                  Input your reference code above and press <strong className="text-slate-700">Verify Reference</strong> to fetch your official offer document and employment verification records.
                </p>
              </div>
            </div>
          )}

          {/* 4. Success Result Card & Document Viewer */}
          {!isLoading && result && (
            <div ref={resultRef} className="space-y-8 animate-fade-in">
              {/* Result Summary Card */}
              <div className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm">
                {/* Header Row: Badge, Ref, Status & Actions */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-emerald-800 bg-emerald-100/90 border border-emerald-200">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>Official Record Verified</span>
                      </span>

                      {/* Status Pill */}
                      {(() => {
                        const statusConfig = getStatusBadge(result.status);
                        return (
                          <span
                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${statusConfig.bg}`}
                          >
                            <span className={`w-2 h-2 rounded-full ${statusConfig.dot}`} />
                            <span>{statusConfig.label}</span>
                          </span>
                        );
                      })()}
                    </div>

                    <div className="flex items-center gap-3">
                      <h3 className="text-2xl sm:text-3xl font-extrabold font-mono text-slate-900 tracking-tight">
                        {result.reference}
                      </h3>
                      <button
                        type="button"
                        onClick={() => handleCopyReference(result.reference)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                        title="Copy reference code"
                        aria-label="Copy reference code"
                      >
                        {copied ? (
                          <Check className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Quick Meta: Issue Date */}
                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 sm:text-right">
                    <div className="bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-100">
                      <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold flex items-center gap-1 sm:justify-end">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>Issue Date</span>
                      </div>
                      <div className="font-semibold text-slate-800 text-sm mt-0.5">
                        {formatDate(result.createdAt)}
                      </div>
                    </div>

                    {result.notes && (
                      <div className="bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-100">
                        <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold flex items-center gap-1 sm:justify-end">
                          <Clock className="w-3.5 h-3.5" />
                          <span>Notes</span>
                        </div>
                        <div className="font-medium text-slate-800 text-sm mt-0.5 max-w-[200px] truncate" title={result.notes}>
                          {result.notes}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Company Details */}
                <div className="pt-6 text-sm">
                  {/* Issuing Organisation */}
                  <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-100 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                      <Building2 className="w-4 h-4 text-[#1558C9]" />
                      <span>Issuing Entity</span>
                    </div>
                    <div className="font-bold text-slate-900 text-base">
                      {result.company?.name || 'Authorized Employer Entity'}
                    </div>
                    {result.company?.email && (
                      <div className="flex items-center gap-1.5 text-xs text-slate-600">
                        <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <a href={`mailto:${result.company.email}`} className="hover:text-[#1558C9] truncate">
                          {result.company.email}
                        </a>
                      </div>
                    )}
                    {result.company?.phone && (
                      <div className="flex items-center gap-1.5 text-xs text-slate-600">
                        <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <a href={`tel:${result.company.phone}`} className="hover:text-[#1558C9]">
                          {result.company.phone}
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>


              {fileUrl ? (
                <div className="rounded-2xl border border-slate-200/90 bg-white shadow-sm overflow-hidden">
                  {/* Viewer Toolbar */}

                  {/* Viewer Canvas */}
                  <div className="p-4 sm:p-6 bg-slate-100/60 min-h-[450px] flex items-center justify-center">
                    {/* A. PDF Iframe Embed */}
                    {isPdf && !iframeError && (
                      <div className="w-full relative">
                        <iframe
                          src={fileUrl}
                          title="Official Offer Letter Document"
                          className="w-full h-[600px] rounded-xl border border-slate-300 bg-white shadow-sm"
                          onError={() => setIframeError(true)}
                        />
                        <div className="mt-3 text-center text-xs text-slate-500">
                          <span>Having trouble viewing the PDF? </span>
                          <a
                            href={fileUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="font-semibold text-[#1558C9] hover:underline"
                          >
                            Click here to open or download directly
                          </a>
                        </div>
                      </div>
                    )}

                    {/* B. Image Preview */}
                    {isImage && (
                      <div className="w-full text-center space-y-3">
                        <img
                          src={fileUrl}
                          alt="Offer Document"
                          className="max-h-[600px] object-contain mx-auto rounded-xl shadow border border-slate-200 bg-white"
                          loading="lazy"
                        />
                        <p className="text-xs text-slate-500">
                          High-resolution official document scan rendered above.
                        </p>
                      </div>
                    )}

                    {/* C. Fallback when neither PDF nor Image, or if Iframe fails */}
                    {(!isPdf && !isImage) || iframeError ? (
                      <div className="py-12 px-6 text-center max-w-md mx-auto space-y-4">
                        <div className="w-16 h-16 mx-auto rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-[#1558C9] shadow-sm">
                          <FileText className="w-8 h-8" />
                        </div>
                        <div className="space-y-1.5">
                          <h4 className="text-base font-bold text-slate-900">
                            Download Document Directly
                          </h4>
                          <p className="text-xs text-slate-500 leading-relaxed">
                            This document format is best viewed in your native application or PDF viewer.
                          </p>
                        </div>
                        <a
                          href={fileUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-[#1558C9] hover:bg-[#0f439c] shadow transition-colors"
                        >
                          <Download className="w-4 h-4" />
                          <span>Download & Open Document</span>
                        </a>
                      </div>
                    ) : null}
                  </div>
                </div>
              ) : (
                /* No file URL attached */
                <div className="p-6 rounded-2xl border border-slate-200 bg-amber-50/60 text-amber-900 text-sm flex items-start gap-3">
                  <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold">Record Verified — No Digital Attachment Found</h5>
                    <p className="text-xs text-amber-800 mt-1">
                      This offer letter record is registered in our database, but no digital PDF/image scan is currently attached. Please contact HR if you need a re-issued copy.
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
