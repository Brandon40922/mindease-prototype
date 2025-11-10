import React, { useMemo, useState } from "react";

// MindEase — Low-Feasibility Prototype
// No backend, no analytics. Pure click-through to validate flow, tone, and visuals.

const moods = [
  { id: "great", label: "Great", emoji: "😀" },
  { id: "ok", label: "Okay", emoji: "🙂" },
  { id: "meh", label: "Meh", emoji: "😐" },
  { id: "low", label: "Low", emoji: "😕" },
  { id: "down", label: "Down", emoji: "😞" },
];

function supportiveMessage(moodId, note) {
  const trimmed = (note || "").trim();
  switch (moodId) {
    case "great":
      return `Love to see it. It’s okay to enjoy this moment. ${
        trimmed
          ? 'Thanks for sharing: "' + trimmed + '"'
          : "Keep noticing what’s working today."
      }`;
    case "ok":
      return `Steady is good. A small kindness for yourself can lift the day. ${
        trimmed
          ? 'Noted: "' + trimmed + '"'
          : "Try one mindful breath before your next task."
      }`;
    case "meh":
      return `Neutral days happen. You don’t have to optimize everything. ${
        trimmed
          ? 'We hear you: "' + trimmed + '"'
          : "Maybe step outside for 60 seconds of fresh air."
      }`;
    case "low":
      return `Thanks for checking in. You’re not alone. ${
        trimmed
          ? 'What you wrote matters: "' + trimmed + '"'
          : "Consider texting someone you trust, or doing a 2-minute body scan."
      }`;
    case "down":
      return `We’re with you. It’s okay to rest. ${
        trimmed
          ? 'You shared: "' + trimmed + '" — thank you.'
          : "If you’re struggling or in danger, consider contacting a professional or local support line."
      }`;
    default:
      return "Thanks for checking in today. You did enough.";
  }
}

export default function App() {
  const [screen, setScreen] = useState(0);
  const [agreed, setAgreed] = useState(false);
  const [selectedMood, setSelectedMood] = useState(null);
  const [note, setNote] = useState("");
  const [streak, setStreak] = useState(3); // Simulated streak for demo

  const message = useMemo(
    () => supportiveMessage(selectedMood?.id, note),
    [selectedMood, note]
  );

  const next = () => setScreen((s) => Math.min(s + 1, 4));
  const back = () => setScreen((s) => Math.max(s - 1, 0));
  const restart = () => {
    setScreen(0);
    setSelectedMood(null);
    setNote("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-indigo-50 text-slate-900 flex flex-col items-center p-6">
      <div className="w-full max-w-xl">
        {/* Header */}
        <header className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight">MindEase</h1>
          <span className="text-sm text-slate-500">Low-feasibility prototype</span>
        </header>

        {/* Main Card */}
        <div className="bg-white shadow-lg rounded-2xl p-6 border border-slate-100">
          {screen === 0 && (
            <WelcomePrivacy
              agreed={agreed}
              setAgreed={setAgreed}
              onNext={() => agreed && next()}
            />
          )}
          {screen === 1 && (
            <MoodCheck
              selectedMood={selectedMood}
              setSelectedMood={setSelectedMood}
              note={note}
              setNote={setNote}
              onNext={() => selectedMood && next()}
              onBack={back}
            />
          )}
          {screen === 2 && (
            <SupportMessage
              mood={selectedMood}
              message={message}
              onNext={() => {
                setStreak((n) => n + 1);
                next();
              }}
              onBack={back}
            />
          )}
          {screen === 3 && (
            <ReflectionSummary
              streak={streak}
              mood={selectedMood}
              note={note}
              onNext={next}
              onBack={back}
            />
          )}
          {screen === 4 && (
            <PremiumTeaser onRestart={restart} onBack={back} />
          )}
        </div>

        {/* Usability Prompts */}
        <div className="mt-6 bg-white/70 rounded-xl p-4 border border-slate-200 shadow-sm">
          <h2 className="font-semibold mb-2 text-sm">
            Quick Usability Test Prompts
          </h2>
          <ul className="list-disc pl-5 space-y-1 text-xs text-slate-700">
            <li>How does the app make you feel after the check-in?</li>
            <li>Did the message feel supportive or generic?</li>
            <li>Would you trust MindEase with your mood data?</li>
            <li>Would a streak/progress badge motivate you to return?</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function WelcomePrivacy({ agreed, setAgreed, onNext }) {
  return (
    <div>
      <h2 className="text-xl font-semibold">Welcome 👋</h2>
      <p className="mt-2 text-slate-700">
        MindEase offers quick, judgment-free emotional check-ins. This prototype
        simulates the core flow to test tone, design, and trust. It is not a
        medical service.
      </p>

      <div className="mt-4 p-4 bg-slate-50 rounded-xl border border-slate-200">
        <h3 className="font-medium">Privacy Summary (Prototype)</h3>
        <ul className="mt-2 text-slate-700 list-disc pl-5 space-y-1">
          <li>Entries stay on your device in this demo; nothing is stored.</li>
          <li>No selling of data in the real concept.</li>
          <li>
            In a crisis, users should contact local resources or 988 in the U.S.
          </li>
        </ul>
        <label className="inline-flex items-center gap-2 mt-3 cursor-pointer">
          <input
            type="checkbox"
            className="w-4 h-4"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
          />
          <span className="text-sm">I understand and agree.</span>
        </label>
      </div>

      <div className="mt-6 flex justify-end">
        <button
          onClick={onNext}
          className={`px-4 py-2 rounded-xl shadow text-sm ${
            agreed
              ? "bg-indigo-600 text-white"
              : "bg-slate-200 text-slate-500 cursor-not-allowed"
          }`}
        >
          Continue
        </button>
      </div>
    </div>
  );
}

function MoodCheck({
  selectedMood,
  setSelectedMood,
  note,
  setNote,
  onNext,
  onBack,
}) {
  return (
    <div>
      <h2 className="text-xl font-semibold">How are you feeling today?</h2>
      <p className="mt-2 text-slate-700">
        Choose one and add a short note (optional).
      </p>

      <div className="mt-4 grid grid-cols-5 gap-3">
        {moods.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setSelectedMood(m)}
            className={`p-4 rounded-2xl border text-center text-xs transition shadow-sm hover:shadow ${
              selectedMood?.id === m.id
                ? "border-indigo-500 bg-indigo-50"
                : "border-slate-200 bg-white"
            }`}
          >
            <div className="text-2xl">{m.emoji}</div>
            <div className="mt-1 text-slate-600">{m.label}</div>
          </button>
        ))}
      </div>

      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Add a few words… (optional)"
        className="mt-4 w-full rounded-xl border border-slate-300 p-3 text-sm outline-none focus:ring-2 focus:ring-indigo-400"
        rows={3}
      />

      <div className="mt-6 flex justify-between">
        <button
          type="button"
          onClick={onBack}
          className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-sm shadow"
        >
          Back
        </button>
        <button
          type="button"
          onClick={onNext}
          className={`px-4 py-2 rounded-xl shadow text-sm ${
            selectedMood
              ? "bg-indigo-600 text-white"
              : "bg-slate-200 text-slate-500 cursor-not-allowed"
          }`}
        >
          See Support Message
        </button>
      </div>
    </div>
  );
}

function SupportMessage({ mood, message, onNext, onBack }) {
  return (
    <div>
      <h2 className="text-xl font-semibold">Your Support Message</h2>
      <div className="mt-4 p-4 rounded-2xl bg-indigo-50 border border-indigo-200 text-slate-800">
        <div className="text-3xl">{mood?.emoji || "💬"}</div>
        <p className="mt-2 leading-relaxed text-sm">{message}</p>
      </div>
      <p className="mt-3 text-[10px] text-slate-500">
        This is sample, rule-based language for demo purposes only. In a crisis,
        seek professional help or local resources.
      </p>

      <div className="mt-6 flex justify-between">
        <button
          type="button"
          onClick={onBack}
          className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-sm shadow"
        >
          Back
        </button>
        <button
          type="button"
          onClick={onNext}
          className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm shadow"
        >
          Continue
        </button>
      </div>
    </div>
  );
}

function ReflectionSummary({ streak, mood, note, onNext, onBack }) {
  return (
    <div>
      <h2 className="text-xl font-semibold">Reflection Summary</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-[10px] text-slate-500">Today’s mood</div>
          <div className="mt-1 text-lg">
            {mood ? `${mood.emoji} ${mood.label}` : "—"}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-[10px] text-slate-500">Your note</div>
          <div className="mt-1 text-xs">
            {note || "(none)"}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-[10px] text-slate-500">Streak</div>
          <div className="mt-1 text-lg">{streak} days</div>
        </div>
      </div>

      <div className="mt-6 flex justify-between">
        <button
          type="button"
          onClick={onBack}
          className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-sm shadow"
        >
          Back
        </button>
        <button
          type="button"
          onClick={onNext}
          className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm shadow"
        >
          Try Premium Feature
        </button>
      </div>
    </div>
  );
}

function PremiumTeaser({ onRestart, onBack }) {
  const cards = [
    {
      title: "Weekly Trends",
      desc: "See your mood patterns and triggers over time."
    },
    {
      title: "Gentle Goals",
      desc: "Tiny, compassionate goals to support your week."
    },
    {
      title: "Custom Language",
      desc: "Personalize tone and topics that resonate with you."
    }
  ];

  return (
    <div>
      <h2 className="text-xl font-semibold">MindEase Premium (Preview)</h2>
      <p className="mt-2 text-slate-700 text-sm">
        This preview showcases future directions like insights, gentle goals, and
        personalization. No purchase or account is required in this prototype.
      </p>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {cards.map((card, i) => (
          <div
            key={i}
            className="rounded-xl border border-slate-200 bg-white p-4 text-sm"
          >
            <div className="font-medium">{card.title}</div>
            <div className="text-slate-600 mt-1 text-xs">
              {card.desc}
            </div>
            <div className="mt-3 text-[10px] text-slate-500">
              Locked in demo
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex justify-between">
        <button
          type="button"
          onClick={onBack}
          className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-sm shadow"
        >
          Back
        </button>
        <button
          type="button"
          onClick={onRestart}
          className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm shadow"
        >
          Restart Demo
        </button>
      </div>
    </div>
  );
}


