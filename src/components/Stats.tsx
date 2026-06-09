//import { useDigimonsProvider } from "../contexts/SampleContext";

const Stats = () => {
    //const digimons = useDigimonsProvider();
    return (
        <section className="py-[20px] border-b border-gray-200">
            <h2 className="sr-only">Stats</h2>
            <div className="flex justify-between flex-wrap max-w-6xl mx-auto py-4">
                <div className="flex flex-col items-center justify-center">
                    <span className="hanken-grotesk font-semibold text-[2rem]">1400+</span>
                    <span className="jetbrains-mono uppercase text-[.75rem]">Species Cataloged</span>
                </div>
                <div className="flex flex-col items-center justify-center">
                    <span className="hanken-grotesk font-semibold text-[2rem]">12</span>
                    <span className="jetbrains-mono uppercase text-[.75rem]">Generations</span>
                </div>
                <div className="flex flex-col items-center justify-center">
                    <span className="hanken-grotesk font-semibold text-[2rem]">24/7</span>
                    <span className="jetbrains-mono uppercase text-[.75rem]">Data syncing</span>
                </div>
                <div className="flex flex-col items-center justify-center">
                    <span className="hanken-grotesk font-semibold text-[2rem]">0.01%</span>
                    <span className="jetbrains-mono uppercase text-[.75rem]">Error margin</span>
                </div>
                
            {/*<div className="w-full pt-8">
                <ul>
                    {digimons.map((digimon: any) => (
                        <li key={digimon.id}>
                            Name: {digimon.name} - Level: {digimon.level}
                        </li>
                    ))}
                </ul>
            </div> */}  
            </div>




        </section>
    );
};

export default Stats;