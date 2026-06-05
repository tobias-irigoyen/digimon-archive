import { useEffect, useState } from "react";

type Digimon = {
  id: number;
  name: string;
  image: string;
};

function Digimons() {
  const [creatures, setCreatures] = useState<Digimon[]>([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCreatures = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          `https://digi-api.com/api/v1/digimon?page=${page}&pageSize=10`,
        );

        const data = await response.json();

        setCreatures(data.content);
        setTotalPages(data.pageable.totalPages);
      } catch (error) {
        console.error("Error: Can't get Digimon:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCreatures();
  }, [page]);

  const pagesPerBlock = 5;

  const currentBlock = Math.floor(page / pagesPerBlock);
  const startPage = currentBlock * pagesPerBlock;
  const endPage = Math.min(startPage + pagesPerBlock - 1, totalPages - 1);

  const visiblePages = [];

  for (let i = startPage; i <= endPage; i++) {
    visiblePages.push(i);
  }

  const goToPrevBlock = () => {
    const previousBlockStart = Math.max(0, (currentBlock - 1) * pagesPerBlock);

    setPage(previousBlockStart);
  };

  const goToNextBlock = () => {
    const nextBlockStart = Math.min(
      totalPages - 1,
      (currentBlock + 1) * pagesPerBlock,
    );

    setPage(nextBlockStart);
  };

  return (
    <div className="max-w-6xl mx-auto py-8">
      <h1 className="text-4xl font-bold text-center mb-8">Digimon Creatures</h1>

      <div className="flex justify-center items-center gap-2 mb-10">
        <button
          id="go-to-prev"
          onClick={goToPrevBlock}
          disabled={currentBlock === 0}
          className="px-4 py-2 border rounded-md disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-100 transition"
        >
          ←←
        </button>
        <button
          onClick={() => setPage((prev) => Math.max(0, prev - 1))}
          disabled={page === 0}
          className="px-4 py-2 border rounded-md disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-100 transition"
        >
          ←
        </button>

        {visiblePages.map((pageNumber) => (
          <button
            key={pageNumber}
            onClick={() => setPage(pageNumber)}
            className={`w-10 h-10 rounded-md border transition ${ page === pageNumber ? "bg-blue-600 text-white border-blue-600" : "bg-white hover:bg-gray-100 border-gray-300"}`}
          >
            {pageNumber + 1}
          </button>
        ))}

        <button
          onClick={() => setPage((prev) => Math.min(totalPages - 1, prev + 1))}
          disabled={page === totalPages - 1}
          className="px-4 py-2 border rounded-md disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-100 transition"
        >
          →
        </button>

        <button
          id="go-to-next"
          onClick={goToNextBlock}
          disabled={endPage >= totalPages - 1}
          className="px-4 py-2 border rounded-md disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-100 transition"
        >
          →→
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center">
          <p className="text-lg">Cargando...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {creatures.map((creature) => (
            <div
              key={creature.id}
              className="bg-white rounded-xl border shadow-sm p-4 flex flex-col items-center hover:shadow-md transition"
            >
              <img
                src={creature.image}
                alt={creature.name}
                className="w-40 h-40 object-contain mb-4"
              />

              <h3 className="text-lg font-semibold text-center">
                {creature.name}
              </h3>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Digimons;
