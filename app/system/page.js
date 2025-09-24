export default function System() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100 p-6">
      <div className="max-w-2xl bg-white shadow-lg rounded-xl p-8">
        <h1 className="text-3xl font-bold mb-4">システム構成</h1>
        <ul className="list-disc pl-6 space-y-2 text-gray-700">
          <li>言語: JavaScript (将来的にTypeScriptも可)</li>
          <li>フレームワーク: Next.js + Tailwind CSS</li>
          <li>サーバー: Node.js (本番はVercel)</li>
          <li>データベース: 今はなし</li>
        </ul>
      </div>
    </main>
  );
}
