
import { useState, useEffect } from "react";
import {
  LoaderCircle,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Grid2x2,
  TableProperties,
} from "lucide-react";

import DigimonGridCard from "../components/DigimonGridCard";
import DigimonTableCard from "../components/DigimonTableCard";
import DigimonModal from "../components/DigimonModal";
import SearchBar from "../components/SearchBar";
import NotFoundIcon from "../assets/NotFoundIcon.svg";
import { searchDigimons, type DigimonSummary } from "../services/digimonApi";

// TYPES

type ViewMode = "grid" | "table";

// CONSTANTS

const PAGE_SIZE = 20;
const PAGES_PER_BLOCK = 5;
const SEARCH_DELAY = 350;

const ATTRIBUTE_FILTERS = [
  "all",
  "Vaccine",
  "Data",
  "Virus",
  "Free",
];

// REUSABLE COMPONENTS

type PaginationProps = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

const Pagination = ({
  page,
  totalPages,
  onPageChange,
}: PaginationProps) => {
  const currentBlock = Math.floor(page / PAGES_PER_BLOCK);
  const startPage = currentBlock * PAGES_PER_BLOCK;

  const visiblePages = Array.from(
    {
      length: Math.min(
        PAGES_PER_BLOCK,
        Math.max(0, totalPages - startPage)
      ),
    },
    (_, index) => startPage + index
  );

  const buttonClass =
    "p-1 border border-gray-300 rounded-md cursor-pointer hover:bg-[var(--secondary-color)] hover:text-white hover:border-[var(--secondary-color)] disabled:opacity-40 disabled:cursor-not-allowed";

  return (
    <div className="flex justify-between items-center gap-4 my-6 bg-white px-4 py-6 rounded-md border border-gray-300">
      <div className="flex justify-center items-center mx-auto gap-4">

        <button
          type="button"
          disabled={page === 0}
          onClick={() => onPageChange(0)}
          className={buttonClass}
          aria-label="First page"
        >
          <ChevronsLeft />
        </button>

        <button
          type="button"
          disabled={page === 0}
          onClick={() => onPageChange(page - 1)}
          className={buttonClass}
          aria-label="Previous page"
        >
          <ChevronLeft />
        </button>

        {visiblePages.map((pageNumber) => (
          <button
            type="button"
            key={pageNumber}
            onClick={() => onPageChange(pageNumber)}
            aria-current={page === pageNumber ? "page" : undefined}
            className={
              page === pageNumber
                ? "font-bold border px-3 py-1 bg-black text-white rounded-md"
                : "px-3 py-1 border border-gray-300 rounded-md cursor-pointer hover:bg-black hover:text-white hover:border-[var(--secondary-color)]"
            }
          >
            {pageNumber + 1}
          </button>
        ))}

        <button
          type="button"
          disabled={page >= totalPages - 1}
          onClick={() => onPageChange(page + 1)}
          className={buttonClass}
          aria-label="Next page"
        >
          <ChevronRight />
        </button>

        <button
          type="button"
          disabled={page >= totalPages - 1}
          onClick={() => onPageChange(totalPages - 1)}
          className={buttonClass}
          aria-label="Last page"
        >
          <ChevronsRight />
        </button>

      </div>
    </div>
  );
};

// MAIN COMPONENT

const Digimons2 = () => {
  const [digimons, setDigimons] = useState<DigimonSummary[]>([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [selectedAttribute, setSelectedAttribute] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [selected, setSelected] = useState<DigimonSummary | null>(null);

  // SEARCH: wait until the user stops typing before asking the API

  useEffect(() => {
    const search = searchTerm.trim().toLowerCase();
    if (search === appliedSearch) return;

    const timeout = setTimeout(() => {
      setAppliedSearch(search);
      setPage(0);
    }, SEARCH_DELAY);

    return () => clearTimeout(timeout);
  }, [searchTerm, appliedSearch]);

  const changeAttribute = (attribute: string) => {
    setSelectedAttribute(attribute);
    setPage(0);
  };

  // FETCH DATA
  // The list already has the name and the image, so it is shown right away.
  // Each card asks for its own level and attribute when it is about to be seen.

  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const result = await searchDigimons(
          {
            page,
            pageSize: PAGE_SIZE,
            name: appliedSearch,
            attribute: selectedAttribute === "all" ? undefined : selectedAttribute,
          },
          controller.signal
        );

        if (controller.signal.aborted) return;

        setDigimons(result.digimons);
        setTotalPages(result.totalPages);

      } catch (err) {
        if (controller.signal.aborted) return;

        setError(
          err instanceof Error
            ? err.message
            : "An error occurred"
        );

      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => controller.abort();

  }, [page, appliedSearch, selectedAttribute]);

  // RENDER

  return (
    <section className="max-w-6xl mx-auto py-[100px]">

      <h2 className="hanken-grotesk text-[2.75rem] font-bold">
        Archive Entries
      </h2>

      <p className="hanken-grotesk text-[var(--body-and-label-color)] mb-[100px] max-w-[50%]">
        A meticulously curated database of digital lifeforms.
        Access high-fidelity records of entity classifications,
        evolutionary paths, and archival metadata.
      </p>

      <SearchBar
        value={searchTerm}
        onChange={setSearchTerm}
      />

      {/* LOADING */}

      {loading && (
        <div className="flex justify-center items-center py-8">
          <LoaderCircle className="animate-spin" />
        </div>
      )}

      {/* ERROR */}

      {error && (
        <p className="mb-4 text-red-500" role="alert">
          {error}
        </p>
      )}

      {/* FILTERS AND VIEW MODE */}

      <div className="flex justify-between items-center border border-gray-300 rounded-md mb-6 px-4 py-6 bg-white">

        <div className="flex flex-wrap gap-2">
          {ATTRIBUTE_FILTERS.map((attribute) => (
            <button
              type="button"
              key={attribute}
              onClick={() => changeAttribute(attribute)}
              aria-pressed={selectedAttribute === attribute}
              className={`px-3 py-1 border hansen-grotesk !text-[.75rem] uppercase rounded-md cursor-pointer hover:bg-black hover:text-white hover:border-black ${
                selectedAttribute === attribute
                  ? "bg-black text-white border-black font-semibold"
                  : "border-[var(--neutral-color)] text-[var(--neutral-color)]"
              }`}
            >
              {attribute === "all" ? "All entities" : attribute}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">

          <span className="uppercase jetbrains-mono text-[.75rem] text-[var(--neutral-color)]">
            Display:
          </span>

          <button
            type="button"
            onClick={() => setViewMode("grid")}
            aria-label="Grid view"
            aria-pressed={viewMode === "grid"}
            className="hover:bg-[var(--light-blue)] p-2 rounded-md"
          >
            <Grid2x2 />
          </button>

          <button
            type="button"
            onClick={() => setViewMode("table")}
            aria-label="Table view"
            aria-pressed={viewMode === "table"}
            className="hover:bg-[var(--light-blue)] p-2 rounded-md"
          >
            <TableProperties />
          </button>

        </div>
      </div>

      {/* TOP PAGINATION */}

      {!loading && !error && totalPages > 0 && (
        <Pagination
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      )}

      {/* EMPTY STATE */}

      {!loading && !error && digimons.length === 0 && (
        <div className="flex flex-col justify-center items-center gap-4 py-20 h-[20vh]">
          <img
            src={NotFoundIcon}
            height="45"
            width="45"
            alt=""
          />

          <span className="text-[var(--neutral-color)] uppercase jetbrains-mono text-[.85rem]">
            This Digimon is hiding in the Digital World
          </span>
        </div>
      )}

      {/* DIGIMON LIST */}

      {!loading && !error && digimons.length > 0 && (
        <div
          className={`grid gap-4 ${
            viewMode === "table"
              ? "grid-cols-1"
              : "grid-cols-1 sm:grid-cols-2 md:grid-cols-4"
          }`}
        >
          {digimons.map((digimon) =>
            viewMode === "grid" ? (
              <DigimonGridCard
                key={digimon.id}
                digimon={digimon}
                onOpen={setSelected}
              />
            ) : (
              <DigimonTableCard
                key={digimon.id}
                digimon={digimon}
                onOpen={setSelected}
              />
            )
          )}
        </div>
      )}

      {/* BOTTOM PAGINATION */}

      {!loading && !error && totalPages > 0 && (
        <Pagination
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      )}

      {selected && (
        <DigimonModal digimon={selected} onClose={() => setSelected(null)} />
      )}

    </section>
  );
};

export default Digimons2;
