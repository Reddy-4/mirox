export const metadata = {
  title: 'Terms of Use — Mirox',
  description: 'Terms of Use for Mirox',
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="max-w-2xl mx-auto px-6 py-20">
        <a href="/" className="font-mono text-xs text-gray-600 hover:text-[#00ff88] transition-colors mb-12 block">← Back</a>
        <h1 className="font-display text-4xl font-bold mb-2">Terms of Use</h1>
        <p className="font-mono text-xs text-gray-600 mb-12">Last updated: 2025</p>

        <div className="space-y-10 text-gray-400 leading-relaxed">
          <section>
            <h2 className="text-white font-semibold text-lg mb-3">Open Source</h2>
            <p>Mirox is open source software licensed under the Business Source License 1.1 (BUSL-1.1). Personal, non-commercial use is free and unrestricted. Commercial use requires a separate license — contact us.</p>
          </section>

          <section>
            <h2 className="text-white font-semibold text-lg mb-3">Your responsibility</h2>
            <p>You are responsible for your own Groq API key, your API usage costs, and any content you post on X using Mirox. Use it responsibly and in compliance with X's terms of service.</p>
          </section>

          <section>
            <h2 className="text-white font-semibold text-lg mb-3">No warranty</h2>
            <p>Mirox is provided "as is" without warranty of any kind. The creator is not liable for any damages arising from use of this software.</p>
          </section>

          <section>
            <h2 className="text-white font-semibold text-lg mb-3">Contact</h2>
            <p>Questions or commercial licensing: <a href="https://x.com/miraborhade" className="text-[#00ff88] hover:underline">X @miraborhade</a>.</p>
          </section>
        </div>
      </div>
    </main>
  );
}
