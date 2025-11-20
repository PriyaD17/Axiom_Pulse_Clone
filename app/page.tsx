import TokenList from '@/app/components/organisms/TokenList';

export default function Home() {
  return (
    <main className="p-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gray-900/50 p-4 rounded-lg">
          <h2 className="text-xl font-bold mb-4">New Pairs</h2>
          <TokenList />
        </div>
        {/* Repeat for other columns */}
        <div className="bg-gray-900/50 p-4 rounded-lg">
          <h2 className="text-xl font-bold mb-4">Final Stretch</h2>
          <TokenList />
        </div>
        <div className="bg-gray-900/50 p-4 rounded-lg">
          <h2 className="text-xl font-bold mb-4">Migrated</h2>
          <TokenList />
        </div>
      </div>
    </main>
  );
}