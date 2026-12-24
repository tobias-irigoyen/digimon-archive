import { useState } from "react";
import bwLogo from "../assets/bw-logo.svg";

type DigimonThumbnailProps = {
  name: string;
  image: string;
  size: "grid" | "table";
};

const SIZES = {
  grid: { box: "w-full h-[165px]", image: "p-6", logo: "h-12" },
  table: { box: "w-[80px] h-[80px] shrink-0", image: "p-2", logo: "h-8" },
};

const DigimonThumbnail = ({ name, image, size }: DigimonThumbnailProps) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const styles = SIZES[size];

  return (
    <div
      className={`relative border border-gray-300 rounded-lg overflow-hidden ${styles.box}`}
    >
      {!imageLoaded && (
        <div className="absolute inset-0 flex items-center justify-center animate-pulse bg-gray-300">
          <img src={bwLogo} alt="" className={`${styles.logo} w-auto`} />
        </div>
      )}

      <img
        src={image}
        alt={name}
        onLoad={() => setImageLoaded(true)}
        className={`h-full w-full object-contain ${styles.image} ${
          imageLoaded ? "" : "opacity-0"
        }`}
      />
    </div>
  );
};

export default DigimonThumbnail;
