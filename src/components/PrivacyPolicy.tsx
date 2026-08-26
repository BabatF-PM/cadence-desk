import React, { useEffect } from "react";
import { ShieldCheck, X, Lock, Mail, Server, Cpu, KeyRound } from "lucide-react";
import { ContactUsWidget } from "./ContactUsWidget";

interface PrivacyPolicyProps {
  onClose?: () => void;
  onAccept?: () => void;
  isAccepted?: boolean;
}

export const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({
  onClose,
  onAccept,
  isAccepted: isAcceptedProp
}) => {
  const isAccepted =
    isAcceptedProp !== undefined
      ? isAcceptedProp
      : typeof localStorage !== "undefined" &&
        (localStorage.getItem("cadence_legal_accepted") === "true" ||
          localStorage.getItem("m_synchron_legal_accepted") === "true");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isAccepted && onClose) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isAccepted, onClose]);

  const handleFooterClick = () => {
    if (isAccepted) {
      if (onClose) onClose();
    } else {
      const auditRecord = {
        accepted: true,
        appName: "Cadence Desk",
        policyVersion: "v1.1-2026",
        acceptedAt: new Date().toISOString(),
        userAgent: typeof navigator !== "undefined" ? navigator.userAgent : "unknown",
        clientLocale: typeof navigator !== "undefined" ? navigator.language : "en-US"
      };

      if (typeof localStorage !== "undefined") {
        localStorage.setItem("cadence_legal_consent_audit", JSON.stringify(auditRecord));
        localStorage.setItem("cadence_legal_accepted", "true");
      }

      if (onAccept) {
        onAccept();
      } else if (onClose) {
        onClose();
      }
    }
  };

  return (
    <div
      className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-3xl overflow-hidden flex flex-col max-h-[85vh]"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Header */}
      <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 bg-indigo-500/20 rounded-lg text-indigo-400">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-100 font-mono">
              Privacy Policy
            </h2>
            <p className="text-[10px] text-slate-400 font-mono">
              Effective Date: August 25, 2026
            </p>
          </div>
        </div>
        {isAccepted && onClose && (
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Content Scroll Area */}
      <div className="p-6 overflow-y-auto space-y-6 text-slate-700 text-xs leading-relaxed font-sans">
        {/* Banner */}
        <div className="p-4 bg-indigo-50/70 border border-indigo-100 rounded-xl flex items-start gap-3 text-indigo-950">
          <Lock className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-bold text-xs text-indigo-900">Zero-Cloud, Privacy-First Architecture</h3>
            <p className="text-[11px] text-indigo-800/90 mt-0.5">
              At Cadence Desk (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;), we prioritize the privacy and security of your data. All meeting transcript processing, action item mapping, and schedule optimization occur client-side within your browser&apos;s volatile memory (RAM).
            </p>
          </div>
        </div>

        {/* Section 1 */}
        <section className="space-y-2 border-b border-slate-100 pb-4">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Server className="w-4 h-4 text-indigo-600" />
            1. Information We Process & Local Storage
          </h3>
          <p className="text-slate-600">
            Because Cadence Desk operates client-side, we do not maintain a centralized database or cloud server to store your private meeting transcripts or personal documents.
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
            <li>
              <strong className="text-slate-800">Transcripts & Meeting Content:</strong> Raw transcripts, attendee details, action items, and draft recaps exist strictly in your browser&apos;s volatile memory (RAM) during your active session.
            </li>
            <li>
              <strong className="text-slate-800">Local Browser Storage (localStorage):</strong> OAuth access tokens (e.g., <code className="bg-slate-100 px-1 py-0.5 rounded text-[10px] font-mono">google_oauth_token</code>) and on-device consent audit logs are stored strictly on your local browser.
            </li>
            <li>
              <strong className="text-slate-800">Transient Session Lifecycle:</strong> Refreshing the browser, closing the tab, or clicking &quot;Reset Workspace&quot; permanently wipes all transcript and session data from device memory.
            </li>
          </ul>
        </section>

        {/* Section 2 */}
        <section className="space-y-2 border-b border-slate-100 pb-4">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Cpu className="w-4 h-4 text-indigo-600" />
            2. Use of Artificial Intelligence & Limited Use Policy
          </h3>
          <p className="text-slate-600">
            Cadence Desk integrates with enterprise AI inference endpoints (such as Google Cloud Vertex AI / Gemini API) to perform transcript summarization and task extraction.
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
            <li>
              <strong className="text-slate-800">Zero Data Retention (ZDR):</strong> Transcripts and meeting payloads sent for AI inference are processed strictly in volatile memory during real-time generation and are immediately discarded.
            </li>
            <li>
              <strong className="text-slate-800">NO Foundation Model Training:</strong> Under our commercial API terms and the Google Workspace API User Data Policy, Google Workspace user data (including files, calendar entries, and email data) is <strong className="text-indigo-900">NEVER used, transferred, or sold</strong> to create, train, fine-tune, or improve generalized or foundational machine learning and artificial intelligence models.
            </li>
            <li>
              <strong className="text-slate-800">Mandatory Human Review:</strong> AI outputs are probabilistic. Users must review, verify, and edit all AI-generated recaps before dispatching emails or scheduling meetings.
            </li>
          </ul>
        </section>

        {/* Section 3 */}
        <section className="space-y-2 border-b border-slate-100 pb-4">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Mail className="w-4 h-4 text-indigo-600" />
            3. Google Workspace API Services & Scopes
          </h3>
          <p className="text-slate-600">
            Cadence Desk requests only the minimum necessary Google API scopes to provide core productivity features:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-slate-600">
            <li>
              <strong className="text-slate-800">Google Drive (<code className="bg-slate-100 px-1 py-0.5 rounded text-[10px] font-mono text-indigo-700">.../auth/drive.file</code>):</strong> Used solely with the native Google Picker UI to allow users to selectively import specific Google Docs, .docx files, or .txt transcripts into their local workspace. No general Drive file browsing or background storage access occurs.
            </li>
            <li>
              <strong className="text-slate-800">Google Calendar (<code className="bg-slate-100 px-1 py-0.5 rounded text-[10px] font-mono text-indigo-700">.../auth/calendar.events.readonly</code> & <code className="bg-slate-100 px-1 py-0.5 rounded text-[10px] font-mono text-indigo-700">.../auth/calendar.events.freebusy</code>):</strong> Used strictly to check attendee free/busy availability and detect calendar scheduling conflicts during meeting setup.
            </li>
            <li>
              <strong className="text-slate-800">Gmail (<code className="bg-slate-100 px-1 py-0.5 rounded text-[10px] font-mono text-indigo-700">.../auth/gmail.send</code>):</strong> Used exclusively to transmit user-approved meeting recaps and action item follow-ups directly from the user&apos;s own Gmail account. We do not read, index, or store incoming Gmail inbox messages.
            </li>
            <li>
              <strong className="text-slate-800">Google API Limited Use Compliance:</strong> Cadence Desk&apos;s use and transfer to any other app of information received from Google APIs adheres to the <a href="https://developers.google.com/workspace/terms/user-data-policy" target="_blank" rel="noopener noreferrer" className="text-indigo-600 underline font-medium hover:text-indigo-800">Google Workspace API User Data and Developer Policy</a>, including the Limited Use requirements.
            </li>
          </ul>
        </section>

        {/* Section 4 */}
        <section className="space-y-2 border-b border-slate-100 pb-4">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-indigo-600" />
            4. Data Protection & Security Mechanisms for Sensitive Data
          </h3>
          <p className="text-slate-600">
            We employ rigorous administrative, technical, and physical safeguards to protect your sensitive information:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
            <li>
              <strong className="text-slate-800">Encryption in Transit:</strong> All communication between your client browser, Google APIs, and AI inference endpoints is strictly enforced over TLS 1.3 / HTTPS encrypted tunnels.
            </li>
            <li>
              <strong className="text-slate-800">Data at Rest & Token Protection:</strong> Cadence Desk operates a zero-cloud architecture. Transient cached session data and local OAuth credentials stored on client devices utilize platform-level encryption (including standard AES-256 device encryption where supported by your operating system) and are never persisted to secondary servers or external databases.
            </li>
            <li>
              <strong className="text-slate-800">Access Control & Principle of Least Privilege:</strong> API operations are executed strictly per user action. We do not sell user data, nor do we share information with data brokers or advertising platforms.
            </li>
          </ul>
        </section>

        {/* Section 5 */}
        <ContactUsWidget
          sectionTitle="5. Contact Us"
          description="For support, data inquiries, or privacy compliance questions, reach out to us:"
        />
      </div>

      {/* Footer */}
      <div className="px-6 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-mono shrink-0">
        <span>Cadence Desk Terms & Policies</span>
        {onClose && (
          <button
            onClick={handleFooterClick}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-4 py-1.5 rounded-lg text-xs transition-colors cursor-pointer"
          >
            {isAccepted ? "Close Privacy Policy" : "Accept & Close Privacy Policy"}
          </button>
        )}
      </div>
    </div>
  );
};

export default PrivacyPolicy;