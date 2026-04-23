// File: src/pages/user/AIAssistant.jsx
import { useState } from "react";
import Button from "../../components/common/Button";
import Card from "../../components/common/Card";

const initialMessages = [
  {
    content:
      "Good morning. I've analyzed your weekend activity. Your discretionary spending was 12% lower than usual, which puts you on track to hit your Vacation Savings goal 3 days early.",
    role: "assistant",
  },
  {
    content:
      "That's great news. Can you show me a breakdown of my spending trends for the last 30 days compared to my budget?",
    role: "user",
  },
  {
    content:
      "Certainly. Here is the visualization of your primary categories vs. the allocated limits. You are currently under budget in Dining but nearing the limit in Subscriptions.",
    role: "assistant",
    withCard: true,
  },
];

const suggestionChips = [
  "Show my spending trends",
  "Can I afford a $500 purchase?",
  "Analyze my subscriptions",
];

const AIAssistant = () => {
  const [messages, setMessages] = useState(initialMessages);
  const [inputValue, setInputValue] = useState("");

  const handleSend = () => {
    const normalized = inputValue.trim();
    if (!normalized) return;

    setMessages((prev) => [
      ...prev,
      { content: normalized, role: "user" },
      {
        content:
          "I received your request. I can generate a full forecast and an optimization plan for next month from this prompt.",
        role: "assistant",
      },
    ]);
    setInputValue("");
  };

  return (
    <div className="mx-auto flex h-[calc(100vh-140px)] w-full max-w-5xl flex-col gap-8 overflow-hidden py-2">
      <section className="space-y-2">
        <h1 className="text-3xl font-extrabold tracking-tight text-on-surface">Vault Assistant</h1>
        <p className="max-w-lg text-on-surface-variant">
          Your private financial strategist. Ask anything about your net worth, spending habits, or
          future goals.
        </p>
      </section>

      <section className="app-scrollbar flex-1 space-y-8 overflow-y-auto pr-2">
        {messages.map((message, index) => (
          <div
            key={`${message.role}-${index}`}
            className={[
              "flex max-w-[88%] gap-4",
              message.role === "user" ? "ml-auto flex-row-reverse" : "items-start",
            ].join(" ")}
          >
            <div
              className={[
                "flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
                message.role === "assistant"
                  ? "signature-gradient text-white"
                  : "bg-secondary-container text-on-secondary-container",
              ].join(" ")}
            >
              <span className="material-symbols-outlined text-xl">
                {message.role === "assistant" ? "smart_toy" : "person"}
              </span>
            </div>

            <div className="flex-1 space-y-4">
              <div
                className={[
                  "rounded-lg p-6 leading-relaxed",
                  message.role === "assistant"
                    ? "glass-panel rounded-tl-none border border-outline-variant/10 text-on-surface-variant shadow-sm"
                    : "rounded-tr-none bg-primary text-white shadow-lg shadow-primary/10",
                ].join(" ")}
              >
                {message.content}
              </div>

              {message.withCard ? (
                <Card className="space-y-6 rounded-lg border border-outline-variant/10 bg-surface-container-lowest p-6">
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant/70">
                        Total Spent
                      </p>
                      <p className="text-2xl font-bold">$3,420.50</p>
                    </div>
                    <div className="text-right text-xs font-semibold text-primary">
                      82% of budget used
                    </div>
                  </div>

                  {[
                    {
                      label: "Essentials",
                      progress: "w-[84%]",
                      text: "$2,100 / $2,500",
                      tone: "bg-primary",
                    },
                    {
                      label: "Dining & Entertainment",
                      progress: "w-[52%]",
                      text: "$420 / $800",
                      tone: "bg-primary",
                    },
                    {
                      label: "Subscriptions",
                      progress: "w-[98%]",
                      text: "$890 / $900",
                      tone: "bg-tertiary-container",
                    },
                  ].map((item) => (
                    <div key={item.label} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">{item.label}</span>
                        <span
                          className={
                            item.label === "Subscriptions"
                              ? "text-tertiary"
                              : "text-on-surface-variant"
                          }
                        >
                          {item.text}
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-surface-container-highest">
                        <div className={`h-full rounded-full ${item.tone} ${item.progress}`} />
                      </div>
                    </div>
                  ))}
                </Card>
              ) : null}
            </div>
          </div>
        ))}
      </section>

      <section className="space-y-4 pt-2">
        <div className="flex flex-wrap gap-2">
          {suggestionChips.map((chip) => (
            <button
              key={chip}
              className="rounded-full border border-outline-variant/20 bg-surface-container-lowest px-5 py-2.5 text-sm font-medium text-on-surface-variant transition-all hover:scale-105 hover:bg-surface-container"
              onClick={() => setInputValue(chip)}
              type="button"
            >
              {chip}
            </button>
          ))}
        </div>

        <div className="group relative">
          <div className="absolute left-4 top-1/2 -translate-y-1/2">
            <button
              className="p-1 text-on-surface-variant/60 transition-colors hover:text-primary"
              type="button"
            >
              <span className="material-symbols-outlined">attach_file</span>
            </button>
          </div>
          <input
            className="w-full rounded-lg border-0 bg-surface-container-lowest py-5 pl-14 pr-36 text-base shadow-xl shadow-primary/5 outline-none transition-all focus:ring-2 focus:ring-primary/20"
            onChange={(event) => setInputValue(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") handleSend();
            }}
            placeholder="Message your assistant..."
            type="text"
            value={inputValue}
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            <Button className="px-6 py-2.5" onClick={handleSend}>
              Send
              <span className="material-symbols-outlined text-lg">send</span>
            </Button>
          </div>
        </div>
        <p className="text-center text-[0.7rem] font-medium text-on-surface-variant/60">
          VAULT AI is processing your private data securely. End-to-end encrypted.
        </p>
      </section>
    </div>
  );
};

export default AIAssistant;
