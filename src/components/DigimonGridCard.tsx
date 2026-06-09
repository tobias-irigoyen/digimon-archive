import { useState } from "react";
import bwLogo from "../assets/bw-logo.svg";

type DigimonGridCardProps = {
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

const DigimonGridCard = ({
  name,
  image,
  number,
  attributes,
  levels,
}: DigimonGridCardProps) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <div
      className={`bg-white border border-gray-200 p-6 rounded-lg hover:shadow-lg transition-shadow min-w-[250px] w-[250px]`}
    >
      {!imageLoaded && (
        <div className="w-auto h-[165px] flex items-center justify-center">
          <div className="flex flex-col items-center justify-center animate-pulse bg-gray-300 h-full w-full rounded-lg">
            <img src={bwLogo} alt={`Loading ${name} image`} className="h-12 w-auto mx-auto" />
          </div>
        </div>
      )}

      <img
        src={image}
        alt={name}
        onLoad={() => setImageLoaded(true)}
        className={`w-auto h-[165px] object-cover mb-4 mx-auto border border-gray-300 p-6 rounded-lg ${
          imageLoaded ? "block" : "hidden"
        }`}
      />

      <span className="jetbrains-mono text-[0.875rem] text-[var(--neutral-color)] text-right block">
        #00{number}
      </span>

      <h3 className="hanken-grotesk uppercase text-[1.125rem] mb-3">{name}</h3>

      <div className="flex flex-wrap gap-4">
        {levels?.map((level) => (
          <span
            key={level.id}
            className="jetbrains-mono text-[0.7rem] border border-[var(--neutral-color)] px-1 py-0 hover:bg-black hover:text-white transition-colors"
          >
            {level.level}
          </span>
        ))}
        {attributes?.map((attribute) => (
          <span
            key={attribute.id}
            className="jetbrains-mono text-[0.7rem] border border-[var(--neutral-color)] px-1 py-0 hover:bg-black hover:text-white transition-colors"
          >
            {attribute.attribute}
          </span>
        ))}
      </div>
    </div>
  );
};

export default DigimonGridCard;
