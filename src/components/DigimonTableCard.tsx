import { useState } from "react";
import bwLogo from "../assets/bw-logo.svg";

type DigimonTableCardProps = {
  name: string;
  image: string;
  number: number;
  attributes: {
    id: number;
    attribute: string;
  }[];
  levels: {
    id: number;
    level: string;
  }[];
  viewMode: "grid" | "table";
};

const DigimonTableCard = ({
  name,
  image,
  number,
  attributes,
  levels,
}: DigimonTableCardProps) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <div className="bg-white flex justify-between items-center border border-gray-200 px-6 py-4  rounded-lg hover:shadow-lg transition-shadow w-full min-w-[unset]">
      <div className="flex gap-4">
        {!imageLoaded && (
          <div className="w-auto h-[80px] flex items-center justify-center">
            <div className="flex flex-col items-center justify-center animate-pulse bg-gray-300 h-full w-full rounded-lg">
              <img
                src={bwLogo}
                alt={`Loading ${name} image`}
                className="h-8 w-auto mx-auto"
              />
            </div>
          </div>
        )}
        <img
          className={`w-auto h-[80px] object-cover border border-gray-300 p-2 rounded-lg ${imageLoaded ? "block" : "hidden"}`}
          onLoad={() => setImageLoaded(true)}
          src={image}
          alt={name}
        />
        <div className="flex flex-col justify-center items-start">
          <h3 className="hanken-grotesk uppercase text-[1.25rem] mb-0">
            {name}
          </h3>

          <span className="jetbrains-mono text-[0.875rem] text-[var(--neutral-color)] text-right block">
            #00{number}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        {levels?.map((level) => (
          <div key={level.id} className="mr-2 flex flex-col items-start justify-start">
            <h4 className="hanken-grotesk uppercase text-[0.75rem] font-semibold text-[var(--neutral-color)] mb-2">
              Level
            </h4>
            <div>
              <span className="jetbrains-mono text-[0.7rem] leading-none border border-[var(--neutral-color)] p-1 hover:bg-black hover:text-white transition-colors">
                {level.level}
              </span>
            </div>
          </div>
        ))}
        <div>
          <div className="mr-2 flex flex-col items-start justify-start">
            {attributes.length > 0 ? (
              <h4 className="hanken-grotesk uppercase text-[0.75rem] font-semibold text-[var(--neutral-color)] mb-2">
                Attribute
              </h4>
            ) : (
              ""
            )}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {attributes?.map((attribute) => (
                <div key={attribute.id}>
                <span
                  className="jetbrains-mono text-[0.7rem] leading-none border border-[var(--neutral-color)] p-1 hover:bg-black hover:text-white transition-colors"
                >
                  {attribute.attribute}
                </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DigimonTableCard;
