import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import DigimonGridCard from "./DigimonGridCard";
import DigimonModal from "./DigimonModal";
import { getDigimonPage, type DigimonSummary } from "../services/digimonApi";

const RecentEntries = () => {
    const [digimons, setDigimons] = useState<DigimonSummary[]>([]);
    const [loading, setLoading] = useState(true);
    const [selected, setSelected] = useState<DigimonSummary | null>(null);

    useEffect(() => {
        const controller = new AbortController();

        const fetchDigimons = async () => {
            try {
                const result = await getDigimonPage({ page: 0, pageSize: 4 }, controller.signal);
                if (!controller.signal.aborted) setDigimons(result.digimons);
            } catch (error) {
                if (!controller.signal.aborted) console.error("Error: Can't get Digimon:", error);
            } finally {
                if (!controller.signal.aborted) setLoading(false);
            }
        };
        fetchDigimons();

        return () => controller.abort();
    }, []);

    return (
        <section className="max-w-6xl mx-auto py-[100px]">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
                <div>
                    <h2 className="hanken-grotesk text-[2rem] font-bold">Recent Archival Entries</h2>
                    <p className="hanken-grotesk text-[var(--body-and-label-color)]">Authenticated data streams from the primary network layer.</p>
                </div>
                <Link
                    to="/digimons"
                    className="hanken-grotesk font-semibold inline-flex items-center gap-2 border border-[var(--secondary-color)] text-[var(--secondary-color)] rounded-md px-5 py-2.5 hover:bg-[var(--secondary-color)] hover:text-white transition-colors"
                >
                    View all Digimon
                    <ArrowRight size={18} aria-hidden="true" />
                </Link>
            </div>

            {loading ? (
                <div className="flex justify-center">
                    <p className="text-lg">Cargando...</p>
                </div>
            ) : (
                <div className="grid grid-cols-4 gap-8 py-4">
                    {digimons.map((digimon) => (
                        <DigimonGridCard
                            key={digimon.id}
                            digimon={digimon}
                            onOpen={setSelected}
                        />
                    ))}
                </div>
            )}

            {selected && (
                <DigimonModal digimon={selected} onClose={() => setSelected(null)} />
            )}
        </section>
    );
};

export default RecentEntries;
