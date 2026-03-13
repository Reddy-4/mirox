export const metadata = {
  title: 'Privacy Policy — Mirox',
  description: 'Privacy Policy for Mirox',
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="max-w-2xl mx-auto px-6 py-20">
        <a href="/" className="font-mono text-xs text-gray-600 hover:text-[#00ff88] transition-colors mb-12 block">← Back</a>
        <h1 className="font-display text-4xl font-bold mb-2">Privacy Policy</h1>
        <p className="font-mono text-xs text-gray-600 mb-12">Last updated: 2025</p>

        <div className="space-y-10 text-gray-400 leading-relaxed">
          <section>
            <h2 className="text-white font-semibold text-lg mb-3">What Mirox collects</h2>
            <p>Nothing. Mirox does not collect, store, or transmit any personal data to our servers. There are no Mirox servers.</p>
          </section>

          <section>
            <h2 className="text-white font-semibold text-lg mb-3">Your Groq API key</h2>
            <p>Your Groq API key is stored locally in your browser's Chrome storage. It never leaves your machine except in direct API calls to Groq (api.groq.com), which you initiate by clicking a button.</p>
          </section>

          <section>
            <h2 className="text-white font-semibold text-lg mb-3">Tweet content</h2>
            <p>When you click Reply or Quote, the tweet text is sent directly from your browser to Groq's API. Mirox does not see, log, or store this content. Groq's own privacy policy applies to those requests.</p>
          </section>

          <section>
            <h2 className="text-white font-semibold text-lg mb-3">Generation count</h2>
            <p>The number of times you've used Mirox is stored locally in your browser's Chrome storage. It is never sent anywhere.</p>
          </section>

          <section>
            <h2 className="text-white font-semibold text-lg mb-3">Contact</h2>
            <p>Questions? Reach out on <a href="https://x.com/Reddy2399" className="text-[#00ff88] hover:underline">X @Reddy2399</a>.</p>
          </section>
        </div>
      </div>
    </main>
  );
}
