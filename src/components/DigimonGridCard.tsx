import DigimonThumbnail from "./DigimonThumbnail";
import ViewDetailsButton from "./ViewDetailsButton";
import { useDigimonDetail } from "../hooks/useDigimonDetail";
import { useInView } from "../hooks/useInView";
import type { DigimonSummary } from "../services/digimonApi";

type DigimonCardProps = {
  digimon: DigimonSummary;
  onOpen: (digimon: DigimonSummary) => void;
};

const tagClass =
  "jetbrains-mono text-[0.7rem] border border-[var(--neutral-color)] px-1 py-0";

const DigimonGridCard = ({ digimon, onOpen }: DigimonCardProps) => {
  const { ref, inView } = useInView<HTMLDivElement>();
  const { detail, failed } = useDigimonDetail(digimon.id, inView);

  return (
    <div
      ref={ref}
      className="group relative flex flex-col bg-white border border-gray-200 p-6 rounded-lg hover:shadow-lg hover:border-black transition min-w-[250px] w-[250px]"
    >
      <div className="mb-4">
        <DigimonThumbnail
          name={digimon.name}
          image={digimon.image}
          size="grid"
        />
      </div>

      <span className="jetbrains-mono text-[0.875rem] text-[var(--neutral-color)] text-right block">
        #00{digimon.id}
      </span>

      <h3 className="hanken-grotesk uppercase text-[1.125rem] mb-3">
        {digimon.name}
      </h3>

      <div className="flex flex-wrap items-start gap-4 min-h-[1.3rem]">
        {!detail && !failed && (
          <span className="h-[1.2rem] w-24 rounded bg-gray-200 animate-pulse" />
        )}
        {detail?.levels?.map((level) => (
          <span key={level.id} className={tagClass}>
            {level.level}
          </span>
        ))}
        {detail?.attributes?.map((attribute) => (
          <span key={attribute.id} className={tagClass}>
            {attribute.attribute}
          </span>
        ))}
      </div>

      <div className="mt-auto pt-5 flex justify-end">
        <ViewDetailsButton
          name={digimon.name}
          onClick={() => onOpen(digimon)}
        />
      </div>
    </div>
  );
};

export default DigimonGridCard;
