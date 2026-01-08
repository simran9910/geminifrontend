import React, { useState, useRef, useEffect } from "react";
import {
  Upload,
  CheckCircle,
  AlertCircle,
  Smartphone,
  MessageSquare,
  BookOpen,
  Settings,
  Copy,
  ExternalLink,
  Loader2,
  X
} from "lucide-react";
import { whatsappService } from "../../services/whatsappService";
import { useAuth } from "../../context/AuthContext";

const Notification = ({ message, type, onClose }: { message: string; type: 'success' | 'error'; onClose: () => void }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onClose, 300);
    }, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`fixed top-6 right-6 z-[9999] flex items-center gap-4 p-5 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] border-2 backdrop-blur-xl transition-all duration-300 transform ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
      } ${type === 'success'
        ? 'bg-emerald-600/95 text-white border-emerald-400/50 shadow-emerald-500/20'
        : 'bg-red-600/95 text-white border-red-400/50 shadow-red-500/20'
      }`}>
      <div className="bg-white/20 p-2 rounded-full flex-shrink-0">
        {type === 'success' ? <CheckCircle size={24} /> : <AlertCircle size={24} />}
      </div>
      <div className="flex flex-col pr-4 min-w-[200px]">
        <span className="font-bold text-lg leading-tight uppercase tracking-tight">{type === 'success' ? 'Success' : 'Attention'}</span>
        <span className="font-medium opacity-95 text-sm">{message}</span>
      </div>
      <button
        onClick={() => {
          setIsVisible(false);
          setTimeout(onClose, 300);
        }}
        className="ml-auto hover:bg-white/20 p-2 rounded-xl transition-colors shrink-0"
      >
        <X size={20} />
      </button>
    </div>
  );
};

const WhatsAppSetup: React.FC = () => {
  const { user } = useAuth();
  const [botName, setBotName] = useState("");
  const [newFallback, setNewFallback] = useState("I'm sorry, I didn't understand that. Can you rephrase?");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [files, setFiles] = useState<File[]>([]);

  // State for API integration
  const [loading, setLoading] = useState(false);
  const [createdBotId, setCreatedBotId] = useState<number | null>(null);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const showNotification = (message: string, type: 'success' | 'error') => {
    setNotification({ message, type });
  };

  const handleCreateBot = async () => {
    if (!botName) {
      showNotification("Please enter a Bot Name", "error");
      return;
    }
    setLoading(true);
    try {
      console.log("Creating WhatsApp bot with name:", botName, "and owner:", user?.email);
      const result = await whatsappService.createBot({
        name: botName,
        owner: user?.email || "guest",
        fallback_response: newFallback
      });
      console.log("Bot creation success:", result);
      setCreatedBotId(result.id || result.bot_id);
      showNotification(`Bot "${botName}" created successfully!`, "success");
    } catch (err: any) {
      console.error("Bot creation failed detail:", err);
      showNotification(err.message || "Failed to create bot.", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleStartOAuth = () => {
    if (!createdBotId) {
      showNotification("Create a bot first in the previous step!", "error");
      return;
    }
    whatsappService.startOAuth(createdBotId);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  const handleUploadDocs = async () => {
    if (!createdBotId) {
      showNotification("Create a bot first!", "error");
      return;
    }
    if (files.length === 0 && !websiteUrl) {
      showNotification("Provide a URL or select files.", "error");
      return;
    }

    setLoading(true);
    try {
      await whatsappService.uploadDocs({
        botId: createdBotId,
        files: files,
        websiteUrl: websiteUrl
      });
      showNotification("Knowledge base synced successfully!", "success");
    } catch (err: any) {
      showNotification(err.message || "Failed to upload documents.", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateFallback = async () => {
    if (!createdBotId) {
      showNotification("Create a bot first!", "error");
      return;
    }
    if (!newFallback) {
      showNotification("Enter a fallback response.", "error");
      return;
    }
    setLoading(true);
    try {
      await whatsappService.updateFallback(createdBotId, newFallback);
      showNotification("Fallback response updated!", "success");
    } catch (err: any) {
      showNotification(err.message || "Failed to update fallback.", "error");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    showNotification("Copied to clipboard!", "success");
  };

  return (
    <div className="min-h-screen w-full bg-slate-50 dark:bg-[#0d1117] text-slate-900 dark:text-slate-200 p-6 md:p-10 transition-colors duration-500 font-sans relative">

      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}

      <div className="max-w-4xl mx-auto space-y-8 pb-20">

        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold bg-gradient-to-r from-emerald-500 to-indigo-600 bg-clip-text text-transparent">
            WhatsApp Bot Setup
          </h1>
          <p className="mt-2 text-slate-500 dark:text-slate-400 font-medium tracking-wide">Configure and connect your AI WhatsApp assistant</p>
        </div>

        {/* STEP 1: CREATE BOT */}
        <div className="bg-white dark:bg-[#161b22] rounded-2xl p-8 border border-slate-200 dark:border-slate-700/50 shadow-xl dark:shadow-2xl transition-all duration-300">
          <div className="flex items-center gap-4 mb-6">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg shadow-lg transition-colors ${createdBotId ? 'bg-emerald-500 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-500'}`}>
              {createdBotId ? <CheckCircle size={22} /> : "1"}
            </div>
            <div className="flex items-center gap-3">
              <MessageSquare className="text-emerald-500" size={24} />
              <h2 className="text-xl font-bold text-slate-800 dark:text-white tracking-tight uppercase">Create WhatsApp Bot Instance</h2>
            </div>
          </div>

          <div className="space-y-6">
            <div className="text-left">
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Bot Name:</label>
              <input
                value={botName}
                onChange={(e) => setBotName(e.target.value)}
                placeholder="e.g., Neena"
                className="w-full p-4 rounded-xl bg-slate-100 dark:bg-[#0d1117] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-600"
              />
            </div>
            <div className="text-left">
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Initial Fallback Response:</label>
              <input
                value={newFallback}
                onChange={(e) => setNewFallback(e.target.value)}
                placeholder="I'm sorry, I didn't understand that. Can you rephrase?"
                className="w-full p-4 rounded-xl bg-slate-100 dark:bg-[#0d1117] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all"
              />
            </div>
            <button
              onClick={handleCreateBot}
              disabled={loading || !botName || !!createdBotId}
              className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 active:scale-[0.98] text-white font-bold rounded-xl transition-all duration-300 shadow-lg shadow-emerald-500/10 disabled:opacity-50 disabled:bg-emerald-500/50"
            >
              {loading ? <Loader2 className="animate-spin mx-auto" /> : createdBotId ? "Bot Instance Created ✓" : "Create WhatsApp Bot"}
            </button>
          </div>
        </div>

        {/* STEP 2: OAUTH CONNECT */}
        <div className={`bg-white dark:bg-[#161b22] rounded-2xl p-8 border border-slate-200 dark:border-slate-700/50 shadow-xl dark:shadow-2xl transition-all duration-300 ${!createdBotId && 'opacity-50 grayscale pointer-events-none'}`}>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-10 h-10 rounded-full bg-indigo-500 text-white flex items-center justify-center font-bold text-lg shadow-lg shadow-indigo-500/20">2</div>
            <div className="flex items-center gap-3">
              <Smartphone className="text-indigo-500" size={24} />
              <h2 className="text-xl font-bold text-slate-800 dark:text-white tracking-tight uppercase">Connect to Meta / WhatsApp</h2>
            </div>
          </div>
          <p className="text-slate-600 dark:text-slate-400 text-sm mb-8 leading-relaxed">
            Link your Meta Business account to authorize this bot to send and receive messages.
          </p>
          <button
            onClick={handleStartOAuth}
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white font-bold rounded-xl transition-all duration-300 shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-2"
          >
            <ExternalLink size={18} /> Connect with Meta OAuth
          </button>
        </div>

        {/* STEP 3: KNOWLEDGE BASE */}
        <div className={`bg-white dark:bg-[#161b22] rounded-2xl p-8 border border-slate-200 dark:border-slate-700/50 shadow-xl dark:shadow-2xl transition-all duration-300 ${!createdBotId && 'opacity-50 grayscale pointer-events-none'}`}>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-10 h-10 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-lg shadow-lg shadow-emerald-500/20">3</div>
            <div className="flex items-center gap-3">
              <BookOpen className="text-emerald-500" size={24} />
              <h2 className="text-xl font-bold text-slate-800 dark:text-white uppercase tracking-tight uppercase">Feed Knowledge Base</h2>
            </div>
          </div>

          <div className="space-y-6">
            <div className="text-left">
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Crawl Website URL:</label>
              <input
                value={websiteUrl}
                onChange={(e) => setWebsiteUrl(e.target.value)}
                placeholder="https://docs.yoursite.com"
                className="w-full p-4 rounded-xl bg-slate-100 dark:bg-[#0d1117] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all"
              />
            </div>

            <div className="relative py-2">
              <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-slate-200 dark:border-slate-700"></span></div>
              <div className="relative flex justify-center text-xs uppercase"><span className="bg-white dark:bg-[#161b22] px-3 font-bold text-slate-400 tracking-[0.3em]">OR</span></div>
            </div>

            <div className="text-left">
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Upload Support Files:</label>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-600 active:scale-[0.98] text-white font-bold rounded-xl transition-all shadow-md"
                >
                  Choose Files
                </button>
                <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm font-medium italic">
                  <Upload size={16} />
                  {files.length > 0 ? `${files.length} selected` : "No files"}
                </div>
                <input ref={fileInputRef} type="file" multiple className="hidden" onChange={handleFileChange} />
              </div>
            </div>

            <button
              onClick={handleUploadDocs}
              disabled={loading}
              className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-all shadow-lg"
            >
              {loading ? <Loader2 className="animate-spin mx-auto" /> : "Sync Knowledge Base"}
            </button>
          </div>
        </div>

        {/* STEP 4: SETTINGS & WEBHOOK */}
        <div className={`bg-white dark:bg-[#161b22] rounded-2xl p-8 border border-slate-200 dark:border-slate-700/50 shadow-xl dark:shadow-2xl transition-all duration-300 ${!createdBotId && 'opacity-50 grayscale pointer-events-none'}`}>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-10 h-10 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-lg shadow-lg">4</div>
            <div className="flex items-center gap-3">
              <Settings className="text-emerald-500" size={24} />
              <h2 className="text-xl font-bold text-slate-800 dark:text-white uppercase tracking-tight uppercase">Final Platform Settings</h2>
            </div>
          </div>

          <div className="space-y-8">
            {/* Fallback */}
            <div className="space-y-4">
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">Custom Fallback Message:</label>
              <div className="flex flex-col sm:flex-row gap-4">
                <input
                  value={newFallback}
                  onChange={(e) => setNewFallback(e.target.value)}
                  placeholder="Sorry, I need more info. Please wait..."
                  className="flex-1 p-4 rounded-xl bg-slate-100 dark:bg-[#0d1117] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white outline-none"
                />
                <button
                  onClick={handleUpdateFallback}
                  disabled={loading || !newFallback}
                  className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl whitespace-nowrap"
                >
                  Update
                </button>
              </div>
            </div>

            {/* Webhook Info */}
            <div className="p-6 rounded-2xl bg-indigo-50 dark:bg-indigo-900/10 border border-indigo-100 dark:border-indigo-800/30 space-y-4 animate-in fade-in duration-500">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-indigo-900 dark:text-indigo-300">Meta Webhook Configuration</h3>
                <span className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 text-[10px] font-bold rounded-full border border-indigo-200 dark:border-indigo-800">AUTOMATIC</span>
              </div>

              <div className="space-y-3">
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-bold text-indigo-700/60 dark:text-indigo-400/60">CALLBACK URL</span>
                  <div className="flex items-center justify-between bg-white dark:bg-slate-900 p-3 rounded-lg border border-indigo-100 dark:border-indigo-800">
                    <code className="text-xs text-indigo-600 dark:text-indigo-300 truncate">https://geminichatx.flourishdigital.in/bots/whatsapp/webhook</code>
                    <button onClick={() => copyToClipboard("https://geminichatx.flourishdigital.in/bots/whatsapp/webhook")} className="text-indigo-400 hover:text-indigo-600 transition-colors">
                      <Copy size={16} />
                    </button>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-xs font-bold text-indigo-700/60 dark:text-indigo-400/60">VERIFY TOKEN</span>
                  <div className="flex items-center justify-between bg-white dark:bg-slate-900 p-3 rounded-lg border border-indigo-100 dark:border-indigo-800">
                    <code className="text-xs text-indigo-600 dark:text-indigo-300 font-mono">gemini_whatsapp_secret_{createdBotId || "XXX"}</code>
                    <button onClick={() => copyToClipboard(`gemini_whatsapp_secret_${createdBotId || "XXX"}`)} className="text-indigo-400 hover:text-indigo-600 transition-colors">
                      <Copy size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default WhatsAppSetup;
