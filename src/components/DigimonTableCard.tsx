import DigimonThumbnail from "./DigimonThumbnail";
import ViewDetailsButton from "./ViewDetailsButton";
import { useDigimonDetail } from "../hooks/useDigimonDetail";
import { useInView } from "../hooks/useInView";
import type { DigimonSummary } from "../services/digimonApi";

type DigimonCardProps = {
  digimon: DigimonSummary;
  onOpen: (digimon: DigimonSummary) => void;
};

const TagGroup = ({
  title,
  tags,
}: {
  title: string;
  tags: { id: number; label: string }[];
}) => (
  <div className="mr-2 flex flex-col items-start justify-start">
    <h4 className="hanken-grotesk uppercase text-[0.75rem] font-semibold text-[var(--neutral-color)] mb-2">
      {title}
    </h4>
    <div className="flex flex-wrap items-center gap-2">
      {tags.map((tag) => (
        <span
          key={tag.id}
          className="jetbrains-mono text-[0.7rem] leading-none border border-[var(--neutral-color)] p-1"
        >
          {tag.label}
        </span>
      ))}
    </div>
  </div>
);

const DigimonTableCard = ({ digimon, onOpen }: DigimonCardProps) => {
  const { ref, inView } = useInView<HTMLDivElement>();
  const { detail, failed } = useDigimonDetail(digimon.id, inView);

  const levels = detail?.levels ?? [];
  const attributes = detail?.attributes ?? [];

  return (
    <div
      ref={ref}
      className="group relative bg-white flex justify-between items-center gap-4 border border-gray-200 px-6 py-4 rounded-lg hover:shadow-lg hover:border-black transition w-full"
    >
      <div className="flex gap-4">
        <DigimonThumbnail
          name={digimon.name}
          image={digimon.image}
          size="table"
        />
        <div className="flex flex-col justify-center items-start">
          <h3 className="hanken-grotesk uppercase text-[1.25rem] mb-0">
            {digimon.name}
          </h3>

          <span className="jetbrains-mono text-[0.875rem] text-[var(--neutral-color)] block">
            #00{digimon.id}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-end gap-x-6 gap-y-3">
        <div className="flex flex-wrap items-start justify-end gap-2">
          {!detail && !failed && (
            <span className="h-10 w-32 rounded bg-gray-200 animate-pulse" />
          )}
          {levels.length > 0 && (
            <TagGroup
              title="Level"
              tags={levels.map(({ id, level }) => ({ id, label: level }))}
            />
          )}
          {attributes.length > 0 && (
            <TagGroup
              title="Attribute"
              tags={attributes.map(({ id, attribute }) => ({
                id,
                label: attribute,
              }))}
            />
          )}
        </div>
        <ViewDetailsButton
          name={digimon.name}
          onClick={() => onOpen(digimon)}
        />
      </div>
    </div>
  );
};

export default DigimonTableCard;
