"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { Bot, X, Send, Sparkles, User, RotateCcw } from "lucide-react";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const starterQuestions = [
  "Tell me about Kaye",
  "What projects has she built?",
  "What are her technical skills?",
  "How can I contact her?",
];

const welcomeMessage: ChatMessage = {
  role: "assistant",
  content:
    "Hi! I'm KAI, Kaye's AI guide. ✨ Ask me about her background, projects, skills, certifications, or how to get in touch.",
};

export default function PortfolioAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([welcomeMessage]);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
    inputRef.current?.focus();
  }, [isOpen, messages, isSending]);

  async function sendMessage(text?: string) {
    const content = (text ?? input).trim();
    if (!content || isSending) return;

    const nextMessages: ChatMessage[] = [
      ...messages,
      { role: "user", content },
    ];

    setMessages(nextMessages);
    setInput("");
    setError("");
    setIsSending(true);

    try {
      const response = await fetch("/api/portfolio-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages
            .filter((message, index) => !(index === 0 && message.role === "assistant"))
            .slice(-12),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "I couldn't respond right now. Please try again."
        );
      }

      setMessages((current) => [
        ...current,
        { role: "assistant", content: data.reply },
      ]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsSending(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage();
  }

  function resetChat() {
    setMessages([welcomeMessage]);
    setError("");
    setInput("");
  }

  return (
    <div className="portfolio-ai">
      {isOpen && (
        <section
          className="portfolio-ai-panel"
          role="dialog"
          aria-modal="false"
          aria-label="KAI, Kaye's portfolio guide"
        >
          <header className="portfolio-ai-header">
            <div className="portfolio-ai-avatar">
              <Bot size={21} />
              <span />
            </div>
            <div className="portfolio-ai-heading">
              <strong>KAI · Kaye's AI Guide</strong>
              <span><i /> Online · Portfolio guide</span>
            </div>
            <button
              className="portfolio-ai-icon-button"
              type="button"
              onClick={resetChat}
              aria-label="Reset conversation"
              title="New conversation"
            >
              <RotateCcw size={16} />
            </button>
            <button
              className="portfolio-ai-icon-button"
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close assistant"
            >
              <X size={19} />
            </button>
          </header>

          <div className="portfolio-ai-intro">
            <span className="portfolio-ai-intro-kicker">
              <Sparkles size={13} /> MEET KAI · DEVKAYE PORTFOLIO
            </span>
            <p>What would you like to know about Kaye?</p>
          </div>

          <div className="portfolio-ai-messages" ref={scrollRef} aria-live="polite">
            {messages.map((message, index) => (
              <div
                className={`portfolio-ai-message ${
                  message.role === "user" ? "is-user" : "is-assistant"
                }`}
                key={`${message.role}-${index}`}
              >
                <span className="portfolio-ai-message-avatar">
                  {message.role === "assistant" ? (
                    <Bot size={14} />
                  ) : (
                    <User size={14} />
                  )}
                </span>
                <p>{message.content}</p>
              </div>
            ))}

            {isSending && (
              <div className="portfolio-ai-message is-assistant">
                <span className="portfolio-ai-message-avatar"><Bot size={14} /></span>
                <p className="portfolio-ai-typing"><i /><i /><i /></p>
              </div>
            )}
          </div>

          {messages.length === 1 && (
            <div className="portfolio-ai-suggestions">
              {starterQuestions.map((question) => (
                <button
                  type="button"
                  key={question}
                  onClick={() => void sendMessage(question)}
                  disabled={isSending}
                >
                  {question} <span>↗</span>
                </button>
              ))}
            </div>
          )}

          {error && <p className="portfolio-ai-error">{error}</p>}

          <form className="portfolio-ai-form" onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about Kaye..."
              aria-label="Ask the portfolio assistant"
              maxLength={600}
              disabled={isSending}
            />
            <button
              type="submit"
              aria-label="Send message"
              disabled={!input.trim() || isSending}
            >
              <Send size={17} />
            </button>
          </form>
          <div className="portfolio-ai-disclaimer">
            Answers are based on information published in this portfolio.
          </div>
        </section>
      )}

      <button
        className={`portfolio-ai-launcher ${isOpen ? "is-open" : ""}`}
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? "Close AI assistant" : "Open AI assistant"}
        aria-expanded={isOpen}
      >
        {isOpen ? <X size={22} /> : <><Bot size={22} /><span>Ask KAI</span><Sparkles size={14} /></>}
      </button>
    </div>
  );
}
