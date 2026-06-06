const Hero = () => {
    return (
        <main className="h-[80vh] bg-[url('/src/assets/bg.jpg')] bg-cover bg-center h-screen">
            <section className="max-w-7xl mx-auto pt-[20vh]">
                <div className="max-w-xl mr-auto">
                    <span className="uppercase font-semibold hanken-grotesk text-[0.6875rem] text-[var(--secondary-color)] mb-4 block">Protocol 01: Archival entry</span>
                    <h2 className="font-bold hanken-grotesk text-[3rem] text-[var(--heading-color)] leading-[3rem] mb-4">The most complete digital archive in history.</h2>
                    <p className="hanken-grotesk text-[1rem] text-[var(--body-and-label-color)] w-[80%] ">Cataloging every known species from the digital realm with unprecedented precision. Explore deep metadata, evolutionary branches, and archival standards.</p>
                    {/* <input className="mt-4 w-[350px] bg-[var(--light-blue)] border-none rounded-xl py-2 pl-12 pr-4 focus:ring-2 focus:ring-secondary transition-all font-label-sm text-label-sm" type="text" placeholder="Find your partner..." /> */}
                </div>  
            </section>
        </main>
    );
};
export default Hero;