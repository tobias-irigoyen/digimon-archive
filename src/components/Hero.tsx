import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const Hero = () => {
    return (
        <main className="h-[70vh] bg-[url('/src/assets/bg.jpg')] bg-cover bg-center">
            <section className="max-w-6xl mx-auto pt-[20vh]">
                <div className="max-w-xl mr-auto">
                    <span className="uppercase font-semibold hanken-grotesk text-[0.6875rem] text-[var(--secondary-color)] mb-4 block">Protocol 01: Archival entry</span>
                    <h2 className="font-bold hanken-grotesk text-[3rem] text-[var(--heading-color)] leading-[3rem] mb-4">The most complete digital archive in history.</h2>
                    <p className="hanken-grotesk text-[1rem] text-[var(--body-and-label-color)] w-[80%] ">Cataloging every known species from the digital realm with unprecedented precision. Explore deep metadata, evolutionary branches, and archival standards.</p>
                    <Link
                        to="/digimons"
                        className="hanken-grotesk font-semibold inline-flex items-center gap-2 mt-8 bg-[var(--secondary-color)] text-white rounded-md px-6 py-3 hover:bg-[var(--primary-color)] transition-colors"
                    >
                        View archive
                        <ArrowRight size={18} aria-hidden="true" />
                    </Link>
                </div>  
            </section>
        </main>
    );
};
export default Hero;