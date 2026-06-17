import { useState, useRef, useEffect, Fragment } from "react";
import { createPortal } from "react-dom";
import {
  Bot,
  Send,
  Sparkles,
  TrendingUp,
  Trash2,
  Zap,
  Maximize2,
  Minimize2,
  X,
  Loader2,
} from "lucide-react";
import aiService from "../../services/aiService";
import authService from "../../services/authService";
import ChatChart from "./ChatChart";
import { formatCurrency } from "../../lib/currency";
import { CheckCircle2, Calendar, Tag } from "lucide-react";
import { toast } from "react-toastify";
import { parseError } from "../../utils/error";

const quickActions = [
  {
    id: "1",
    title: "Analyze Spending",
    icon: <TrendingUp className="h-3 w-3 mr-1" />,
    query: "Show me my spending summary for this month",
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: "2",
    title: "Check Budgets",
    icon: <Sparkles className="h-3 w-3 mr-1" />,
    query: "How am I doing with my budgets?",
    color: "from-purple-500 to-pink-500",
  },
  {
    id: "3",
    title: "Recent Expenses",
    icon: <Zap className="h-3 w-3 mr-1" />,
    query: "What are my 5 biggest expenses over the past 3 months?",
    color: "from-amber-500 to-orange-500",
  },
];

export default function AIAdvisor({ onClose, onExpand, isExpanded = false }) {
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [conversationHistory, setConversationHistory] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [showClearChatModal, setShowClearChatModal] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const currentUser = await authService.getCurrentUser();
        setUser(currentUser);
      } catch (error) {
        console.error("Failed to fetch user:", error);
      }
    };
    fetchUser();
  }, []);

  const getUserName = () => {
    if (!user) return "there";
    return user.name || user.email?.split("@")[0] || "there";
  };

  const getStorageKey = (key) => {
    return user?.id ? `${key}_${user.id}` : key;
  };

  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const scrollContainerRef = useRef(null);

  const loadHistory = async (isInitial = false) => {
    if (!user?.id) return;
    if (!isInitial && (!hasMore || isLoadingMore)) return;

    setIsLoadingMore(true);
    try {
      const currentOffset = isInitial ? 0 : offset;
      const limit = 20;
      const data = await aiService.getHistory(limit, currentOffset);

      const fetchedMessages = data.items
        .map((item) => ({
          id: item.id,
          text: item.content,
          sender: item.sender === "assistant" ? "ai" : "user",
          timestamp: new Date(item.created_at),
        }))
        .reverse(); // Reverse because API usually returns newest first

      if (isInitial) {
        if (fetchedMessages.length === 0) {
          setMessages([
            {
              id: "1",
              text: `Hello ${getUserName()}! 👋 I'm your AI financial assistant.\n\n**Here's what I can help you with:**\n\n💰 **Spending Analysis** - View your spending patterns and trends\n📊 **Budget Tracking** - Review your current budget status\n📝 **Expense Management** - Add expenses\n💳 **Recent Transactions** - See your latest expenses`,
              sender: "ai",
              timestamp: new Date(),
            },
          ]);
        } else {
          setMessages(fetchedMessages);
        }
        setOffset(limit);
        setHasMore(data.items.length === limit);
        setTimeout(() => scrollToBottom("auto"), 100);
      } else {
        const container = scrollContainerRef.current;
        const scrollHeightBefore = container ? container.scrollHeight : 0;

        setMessages((prev) => [...fetchedMessages, ...prev]);
        setOffset(currentOffset + limit);
        setHasMore(data.items.length === limit);

        setTimeout(() => {
          if (container) {
            container.scrollTop = container.scrollHeight - scrollHeightBefore;
          }
        }, 0);
      }
    } catch (error) {
      console.error("Failed to load history:", error);
    } finally {
      setIsLoadingMore(false);
    }
  };

  useEffect(() => {
    loadHistory(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  const handleScroll = (e) => {
    if (e.target.scrollTop === 0 && hasMore && !isLoadingMore) {
      loadHistory(false);
    }
  };

  useEffect(() => {
    // Only scroll to bottom automatically when a new message is added by user or AI, not on pagination
    if (offset <= 20) {
      scrollToBottom();
    }
  }, [messages, offset]);

  const scrollToBottom = (behavior = "smooth") => {
    messagesEndRef.current?.scrollIntoView({ behavior });
  };

  useEffect(() => {
    if (user?.id) {
      // Instant scroll on initial load
      setTimeout(() => scrollToBottom("auto"), 100);
    }
  }, [user?.id]);

  const handleClearChat = () => setShowClearChatModal(true);

  const confirmClearChat = async () => {
    try {
      const result = await aiService.clearHistory();
      localStorage.removeItem(getStorageKey("ai_chat_history"));
      setMessages([
        {
          id: Date.now().toString(),
          text: `Hello ${getUserName()}! 👋 I'm your AI financial assistant.\n\n**Here's what I can help you with:**\n\n💰 **Spending Analysis** - View your spending patterns and trends\n📊 **Budget Tracking** - Review your current budget status\n📝 **Expense Management** - Add expenses\n💳 **Recent Transactions** - See your latest expenses`,
          sender: "ai",
          timestamp: new Date(),
        },
      ]);
      setConversationHistory([]);
      setShowClearChatModal(false);

      if (result && result.message) {
        toast.success(result.message);
      }
    } catch (error) {
      const parsed = parseError(error);
      toast.error(parsed.message || "Failed to clear conversation history.");
    }
  };

  const formatMessageTime = (dateInput) => {
    if (!dateInput) return "";
    const date = new Date(dateInput);
    const now = new Date();
    const isToday =
      date.getDate() === now.getDate() &&
      date.getMonth() === now.getMonth() &&
      date.getFullYear() === now.getFullYear();

    const timeOptions = { hour: "numeric", minute: "2-digit", hour12: true };
    if (isToday) {
      return date.toLocaleTimeString("en-US", timeOptions);
    }
    const weekdayOptions = { weekday: "long", hour: "numeric", minute: "2-digit", hour12: true };
    return date.toLocaleDateString("en-US", weekdayOptions).replace(/,/g, "");
  };

  const formatSeparatorTime = (dateInput) => {
    if (!dateInput) return "";
    const date = new Date(dateInput);
    const now = new Date();

    const isSameDay = (d1, d2) =>
      d1.getDate() === d2.getDate() &&
      d1.getMonth() === d2.getMonth() &&
      d1.getFullYear() === d2.getFullYear();

    const isYesterday = (d1, d2) => {
      const yesterday = new Date(d2);
      yesterday.setDate(d2.getDate() - 1);
      return isSameDay(d1, yesterday);
    };

    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    const timeOptions = { hour: "numeric", minute: "2-digit", hour12: true };
    const timeStr = date.toLocaleTimeString("en-US", timeOptions);

    if (isSameDay(date, now)) {
      return timeStr;
    }
    if (isYesterday(date, now)) {
      return `Yesterday ${timeStr}`;
    }
    if (diffDays < 7) {
      const weekdayOptions = { weekday: "short" };
      const dayStr = date.toLocaleDateString("en-US", weekdayOptions);
      return `${dayStr} ${timeStr}`;
    }
    const dateOptions = { month: "short", day: "numeric" };
    return `${date.toLocaleDateString("en-US", dateOptions)} ${timeStr}`;
  };

  const shouldShowSeparator = (msg, prevMsg) => {
    if (!prevMsg) return true;
    const diff = new Date(msg.timestamp) - new Date(prevMsg.timestamp);
    return diff > 15 * 60 * 1000; // 15 minutes gap
  };

  const formatText = (text) => {
    if (!text || typeof text !== "string") return <span></span>;
    const boldParts = text.split(/(\*\*[^*]+\*\*)/g);
    return boldParts.map((part, index) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={index} className="font-bold text-white">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <span key={index}>{part}</span>;
    });
  };

  const formatMessage = (text) => {
    if (!text || typeof text !== "string") return <span>Loading...</span>;
    const cleanedText = text.replace(/\\([_*`~#[\]()>+\-.!|])/g, "$1");
    const lines = cleanedText.split("\n");

    return lines.map((line, i) => {
      // eslint-disable-next-line no-useless-escape, no-misleading-character-class
      if (line.trim().match(/^[\*\-\uD800-\uDBFF\uDC00-\uDFFF]/)) {
        return (
          <div key={i} className="flex items-start gap-2 mb-1 ml-1">
            <span className="shrink-0 mt-1"></span>
            <div>{formatText(line)}</div>
          </div>
        );
      }
      if (!line.trim()) return <div key={i} className="h-2"></div>;
      return (
        <div key={i} className="mb-1 leading-relaxed">
          {formatText(line)}
        </div>
      );
    });
  };

  const TransactionToast = ({ transactions }) => (
    <div className="w-[280px] p-3 pr-6 rounded-2xl bg-surface dark:bg-slate-900 border border-emerald-500/30 backdrop-blur-xl shadow-2xl overflow-hidden relative group">
      <div className="absolute top-0 right-0 p-1 opacity-10">
        <CheckCircle2 className="h-12 w-12 text-emerald-500" />
      </div>

      <div className="flex items-center gap-2.5 mb-3 relative z-10">
        <div className="p-1.5 rounded-xl bg-emerald-500 text-white shadow-lg shadow-emerald-500/20 animate-bounce-subtle">
          <CheckCircle2 className="h-4 w-4" />
        </div>
        <div>
          <h4 className="text-[9px] font-bold text-emerald-600 dark:text-emerald-500 uppercase tracking-widest">
            Success
          </h4>
          <p className="text-xs font-black text-on-surface dark:text-white">
            {transactions.length} Transaction{transactions.length > 1 ? "s" : ""} Created
          </p>
        </div>
      </div>

      <div className="space-y-2 relative z-10 max-h-[240px] overflow-y-auto app-scrollbar pr-1">
        {transactions.map((transaction, idx) => (
          <div
            key={transaction.id || idx}
            className="bg-surface-container-low dark:bg-slate-800/50 p-2.5 rounded-xl border border-outline-variant/30 dark:border-white/5"
          >
            <div className="flex items-center justify-between text-[10px] mb-1.5">
              <div className="flex items-center gap-1.5 text-on-surface-variant dark:text-slate-400">
                <Tag className="h-3 w-3" />
                <span className="font-bold text-on-surface dark:text-white truncate max-w-[80px]">
                  {transaction.category?.name || "Uncategorized"}
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-on-surface-variant dark:text-slate-400">
                <Calendar className="h-3 w-3" />
                <span className="font-medium text-on-surface dark:text-white">
                  {new Date(transaction.transaction_date).toLocaleDateString("en-GB")}
                </span>
              </div>
            </div>

            <div className="pt-1.5 border-t border-outline-variant/30 dark:border-white/10 flex items-center justify-between">
              <span className="text-[9px] font-medium text-on-surface-variant dark:text-slate-400 uppercase tracking-wider">
                Amount
              </span>
              <span className="text-base font-black text-emerald-600 dark:text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.1)]">
                {formatCurrency(transaction.amount)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const handleSendMessage = async (query = null) => {
    const textToSend = query || message;
    if (!textToSend.trim() || !user) return;

    const userMessage = {
      id: Date.now().toString(),
      text: textToSend,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setMessage("");
    setIsTyping(true);
    setTimeout(() => scrollToBottom("smooth"), 100);

    try {
      const response = await aiService.chat(textToSend, conversationHistory);

      if (response.history) {
        setConversationHistory(response.history);
      }

      const aiResponse = {
        id: (Date.now() + 2).toString(),
        text: response.message || response.text,
        sender: "ai",
        timestamp: new Date(),
        chartData: response.chartData,
      };

      setMessages((prev) => [...prev, aiResponse]);
      setTimeout(() => scrollToBottom("smooth"), 100);

      // Show Toast Notification for created transactions
      if (response.created_transactions && response.created_transactions.length > 0) {
        toast(<TransactionToast transactions={response.created_transactions} />, {
          position: "top-center",
          autoClose: 6000,
          hideProgressBar: true,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          className: "!bg-transparent !shadow-none !border-none !p-0 min-w-fit mt-4",
          bodyClassName: "!p-0 !m-0",
        });

        // Trigger global event so other components can refresh their data
        window.dispatchEvent(new CustomEvent("transactions-updated"));
      }
    } catch (error) {
      console.error("Error:", error);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          text: `Error: ${parseError(error, "Sorry, I encountered an error. Please try again later.")}`,
          sender: "ai",
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="glass-panel backdrop-blur-[60px] border border-outline-variant/10 flex flex-col h-full shadow-2xl relative overflow-hidden transition-all duration-300 rounded-3xl">
      {/* Background Glow Effects */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl pointer-events-none animate-pulse" />

      {/* Header */}
      <div className="p-4 border-b border-outline-variant/10 bg-surface-container-low/50 dark:bg-slate-900/90 backdrop-blur-sm z-10 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="relative">
              <div className="ai-gradient p-2.5 rounded-full relative shadow-[0_0_15px_rgba(59,130,246,0.5)] dark:shadow-[0_0_20px_rgba(59,130,246,0.6)] group-hover:scale-110 transition-transform duration-300">
                <Bot className="h-5 w-5 text-white animate-pulse" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 border-2 border-white dark:border-slate-900 rounded-full shadow-sm"></div>
            </div>
            <div className="ml-3">
              <h2 className="text-sm font-bold tracking-wide text-on-surface dark:text-white">
                VaultAI Assistant
              </h2>
              <p className="text-[10px] text-on-surface-variant dark:text-slate-400 font-medium">
                Ask about your financial data
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 ml-4">
            <button
              onClick={handleClearChat}
              className="p-2 hover:bg-surface-container dark:hover:bg-slate-800 rounded-lg transition-colors text-on-surface-variant dark:text-slate-400"
              title="Clear History"
            >
              <Trash2 className="h-4 w-4" />
            </button>
            {onExpand && (
              <button
                onClick={onExpand}
                className="p-2 hover:bg-surface-container dark:hover:bg-slate-800 rounded-lg transition-colors text-on-surface-variant dark:text-slate-400"
                title={isExpanded ? "Collapse" : "Expand"}
              >
                {isExpanded ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
              </button>
            )}
            {onClose && (
              <button
                onClick={onClose}
                className="p-2 hover:bg-surface-container dark:hover:bg-slate-800 rounded-lg transition-colors text-on-surface-variant dark:text-slate-400 font-bold"
                title="Close"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-4 py-3 z-10 flex-shrink-0 bg-surface-container-low/30 dark:bg-slate-900/40 border-b border-outline-variant/5">
        <div className="flex flex-wrap gap-2">
          {quickActions.map((action) => (
            <button
              key={action.id}
              onClick={() => setMessage(action.query)}
              className="flex-shrink-0 flex items-center justify-center bg-white dark:bg-slate-800/90 hover:bg-slate-50 dark:hover:bg-slate-700 border border-outline-variant/30 dark:border-white/10 rounded-xl py-2.5 px-4 min-w-[110px] max-w-[160px] transition-all group shadow-sm hover:shadow-md"
            >
              <span className="text-[11px] font-bold text-slate-700 dark:text-slate-200 text-center leading-tight">
                {action.title}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div
        ref={scrollContainerRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto p-4 space-y-4 app-scrollbar bg-surface/40 dark:bg-slate-950/20 backdrop-blur-md"
      >
        {isLoadingMore && (
          <div className="flex justify-center py-2">
            <Loader2 className="h-5 w-5 text-emerald-500 animate-spin" />
          </div>
        )}

        {messages.map((msg, index) => {
          const prevMsg = index > 0 ? messages[index - 1] : null;
          const showSeparator = shouldShowSeparator(msg, prevMsg);

          return (
            <Fragment key={msg.id}>
              {showSeparator && (
                <div className="flex justify-center my-4">
                  <span className="text-[10px] md:text-[11px] font-semibold text-slate-500 dark:text-white/90 tracking-wide">
                    {formatSeparatorTime(msg.timestamp)}
                  </span>
                </div>
              )}
              <div
                className={`flex items-end gap-3 message-in group ${msg.sender === "user" ? "flex-row-reverse" : ""}`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-lg ${
                    msg.sender === "ai"
                      ? "ai-gradient text-white ring-2 ring-white/10"
                      : "bg-primary text-white"
                  }`}
                >
                  {msg.sender === "ai" ? (
                    <Sparkles className="h-4 w-4" />
                  ) : (
                    <span className="text-[10px] font-bold">{getUserName()[0]}</span>
                  )}
                </div>

                <div
                  className={`flex items-center gap-2 max-w-[80%] ${msg.sender === "user" ? "flex-row-reverse" : ""}`}
                >
                  <div className="flex flex-col gap-2">
                    <div
                      className={`rounded-2xl px-4 py-2.5 text-sm transition-all duration-300 ${
                        msg.sender === "user"
                          ? "bg-white dark:bg-slate-800 text-black dark:text-white rounded-tr-none border border-slate-200 dark:border-white/10 shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-2px_rgba(0,0,0,0.05)] dark:shadow-[0_20px_25px_-5px_rgba(0,0,0,0.4),0_10px_10px_-5px_rgba(0,0,0,0.3)]"
                          : "ai-gradient text-white rounded-tl-none shadow-[0_4px_20px_rgba(59,130,246,0.3)] dark:shadow-[0_0_25px_rgba(16,185,129,0.25)] border border-white/10"
                      }`}
                    >
                      {formatMessage(msg.text)}
                    </div>
                    {msg.chartData && <ChatChart chartData={msg.chartData} />}
                  </div>

                  <span
                    className={`text-[10px] font-medium text-slate-400 dark:text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap mb-2 ${
                      msg.sender === "user" ? "mr-1" : "ml-1"
                    }`}
                  >
                    {formatMessageTime(msg.timestamp)}
                  </span>
                </div>
              </div>
            </Fragment>
          );
        })}

        {isTyping && (
          <div className="flex items-start gap-3 message-in">
            <div className="w-8 h-8 rounded-full ai-gradient flex items-center justify-center text-white shrink-0 shadow-lg ring-2 ring-white/10">
              <Sparkles className="h-4 w-4" />
            </div>
            <div className="bg-surface-container-high dark:bg-slate-800 rounded-full px-5 py-3 border border-outline-variant/10 dark:border-white/10 shadow-md">
              <div className="flex gap-1.5 items-center h-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-duration:0.8s]"></div>
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce [animation-duration:0.8s] [animation-delay:0.2s]"></div>
                <div className="w-2 h-2 bg-blue-300 rounded-full animate-bounce [animation-duration:0.8s] [animation-delay:0.4s]"></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 bg-surface-container-low/50 dark:bg-slate-900/90 backdrop-blur-md border-t border-outline-variant/10 dark:border-white/5 z-10">
        <div className="flex items-center space-x-2">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
            placeholder="Ask AI Assistant..."
            className="flex-1 bg-surface-container dark:bg-slate-800/50 rounded-xl px-4 py-3 text-sm border border-outline-variant/10 dark:border-white/5 focus:ring-2 focus:ring-primary/20 dark:focus:ring-blue-500/30 outline-none text-on-surface dark:text-white"
          />
          <button
            onClick={() => handleSendMessage()}
            disabled={!message.trim() || isTyping}
            className="p-3 ai-gradient text-white rounded-xl disabled:opacity-50 transition-transform hover:scale-105 shadow-lg"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Clear Modal */}
      {showClearChatModal &&
        createPortal(
          <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
            <div className="bg-surface-container rounded-2xl p-6 max-w-sm w-full shadow-2xl border border-outline-variant/10">
              <h3 className="text-lg font-bold mb-2">Clear Chat?</h3>
              <p className="text-sm text-on-surface-variant mb-6">
                This will permanently delete your conversation history.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowClearChatModal(false)}
                  className="flex-1 py-2 rounded-xl bg-surface-container-high font-bold"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmClearChat}
                  className="flex-1 py-2 rounded-xl bg-red-500 text-white font-bold"
                >
                  Clear
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
