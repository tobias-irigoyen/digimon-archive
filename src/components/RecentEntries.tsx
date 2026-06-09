import { useEffect, useState, useContext } from "react";
import DigimonCard from "./DigimonGridCard";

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
};

const RecentEntries = () => {
    const [digimons, setDigimons] = useState<Digimon[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDigimons = async () => {
            try {
                setLoading(true);
                const response = await fetch(`https://digi-api.com/api/v1/digimon?page=0&pageSize=4`);
                const data = await response.json();
                const detailedDigimons = await Promise.all(
                    data.content.map(
                        async (digimon: {
                            id: number;
                            name: string;
                            image: string;
                            href: string;
                        }) => {
                            const detailResponse = await fetch(digimon.href);
                            const detailData = await detailResponse.json();
                            return {
                                id: detailData.id,
                                name: detailData.name,
                                image: detailData.images?.[0]?.href ?? digimon.image,
                                href: digimon.href,
                                attributes: detailData.attributes ?? [],
                                levels: detailData.levels ?? [],
                            };
                        }
                    )
                );
                setDigimons(detailedDigimons);
            } catch (error) {
                console.error("Error: Can't get Digimon:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchDigimons();
    }, []);

    return (
        <section className="max-w-6xl mx-auto py-[100px]">
            <h2 className="hanken-grotesk text-[2rem] font-bold">Recent Archival Entries</h2>
            <p className="hanken-grotesk text-[var(--body-and-label-color)] mb-6">Authenticated data streams from the primary network layer.</p>

            {loading ? (
                <div className="flex justify-center">
                    <p className="text-lg">Cargando...</p>
                </div>
            ) : (
                <div className="grid grid-cols-4 gap-8 py-4">
                    {digimons.map((digimon) => (
                        <DigimonCard
                            key={digimon.id}
                            name={digimon.name}
                            image={digimon.image}
                            number={digimon.id}
                            attributes={digimon.attributes}
                            levels={digimon.levels}
                            viewMode="grid"
                        />
                    ))}
                </div>
            )}
        </section>
    );
};

export default RecentEntries;