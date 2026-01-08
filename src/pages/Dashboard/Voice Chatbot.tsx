import { useState, JSX } from "react";
import {
  Mic,
  Upload,
  Phone,
  Settings,
  TestTube,
  BarChart3,
  ChevronRight,
  ChevronLeft,
  CheckCircle,
  AlertCircle
} from "lucide-react";

// --- DATA CONSTANTS ---

const LANGUAGES: Record<string, string> = {
  "en-US": "English (US)",
  "en-GB": "English (UK)",
  "en-AU": "English (Australia)",
  "en-IN": "English (India)",
  "hi-IN": "Hindi (India)",
  "es-ES": "Spanish (Spain)",
  "es-US": "Spanish (US)",
  "es-MX": "Spanish (Mexico)",
  "fr-FR": "French (France)",
  "fr-CA": "French (Canada)",
  "de-DE": "German (Germany)",
  "pt-BR": "Portuguese (Brazil)",
  "pt-PT": "Portuguese (Portugal)",
  "it-IT": "Italian (Italy)",
  "ja-JP": "Japanese (Japan)",
  "ko-KR": "Korean (South Korea)",
  "cmn-CN": "Chinese Mandarin",
  "nl-NL": "Dutch (Netherlands)",
  "da-DK": "Danish (Denmark)",
  "nb-NO": "Norwegian (Norway)",
  "sv-SE": "Swedish (Sweden)",
  "pl-PL": "Polish (Poland)",
  "ru-RU": "Russian (Russia)",
  "tr-TR": "Turkish (Turkey)",
  "ro-RO": "Romanian (Romania)",
  "is-IS": "Icelandic (Iceland)",
  "cy-GB": "Welsh (Wales)",
  "arb": "Arabic"
};

const VOICE_AVAILABILITY: Record<string, string[]> = {
  "en-US": ["WOMAN", "MAN"],
  "en-GB": ["WOMAN", "MAN"],
  "en-AU": ["WOMAN", "MAN"],
  "en-IN": ["WOMAN"],
  "hi-IN": ["WOMAN"],
  "es-ES": ["WOMAN", "MAN"],
  "es-US": ["WOMAN", "MAN"],
  "es-MX": ["WOMAN"],
  "fr-FR": ["WOMAN", "MAN"],
  "fr-CA": ["WOMAN"],
  "de-DE": ["WOMAN", "MAN"],
  "pt-BR": ["WOMAN", "MAN"],
  "pt-PT": ["WOMAN", "MAN"],
  "it-IT": ["WOMAN", "MAN"],
  "ja-JP": ["WOMAN", "MAN"],
  "ko-KR": ["WOMAN"],
  "cmn-CN": ["WOMAN"],
  "nl-NL": ["WOMAN", "MAN"],
  "da-DK": ["WOMAN", "MAN"],
  "nb-NO": ["WOMAN"],
  "sv-SE": ["WOMAN"],
  "pl-PL": ["WOMAN", "MAN"],
  "ru-RU": ["WOMAN", "MAN"],
  "tr-TR": ["WOMAN"],
  "ro-RO": ["WOMAN"],
  "is-IS": ["WOMAN", "MAN"],
  "cy-GB": ["WOMAN"],
  "arb": ["WOMAN"]
};

// --- TYPES ---

type Step = 1 | 2 | 3 | 4 | 5 | 6 | 7;

type VoiceConfig = {
  languageCode: string;
  voiceType: string;
  fallback: string;
  welcome: string;
};

type BotInfo = {
  botName: string;
  companyName: string;
  owner?: string;
};

// --- MAIN COMPONENT ---

export default function VoiceBotSetupFlow(): JSX.Element {
  const [step, setStep] = useState<Step>(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Step 1: Info
  const [botInfo, setBotInfo] = useState<BotInfo>({
    botName: "",
    companyName: "",
    owner: "",
  });

  // Step 2: Docs
  const [websiteURL, setWebsiteURL] = useState("");
  const [files, setFiles] = useState<FileList | null>(null);

  // Step 3: Voice
  const [voiceConfig, setVoiceConfig] = useState<VoiceConfig>({
    languageCode: "en-IN",
    voiceType: "WOMAN",
    fallback: "I'm sorry, I don't have enough information to answer that question.",
    welcome: "Hello! This is your AI assistant calling from {{company_name}}. How can I help you today?",
  });

  // Step 4: Test
  const [testNumber, setTestNumber] = useState("");

  // Step 5: Bulk
  const [bulkMode, setBulkMode] = useState<"manual" | "excel">("excel");
  const [excelFile, setExcelFile] = useState<File | null>(null);
  const [manualRecipients, setManualRecipients] = useState("");

  // Step 6: Analytics
  const [analyticsPhone, setAnalyticsPhone] = useState("");


  const next = () => setStep((prev) => Math.min(7, prev + 1) as Step);
  const prev = () => setStep((prev) => Math.max(1, prev - 1) as Step);

  const handleCreateBot = () => {
    if (!botInfo.botName || !botInfo.companyName) {
      setError("Please fill Bot Name and Company Name.");
      return;
    }
    setLoading(true);
    setError("");
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSuccessMsg("Voice Bot created! API key generated.");
      next();
    }, 1000);
  };

  const handleProcessDocs = () => {
    if (!websiteURL && (!files || files.length === 0)) {
      setError("Provide a website URL or upload documents.");
      return;
    }
    setLoading(true);
    setError("");
    setTimeout(() => {
      setLoading(false);
      setSuccessMsg("Knowledge base processed successfully.");
      next();
    }, 1500);
  };

  const handleSaveVoice = () => {
    setLoading(true);
    setError("");
    setTimeout(() => {
      setLoading(false);
      setSuccessMsg("Voice configuration saved.");
      next();
    }, 800);
  };

  // Helper for voice filtering
  const availableVoices = VOICE_AVAILABILITY[voiceConfig.languageCode] || ["WOMAN"];

  return (
    <div className="min-h-screen w-full p-6 md:p-10 bg-gradient-to-br from-gray-100 via-white to-gray-200 dark:from-[#0d1117] dark:via-[#0c0f14] dark:to-[#080a0e] transition-all duration-500">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold mb-4 bg-gradient-to-r from-indigo-500 to-fuchsia-500 text-transparent bg-clip-text">
            Voice Bot Setup Flow
          </h1>
          <p className="text-gray-700 dark:text-gray-400">Configure your AI voice assistant in 7 easy steps</p>
        </div>

        {/* Step Indicators */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          {[1, 2, 3, 4, 5, 6, 7].map((s) => (
            <button
              key={s}
              onClick={() => setStep(s as Step)}
              className={`w-12 h-12 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${s === step
                ? "bg-gradient-to-r from-indigo-600 to-fuchsia-500 text-white shadow-lg scale-110"
                : s < step
                  ? "bg-green-500 text-white"
                  : "bg-white dark:bg-gray-800 text-gray-400 border border-gray-200 dark:border-gray-700 hover:border-indigo-400"
                }`}
            >
              {s < step ? <CheckCircle size={20} /> : s}
            </button>
          ))}
        </div>

        {/* Main Content Card */}
        <div className="bg-white/85 dark:bg-white/10 backdrop-blur-xl border border-gray-200 dark:border-gray-700 rounded-3xl p-8 shadow-2xl transition-all duration-500">

          {/* Messages */}
          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
              <AlertCircle size={20} /> {error}
            </div>
          )}
          {successMsg && (
            <div className="mb-6 p-4 rounded-xl bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
              <CheckCircle size={20} /> {successMsg}
            </div>
          )}

          {/* Stepper Content */}
          <div className="min-h-[400px]">
            {step === 1 && (
              <div className="animate-in fade-in slide-in-from-right-4">
                <StepHeader icon={<Mic className="text-indigo-500" />} title="Create Voice Bot" step={1} />
                <div className="space-y-6">
                  <FormInput
                    label="Bot Name"
                    placeholder="e.g., SalesVoiceBot"
                    value={botInfo.botName}
                    onChange={(val) => setBotInfo({ ...botInfo, botName: val })}
                  />
                  <FormInput
                    label="Company Name"
                    placeholder="e.g., Your Company Inc."
                    value={botInfo.companyName}
                    onChange={(val) => setBotInfo({ ...botInfo, companyName: val })}
                  />
                  <FormInput
                    label="Owner (Optional)"
                    placeholder="e.g., John Doe"
                    value={botInfo.owner || ""}
                    onChange={(val) => setBotInfo({ ...botInfo, owner: val })}
                  />
                  <GradientButton text={loading ? "Creating..." : "Create Voice Bot & Next"} onClick={handleCreateBot} disabled={loading} />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="animate-in fade-in slide-in-from-right-4">
                <StepHeader icon={<Upload className="text-blue-500" />} title="Upload Knowledge Base" step={2} />
                <div className="space-y-6">
                  <FormInput
                    label="Website URL"
                    placeholder="https://yourcompany.com/kb"
                    value={websiteURL}
                    onChange={(val) => setWebsiteURL(val)}
                  />
                  <div className="text-center text-gray-500 dark:text-gray-400 my-2">OR</div>
                  <div className="space-y-2">
                    <div className="text-sm font-medium text-gray-700 dark:text-gray-300">Upload Documents</div>
                    <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-2xl hover:border-indigo-500 dark:hover:border-indigo-400 bg-gray-50 dark:bg-gray-900/30 transition-all cursor-pointer">
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <Upload className="w-8 h-8 mb-3 text-gray-400" />
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {files ? `${files.length} files selected` : "PDF, DOCX, TXT, CSV"}
                        </p>
                      </div>
                      <input type="file" multiple className="hidden" onChange={(e) => setFiles(e.target.files)} />
                    </label>
                  </div>
                  <GradientButton text={loading ? "Processing..." : "Process Documents & Next"} onClick={handleProcessDocs} disabled={loading} />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="animate-in fade-in slide-in-from-right-4">
                <StepHeader icon={<Settings className="text-purple-500" />} title="Configure Voice Settings" step={3} />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Language</label>
                    <select
                      value={voiceConfig.languageCode}
                      onChange={(e) => {
                        const code = e.target.value;
                        const available = VOICE_AVAILABILITY[code] || ["WOMAN"];
                        setVoiceConfig({
                          ...voiceConfig,
                          languageCode: code,
                          voiceType: available.includes(voiceConfig.voiceType) ? voiceConfig.voiceType : available[0]
                        });
                      }}
                      className="w-full rounded-xl p-3 text-gray-900 dark:text-white bg-white/90 dark:bg-[#0f131a] border border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-indigo-400 outline-none transition-all"
                    >
                      {Object.entries(LANGUAGES).map(([code, name]) => (
                        <option key={code} value={code} className="dark:bg-[#0f131a]">{name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Voice Type</label>
                    <select
                      value={voiceConfig.voiceType}
                      onChange={(e) => setVoiceConfig({ ...voiceConfig, voiceType: e.target.value })}
                      className="w-full rounded-xl p-3 text-gray-900 dark:text-white bg-white/90 dark:bg-[#0f131a] border border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-indigo-400 outline-none transition-all"
                    >
                      {availableVoices.map((v) => (
                        <option key={v} value={v} className="dark:bg-[#0f131a]">{v}</option>
                      ))}
                    </select>
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Fallback Response</label>
                    <textarea
                      className="w-full rounded-xl p-3 text-gray-900 dark:text-white bg-white/90 dark:bg-[#0f131a] border border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-indigo-400 outline-none transition-all h-24"
                      value={voiceConfig.fallback}
                      onChange={(e) => setVoiceConfig({ ...voiceConfig, fallback: e.target.value })}
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Outbound Welcome Message</label>
                    <textarea
                      className="w-full rounded-xl p-3 text-gray-900 dark:text-white bg-white/90 dark:bg-[#0f131a] border border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-indigo-400 outline-none transition-all h-24"
                      value={voiceConfig.welcome}
                      onChange={(e) => setVoiceConfig({ ...voiceConfig, welcome: e.target.value })}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <GradientButton text="Save Configuration & Next" onClick={handleSaveVoice} />
                  </div>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="animate-in fade-in slide-in-from-right-4">
                <StepHeader icon={<TestTube className="text-green-500" />} title="Test Voice Bot" step={4} />
                <div className="space-y-6">
                  <FormInput
                    label="Test Phone Number"
                    placeholder="+919876543210"
                    value={testNumber}
                    onChange={setTestNumber}
                  />
                  <div className="bg-gray-50 dark:bg-gray-900/50 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 space-y-3">
                    <h4 className="font-semibold text-gray-800 dark:text-gray-200">How testing works:</h4>
                    <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                      <li className="flex items-center gap-2"><CheckCircle size={14} className="text-green-500" /> We call your number immediately</li>
                      <li className="flex items-center gap-2"><CheckCircle size={14} className="text-green-500" /> Use your knowledge base to chat</li>
                      <li className="flex items-center gap-2"><CheckCircle size={14} className="text-green-500" /> Free test balance: $5.00</li>
                    </ul>
                  </div>
                  <GradientButton text="Make Test Call" onClick={() => next()} />
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="animate-in fade-in slide-in-from-right-4">
                <StepHeader icon={<Phone className="text-emerald-500" />} title="Initiate Bulk Calls" step={5} />
                <div className="space-y-6">
                  <div className="flex bg-gray-100 dark:bg-gray-900 p-1 rounded-xl">
                    <button
                      className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${bulkMode === "excel" ? "bg-white dark:bg-gray-800 shadow text-indigo-600" : "text-gray-500"}`}
                      onClick={() => setBulkMode("excel")}
                    >
                      Excel Upload
                    </button>
                    <button
                      className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${bulkMode === "manual" ? "bg-white dark:bg-gray-800 shadow text-indigo-600" : "text-gray-500"}`}
                      onClick={() => setBulkMode("manual")}
                    >
                      Manual Entry
                    </button>
                  </div>

                  {bulkMode === "excel" ? (
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Upload CSV/Excel</label>
                      <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-2xl hover:border-indigo-500 bg-gray-50 dark:bg-gray-900/30 transition-all cursor-pointer">
                        <Upload className="w-8 h-8 mb-2 text-gray-400" />
                        <span className="text-sm text-gray-500">{excelFile ? excelFile.name : "upload.csv or numbers.xlsx"}</span>
                        <input type="file" className="hidden" onChange={(e) => setExcelFile(e.target.files?.[0] || null)} />
                      </label>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Manual Entry</label>
                      <textarea
                        className="w-full rounded-xl p-3 text-gray-900 dark:text-white bg-white/50 dark:bg-[#0f131a] border border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-indigo-400 outline-none transition-all h-32"
                        placeholder="Name, Number\nJohn Doe, +919876543210"
                        value={manualRecipients}
                        onChange={(e) => setManualRecipients(e.target.value)}
                      />
                    </div>
                  )}
                  <GradientButton text="Start Bulk Campaign" onClick={() => next()} />
                </div>
              </div>
            )}

            {step === 6 && (
              <div className="animate-in fade-in slide-in-from-right-4">
                <StepHeader icon={<BarChart3 className="text-orange-500" />} title="Call Analytics" step={6} />
                <div className="space-y-6">
                  <div className="flex gap-2">
                    <input
                      className="flex-1 rounded-xl p-3 text-gray-900 dark:text-white bg-white/50 dark:bg-[#0f131a] border border-gray-300 dark:border-gray-700 outline-none focus:ring-2 focus:ring-indigo-400"
                      placeholder="Search by phone number..."
                      value={analyticsPhone}
                      onChange={(e) => setAnalyticsPhone(e.target.value)}
                    />
                    <button className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium transition-all">Search</button>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <StatCard label="Total Calls" value="124" />
                    <StatCard label="Avg Duration" value="1:45" />
                    <StatCard label="Interested" value="42%" color="text-green-500" />
                    <StatCard label="Sentiment" value="Positive" color="text-blue-500" />
                  </div>
                  <div className="h-48 flex items-center justify-center border border-dashed border-gray-200 dark:border-gray-700 rounded-2xl bg-gray-50/50 dark:bg-gray-900/30">
                    <div className="text-center">
                      <BarChart3 className="w-10 h-10 mx-auto mb-2 text-gray-300" />
                      <p className="text-sm text-gray-500">Global analytics chart will appear here after data processing</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 7 && (
              <div className="animate-in fade-in slide-in-from-right-4">
                <StepHeader icon={<Settings className="text-indigo-500" />} title="Finalize Configuration" step={7} />
                <div className="space-y-6">
                  <div className="p-6 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl border border-indigo-100 dark:border-indigo-800">
                    <p className="text-indigo-800 dark:text-indigo-300 text-sm italic">
                      "All systems are operational. Your bot is using specialized RAG (Retrieval Augmented Generation) to answer using your uploaded documents."
                    </p>
                  </div>
                  <div className="space-y-4">
                    <GradientButton text="Go to Dashboard" onClick={() => setStep(1)} />
                    <button className="w-full py-4 text-sm text-gray-500 hover:text-indigo-500 transition-colors">Download Integration SDK</button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer Nav */}
          <div className="mt-12 pt-8 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
            <button
              onClick={prev}
              disabled={step === 1}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 disabled:opacity-30 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all"
            >
              <ChevronLeft size={20} /> Previous
            </button>
            <div className="text-sm font-medium text-gray-400">Step {step} of 7</div>
            <button
              onClick={next}
              disabled={step === 7}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 disabled:opacity-30 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all font-medium"
            >
              Next <ChevronRight size={20} />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

// --- SUB-COMPONENTS ---

function StepHeader({ icon, title, step }: { icon: React.ReactNode, title: string, step: number }) {
  return (
    <div className="flex items-center gap-4 mb-8">
      <div className="p-4 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
        {icon}
      </div>
      <div>
        <div className="text-xs font-bold text-indigo-500 uppercase tracking-wider">Step {step}</div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{title}</h2>
      </div>
    </div>
  );
}

function FormInput({ label, placeholder, value, onChange }: { label: string, placeholder: string, value: string, onChange: (val: string) => void }) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</label>
      <input
        className="w-full rounded-xl p-3 text-gray-900 dark:text-white bg-white/90 dark:bg-[#0f131a] border border-gray-300 dark:border-gray-700 outline-none focus:ring-2 focus:ring-indigo-400 transition-all font-medium"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

function GradientButton({ text, onClick, disabled }: { text: string, onClick: () => void, disabled?: boolean }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="w-full py-4 mt-2 rounded-xl font-bold text-white bg-gradient-to-r from-indigo-600 to-fuchsia-600 shadow-lg hover:shadow-indigo-500/20 hover:scale-[1.01] active:scale-95 disabled:opacity-50 transition-all duration-300"
    >
      {text}
    </button>
  );
}

function StatCard({ label, value, color = "text-gray-900 dark:text-white" }: { label: string, value: string, color?: string }) {
  return (
    <div className="p-4 rounded-2xl bg-white/50 dark:bg-gray-800/30 border border-gray-100 dark:border-gray-700 text-center">
      <div className="text-xs text-gray-500 mb-1">{label}</div>
      <div className={`text-xl font-bold ${color}`}>{value}</div>
    </div>
  );
}
