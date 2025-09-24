export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-6">
      <div className="max-w-2xl w-full bg-white shadow-lg rounded-xl p-8 text-center">
        <img
          src="/profile.jpg"
          alt="プロフィール画像"
          className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-blue-500"
        />
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Shingo Kiuchi
        </h1>
        <p className="text-gray-600 mb-4">
          IT会社のエンジニア兼クリエイター。<br />
          Next.js と AI 技術で新しいことに挑戦中です 🚀
        </p>
        <div className="flex justify-center space-x-6">
          <a
            href="https://twitter.com/"
            target="_blank"
            className="text-blue-500 hover:underline"
          >
            Twitter
          </a>
          <a
            href="https://github.com/"
            target="_blank"
            className="text-gray-800 hover:underline"
          >
            GitHub
          </a>
          <a
            href="mailto:example@example.com"
            className="text-green-600 hover:underline"
          >
            Contact
          </a>
        </div>
      </div>
    </main>
  );
}
