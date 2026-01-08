import React, { useState, useRef } from "react";
import {
  Upload,
  Settings,
  Code,
  MessageSquare,
  Trash2,
  Send,
  CheckCircle,
  FileText,
  ChevronRight,
  ChevronLeft
} from "lucide-react";

type Step = 1 | 2 | 3 | 4 | 5;

const WebsiteLiveChatbot: React.FC = () => {
  const [activeStep, setActiveStep] = useState<Step>(1);
  const [botName, setBotName] = useState("");
  const [knowledgeUrl, setKnowledgeUrl] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [fallback, setFallback] = useState("");
  const [chatInput, setChatInput] = useState("");
  const [integrationUrl, setIntegrationUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) setFiles(Array.from(e.target.files));
  };

  const next = () => setActiveStep((prev) => Math.min(5, prev + 1) as Step);
  const prev = () => setActiveStep((prev) => Math.max(1, prev - 1) as Step);

  const simulateLoading = (msg: string) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccessMsg(msg);
      setTimeout(() => setSuccessMsg(""), 3000);
      next();
    }, 1200);
  };

  return (
    <div className="min-h-screen w-full p-6 md:p-10 bg-gradient-to-br from-gray-100 via-white to-gray-200 dark:from-[#0d1117] dark:via-[#0c0f14] dark:to-[#080a0e] transition-all duration-500">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold mb-4 bg-gradient-to-r from-indigo-500 to-fuchsia-500 text-transparent bg-clip-text">
            Website Chatbot Setup
          </h1>
          <p className="text-gray-700 dark:text-gray-400">Deploy a customized AI chatbot to your website in minutes</p>
        </div>

        {/* Step Indicators */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          {[1, 2, 3, 4, 5].map((s) => (
            <button
              key={s}
              onClick={() => setActiveStep(s as Step)}
              className={`w-12 h-12 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${s === activeStep
                ? "bg-gradient-to-r from-indigo-600 to-fuchsia-500 text-white shadow-lg scale-110"
                : s < activeStep
                  ? "bg-green-500 text-white"
                  : "bg-white dark:bg-gray-800 text-gray-400 border border-gray-200 dark:border-gray-700 hover:border-indigo-400"
                }`}
            >
              {s < activeStep ? <CheckCircle size={20} /> : s}
            </button>
          ))}
        </div>

        {/* Main Content Card */}
        <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl border border-gray-200 dark:border-gray-700 rounded-3xl p-8 shadow-2xl transition-all duration-500 min-h-[500px] flex flex-col">

          {/* Status Messages */}
          {successMsg && (
            <div className="mb-6 p-4 rounded-xl bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
              <CheckCircle size={20} /> {successMsg}
            </div>
          )}

          <div className="flex-1">
            {activeStep === 1 && (
              <div className="animate-in fade-in slide-in-from-right-4 space-y-6">
                <StepTitle icon={<MessageSquare className="text-indigo-500" />} title="Create Website Bot" />
                <FormInput
                  label="Bot Name"
                  placeholder="e.g., Nexus AI"
                  value={botName}
                  onChange={(e) => setBotName(e.target.value)}
                />
                <GradientButton
                  text={loading ? "Generating..." : "Create Bot & Generate API Key"}
                  onClick={() => simulateLoading("Bot created! API key generated.")}
                  disabled={loading || !botName}
                />
              </div>
            )}

            {activeStep === 2 && (
              <div className="animate-in fade-in slide-in-from-right-4 space-y-6">
                <StepTitle icon={<Upload className="text-blue-500" />} title="Upload Knowledge Base" />
                <FormInput
                  label="Knowledge Base URL"
                  placeholder="https://yourwebsite.com/faq"
                  value={knowledgeUrl}
                  onChange={(e) => setKnowledgeUrl(e.target.value)}
                />
                <div className="text-center text-gray-500 dark:text-gray-400 font-medium">OR</div>
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-2xl hover:border-indigo-500 dark:hover:border-indigo-400 bg-gray-50 dark:bg-gray-900/30 transition-all cursor-pointer group"
                >
                  <Upload className="w-10 h-10 mb-3 text-gray-400 group-hover:text-indigo-500 transition-colors" />
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {files.length > 0 ? `${files.length} documents selected` : "Drag & drop or click to upload PDF, DOCX, TXT"}
                  </p>
                  <input ref={fileInputRef} type="file" multiple className="hidden" onChange={handleFileChange} />
                </div>
                {files.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
                    {files.map((file) => (
                      <div key={file.name} className="flex items-center gap-2 p-2 rounded-lg bg-gray-100 dark:bg-white/5 text-xs text-gray-600 dark:text-gray-300">
                        <FileText size={14} /> {file.name}
                      </div>
                    ))}
                  </div>
                )}
                <GradientButton
                  text={loading ? "Processing..." : "Process & Upload Knowledge"}
                  onClick={() => simulateLoading("Knowledge base successfully indexed.")}
                  disabled={loading || (!knowledgeUrl && files.length === 0)}
                />
              </div>
            )}

            {activeStep === 3 && (
              <div className="animate-in fade-in slide-in-from-right-4 space-y-6">
                <StepTitle icon={<Settings className="text-purple-500" />} title="Customize Fallback" />
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Fallback Response</label>
                  <textarea
                    className="w-full rounded-xl p-4 text-gray-900 dark:text-white bg-white/50 dark:bg-[#0f131a] border border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-indigo-400 outline-none transition-all h-32"
                    placeholder="Sorry, I don't know the answer to that."
                    value={fallback}
                    onChange={(e) => setFallback(e.target.value)}
                  />
                  <p className="text-xs text-gray-600 dark:text-gray-500">This message is shown when the AI doesn't find a relevant answer in your KB.</p>
                </div>
                <GradientButton
                  text={loading ? "Saving..." : "Update Fallback Response"}
                  onClick={() => simulateLoading("Fallback updated.")}
                  disabled={loading}
                />
              </div>
            )}

            {activeStep === 4 && (
              <div className="animate-in fade-in slide-in-from-right-4 space-y-6">
                <StepTitle icon={<Code className="text-indigo-500" />} title="Integration Code" />
                <FormInput
                  label="Your Website URL"
                  placeholder="https://your-website.com"
                  value={integrationUrl}
                  onChange={(e) => setIntegrationUrl(e.target.value)}
                />
                <GradientButton
                  text="Generate Snippet"
                  onClick={() => simulateLoading("Integration code generated.")}
                  disabled={!integrationUrl}
                />
                {integrationUrl && (
                  <div className="p-4 rounded-xl bg-gray-900 text-green-400 font-mono text-xs overflow-x-auto border border-gray-800">
                    {`<script src="https://geminichatx.js" data-id="BOT-${botName || 'ID'}"></script>`}
                  </div>
                )}
              </div>
            )}

            {activeStep === 5 && (
              <div className="animate-in fade-in slide-in-from-right-4 h-full flex flex-col">
                <StepTitle icon={<MessageSquare className="text-green-500" />} title="Test Your Bot" />

                {/* Enhanced Chat Interface */}
                <div className="flex-1 flex flex-col bg-gray-50/50 dark:bg-gray-900/50 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden min-h-[300px]">
                  {/* Chat Header */}
                  <div className="p-4 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold text-xs">
                        {botName?.[0] || "B"}
                      </div>
                      <div>
                        <div className="text-xs font-bold dark:text-white">{botName || "AI Assistant"}</div>
                        <div className="text-[10px] text-green-500 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span> Online
                        </div>
                      </div>
                    </div>
                    <button onClick={() => setChatInput("")} className="text-gray-400 hover:text-red-500 transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>

                  {/* Chat Content */}
                  <div className="flex-1 p-4 space-y-4 overflow-y-auto">
                    <div className="flex justify-start">
                      <div className="max-w-[80%] p-3 rounded-2xl rounded-tl-none bg-white dark:bg-gray-800 text-sm text-gray-700 dark:text-gray-300 shadow-sm border border-gray-100 dark:border-gray-700">
                        Hello! I'm {botName || "your AI assistant"}. How can I help you today?
                      </div>
                    </div>
                    {chatInput && (
                      <div className="flex justify-end">
                        <div className="max-w-[80%] p-3 rounded-2xl rounded-tr-none bg-indigo-600 text-sm text-white shadow-md">
                          {chatInput}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Chat Input */}
                  <div className="p-4 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Type a message..."
                        className="flex-1 bg-gray-100 dark:bg-gray-900 border-none rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                      />
                      <button className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white hover:bg-indigo-700 transition-colors">
                        <Send size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer Navigation */}
          <div className="mt-8 pt-8 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
            <button
              onClick={prev}
              disabled={activeStep === 1}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 disabled:opacity-30 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all font-medium"
            >
              <ChevronLeft size={20} /> Previous
            </button>
            <div className="hidden sm:block text-sm font-medium text-gray-400">Step {activeStep} of 5</div>
            <button
              onClick={next}
              disabled={activeStep === 5}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 disabled:opacity-30 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all font-medium"
            >
              Next <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* --- UI HELPERS --- */

const StepTitle = ({ icon, title }: { icon: React.ReactNode, title: string }) => (
  <div className="flex items-center gap-4 mb-2">
    <div className="p-4 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
      {icon}
    </div>
    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{title}</h2>
  </div>
);

const FormInput = ({ label, placeholder, value, onChange }: { label: string, placeholder: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) => (
  <div className="space-y-2">
    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</label>
    <input
      className="w-full rounded-xl p-4 text-gray-900 dark:text-white bg-white/90 dark:bg-[#0f131a] border border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-indigo-400 outline-none transition-all"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
    />
  </div>
);

const GradientButton = ({ text, onClick, disabled }: { text: string, onClick: () => void, disabled?: boolean }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className="w-full py-4 mt-2 rounded-xl font-bold text-white bg-gradient-to-r from-indigo-600 to-fuchsia-600 shadow-lg hover:shadow-indigo-500/20 hover:scale-[1.01] active:scale-95 disabled:opacity-50 transition-all duration-300"
  >
    {text}
  </button>
);

export default WebsiteLiveChatbot;
