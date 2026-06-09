import { useState, useEffect, useMemo } from "react";
import DigimonGridCard from "../components/DigimonGridCard";
import DigimonTableCard from "../components/DigimonTableCard";
import SearchBar from "../components/SearchBar";
import NotFoundIcon from "../assets/NotFoundIcon.svg"
import {
  LoaderCircle,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Grid2x2,
  TableProperties
} from "lucide-react";

type Attribute = {
  id: number;
  attribute: string;
};

type Level = {
  id: number;
  level: string;
};

type Digimon = {
  id: number;
  name: string;
  image: string;
  href: string;
  attributes: Attribute[];
  levels: Level[];
  viewMode: "grid" | "table";
};

type PageInfo = {
  currentPage: number;
  totalPages: number;
};

const Digimons2 = () => {
  const [digimons, setDigimons] = useState<Digimon[]>([]);
  const [page, setPage] = useState(0);
  const [pageInfo, setPageInfo] = useState<PageInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  const [selectedAttribute, setSelectedAttribute] = useState("all");
  const pagesPerBlock = 5;
  const currentBlock = Math.floor(page / pagesPerBlock);
  const startPage = currentBlock * pagesPerBlock;
  const [searchTerm, setSearchTerm] = useState("");




  const visiblePages = Array.from(
    { length: Math.min(pagesPerBlock, pageInfo?.totalPages ?? 0) },
    (_, index) => startPage + index,
  ).filter((pageNumber) => pageNumber < (pageInfo?.totalPages ?? 0));

const filteredDigimons = useMemo(() => {
  return digimons.filter((digimon) => {
    const matchesAttribute = selectedAttribute === "all" || digimon.attributes.some((attribute) => attribute.attribute === selectedAttribute);
    const matchesSearch = digimon.name.toLowerCase().includes(searchTerm.toLowerCase()) || digimon.id.toString().includes(searchTerm);
    return matchesAttribute && matchesSearch;
  });
}, [digimons, selectedAttribute, searchTerm]);


  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(
          `https://digi-api.com/api/v1/digimon?page=${page}&pageSize=20`,
        );

        if (!response.ok) {
          throw new Error("Error obtaining Digimons");
        }

        const data = await response.json();

        const digimonsWithDetails: Digimon[] = await Promise.all(
          data.content.map(
            async (digimon: Omit<Digimon, "attributes" | "levels">) => {
              const detailResponse = await fetch(digimon.href);

              if (!detailResponse.ok) {
                throw new Error(`Error obtaining details for ${digimon.name}`);
              }

              const detailData = await detailResponse.json();

              return {
                ...digimon,
                attributes: detailData.attributes ?? [],
                levels: detailData.levels ?? [],
              };
            },
          ),
        );

        setDigimons(digimonsWithDetails);
        setPageInfo(data.pageable);
        console.log(data.pageable);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [page]);

  return (
    <section className="max-w-6xl mx-auto py-[100px]">
      <h2 className="hanken-grotesk text-[2.75rem] font-bold">
        Archive Entries
      </h2>
      <p className="hanken-grotesk text-[var(--body-and-label-color)] mb-[100px] max-w-[50%]">
        {" "}
        A meticulously curated database of digital lifeforms. Access
        high-fidelity records of entity classifications, evolutionary paths, and
        archival metadata.{" "}
      </p>
        <SearchBar value={searchTerm} onChange={setSearchTerm} />

      {loading && (
        <div className="flex justify-center items-center">
          <i className="block my-8 mx-auto">
            <LoaderCircle className="animate-spin" />
          </i>
        </div>
      )}

      {error && <p className="mb-4 text-red-500">{error}</p>}
      <div className="flex justify-between items-center border border-gray-300 rounded-md mb-6 px-4 py-6 bg-white w-100">
        <div>
          <button
            onClick={() => setSelectedAttribute("all")}
            className={`mr-4 px-3 py-1 border hansen-grotesk !text-[.75rem] uppercase rounded-md cursor-pointer hover:bg-black hover:text-white hover:border-black ${
            selectedAttribute === "all"
              ? "bg-black text-white border-black font-semibold"
              : "border-[var(--neutral-color]"
          }`}
          >
            All entities
          </button>
          <button
            onClick={() => setSelectedAttribute("Vaccine")}
            className={`mr-4 px-3 py-1 border hansen-grotesk !text-[.75rem] uppercase rounded-md cursor-pointer hover:bg-black hover:text-white hover:border-black ${
            selectedAttribute === "Vaccine"
              ? "bg-black text-white border-black font-semibold"
              : "border-[var(--neutral-color]"
          }`}
          >
            Vaccine
          </button>
          <button
              onClick={() => setSelectedAttribute("Data")}
            className={`mr-4 px-3 py-1 border hansen-grotesk !text-[.75rem] uppercase rounded-md cursor-pointer hover:bg-black hover:text-white hover:border-black ${
            selectedAttribute === "Data"
              ? "bg-black text-white border-black font-semibold"
              : "border-[var(--neutral-color] !text-[var(--neutral-color]"
          }`}
          >
            Data
          </button>
          <button
            onClick={() => setSelectedAttribute("Virus")}
            className={`mr-4 px-3 py-1 border hansen-grotesk !text-[.75rem] uppercase rounded-md cursor-pointer hover:bg-black hover:text-white hover:border-black ${
            selectedAttribute === "Virus"
              ? "bg-black text-white border-black font-semibold"
              : "border-[var(--neutral-color] !text-[var(--neutral-color]"
          }`}
          >
            Virus
          </button>
          <button
            onClick={() => setSelectedAttribute("Free")}
            className={`mr-4 px-3 py-1 border hansen-grotesk !text-[.75rem] uppercase rounded-md cursor-pointer hover:bg-black hover:text-white hover:border-black ${
            selectedAttribute === "Free"
              ? "bg-black text-white border-black"
              : "border-[var(--neutral-color] !text-[var(--neutral-color]"
          }`}
          >
            Free
          </button>
        </div>
        <div className="flex items-center gap-2">
          <span className="uppercase jetbrains-mono text-[.75rem] text-[var(--neutral-color)]">
            Display:
          </span>
          <button
            onClick={() => setViewMode("grid")}
            className="hover:bg-[var(--light-blue)] p-2 rounded-md"
          >
            <Grid2x2 />
          </button>
          <button
            onClick={() => setViewMode("table")}
            className="hover:bg-[var(--light-blue)] p-2 rounded-md"
          >
            <TableProperties />
          </button>
        </div>
      </div>
      <div className="flex justify-between items-center gap-4 mb-6 bg-white px-4 py-6 rounded-md border border-gray-300">
        <div className="flex justify-center items-center mx-auto gap-4">
          <button
            disabled={page === 0}
            onClick={() => setPage(0)}
            className="p-1 border border-gray-300 rounded-md cursor-pointer hover:bg-[var(--secondary-color)] hover:text-white hover:border-[var(--secondary-color)]"
          >
            <ChevronsLeft />
          </button>
          <button
            disabled={page === 0}
            onClick={() => setPage((prev) => prev - 1)}
            className="p-1 border border-gray-300 rounded-md cursor-pointer hover:bg-[var(--secondary-color)] hover:text-white hover:border-[var(--secondary-color)]"
          >
            <ChevronLeft />
          </button>
          {visiblePages.map((pageNumber) => (
            <button
              key={pageNumber}
              onClick={() => setPage(pageNumber)}
              className={
                page === pageNumber
                  ? "font-bold border px-3 py-1 bg-[var(--secondary-color)] text-white rounded-md"
                  : "px-3 py-1 border border-gray-300 rounded-md cursor-pointer hover:bg-[var(--secondary-color)] hover:text-white hover:border-[var(--secondary-color)]"
              }
            >
              {pageNumber + 1}
            </button>
          ))}
          <button
            disabled={pageInfo ? page >= pageInfo.totalPages - 1 : true}
            onClick={() => setPage((prev) => prev + 1)}
            className="p-1 border border-gray-300 rounded-md cursor-pointer hover:bg-[var(--secondary-color)] hover:text-white hover:border-[var(--secondary-color)]"
          >
            <ChevronRight />
          </button>
          <button
            disabled={pageInfo ? page >= pageInfo.totalPages - 1 : true}
            onClick={() => pageInfo && setPage(pageInfo.totalPages - 1)}
            className="p-1 border border-gray-300 rounded-md cursor-pointer hover:bg-[var(--secondary-color)] hover:text-white hover:border-[var(--secondary-color)]"
          >
            <ChevronsRight />
          </button>
        </div>
      </div>

        { filteredDigimons.length === 0 ? (
          <div className="flex flex-col justify-center items-center gap-4 py-20 h-[20vh]">
            <img src={NotFoundIcon} height="45" width="45" alt="Not found" />
            <span className="text-[var(--neutral-color)] uppercase jetbrains-mono text-[.85rem]">This Digimon is hiding in the Digital World</span>
          </div>
        ) : null }
      <div
        className={`grid gap-4 ${viewMode === "table" ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 "}`}
      >

        {filteredDigimons.map((digimon) =>
          viewMode === "grid" ? (
            <DigimonGridCard
              key={digimon.id}
              name={digimon.name}
              image={digimon.image}
              number={digimon.id}
              attributes={digimon.attributes}
              levels={digimon.levels}
              viewMode={viewMode}
            />
          ) : (
            <DigimonTableCard
              key={digimon.id}
              name={digimon.name}
              image={digimon.image}
              number={digimon.id}
              attributes={digimon.attributes}
              levels={digimon.levels}
              viewMode={viewMode}
            />
          ),
        )}
      </div>
      <div className="flex justify-between items-center gap-4 mt-6 bg-white px-4 py-6 rounded-md border border-gray-300">
        <div className="flex justify-center items-center mx-auto gap-4">
          <button
            disabled={page === 0}
            onClick={() => setPage(0)}
            className="p-1 border border-gray-300 rounded-md cursor-pointer hover:bg-[var(--secondary-color)] hover:text-white hover:border-[var(--secondary-color)]"
          >
            <ChevronsLeft />
          </button>
          <button
            disabled={page === 0}
            onClick={() => setPage((prev) => prev - 1)}
            className="p-1 border border-gray-300 rounded-md cursor-pointer hover:bg-[var(--secondary-color)] hover:text-white hover:border-[var(--secondary-color)]"
          >
            <ChevronLeft />
          </button>
          {visiblePages.map((pageNumber) => (
            <button
              key={pageNumber}
              onClick={() => setPage(pageNumber)}
              className={
                page === pageNumber
                  ? "font-bold border px-3 py-1 bg-[var(--secondary-color)] text-white rounded-md"
                  : "px-3 py-1 border border-gray-300 rounded-md cursor-pointer hover:bg-[var(--secondary-color)] hover:text-white hover:border-[var(--secondary-color)]"
              }
            >
              {pageNumber + 1}
            </button>
          ))}
          <button
            disabled={pageInfo ? page >= pageInfo.totalPages - 1 : true}
            onClick={() => setPage((prev) => prev + 1)}
            className="p-1 border border-gray-300 rounded-md cursor-pointer hover:bg-[var(--secondary-color)] hover:text-white hover:border-[var(--secondary-color)]"
          >
            <ChevronRight />
          </button>
          <button
            disabled={pageInfo ? page >= pageInfo.totalPages - 1 : true}
            onClick={() => pageInfo && setPage(pageInfo.totalPages - 1)}
            className="p-1 border border-gray-300 rounded-md cursor-pointer hover:bg-[var(--secondary-color)] hover:text-white hover:border-[var(--secondary-color)]"
          >
            <ChevronsRight />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Digimons2;
