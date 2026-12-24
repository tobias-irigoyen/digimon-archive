import { useEffect, useRef, useState, type ReactNode } from "react";
import { LoaderCircle, X } from "lucide-react";
import { useDigimonDetail } from "../hooks/useDigimonDetail";
import type { DigimonSummary, Evolution } from "../services/digimonApi";

type DigimonModalProps = {
  digimon: DigimonSummary;
  onClose: () => void;
};

const VISIBLE_EVOLUTIONS = 8;

const Fact = ({ label, value }: { label: string; value?: string | null }) =>
  value ? (
    <div>
      <dt className="jetbrains-mono text-[0.75rem] text-[var(--neutral-color)]">
        {label}
      </dt>
      <dd className="hanken-grotesk font-semibold text-[var(--heading-color)]">
        {value}
      </dd>
    </div>
  ) : null;

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="border-t border-gray-200 pt-6 mt-6">
    <h3 className="hanken-grotesk font-bold text-[1.125rem] text-[var(--heading-color)] mb-3">
      {title}
    </h3>
    {children}
  </section>
);

const EvolutionList = ({
  title,
  evolutions,
}: {
  title: string;
  evolutions?: Evolution[];
}) => {
  const [showAll, setShowAll] = useState(false);

  if (!evolutions?.length) return null;

  const visible = showAll ? evolutions : evolutions.slice(0, VISIBLE_EVOLUTIONS);

  return (
    <Section title={`${title} (${evolutions.length})`}>
      <ul className="flex flex-wrap gap-2">
        {visible.map((evolution, index) => (
          <li
            key={`${evolution.digimon}-${index}`}
            className="hanken-grotesk text-[0.875rem] bg-[var(--tertiary-color)] text-[var(--heading-color)] rounded-md px-3 py-1.5"
          >
            {evolution.digimon}
            {evolution.condition && (
              <span className="block text-[0.75rem] text-[var(--body-and-label-color)]">
                {evolution.condition}
              </span>
            )}
          </li>
        ))}
      </ul>

      {evolutions.length > VISIBLE_EVOLUTIONS && (
        <button
          type="button"
          onClick={() => setShowAll(!showAll)}
          aria-expanded={showAll}
          className="hanken-grotesk font-semibold text-[0.875rem] text-[var(--secondary-color)] hover:underline mt-3"
        >
          {showAll ? "Show fewer" : `Show all ${evolutions.length}`}
        </button>
      )}
    </Section>
  );
};

const DigimonModal = ({ digimon, onClose }: DigimonModalProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { detail, failed } = useDigimonDetail(digimon.id);

  useEffect(() => {
    // showModal keeps the focus inside, closes with Escape and gives the
    // focus back to the thumbnail when it closes
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const close = () => dialogRef.current?.close();

  const description =
    detail?.descriptions?.find((item) => item.language?.startsWith("en")) ??
    detail?.descriptions?.[0];

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => {
        // Only a click on the backdrop has the dialog itself as target
        if (event.target === event.currentTarget) close();
      }}
      aria-labelledby="digimon-modal-title"
      className="m-auto w-[calc(100%-2rem)] max-w-4xl max-h-[90vh] overflow-hidden rounded-lg bg-white p-0 backdrop:bg-black/60"
    >
      <div className="relative max-h-[90vh] overflow-y-auto md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div className="p-8 pb-0 md:pb-8 md:sticky md:top-0 md:h-[min(90vh,560px)] flex items-center justify-center">
          <img
            src={digimon.image}
            alt={digimon.name}
            className="h-[240px] md:h-auto w-full md:max-h-full object-contain"
          />
        </div>

        <div className="p-6 md:p-8 md:border-l md:border-gray-200">
          <span className="jetbrains-mono text-[0.875rem] text-[var(--neutral-color)] block">
            #00{digimon.id}
          </span>
          <h2
            id="digimon-modal-title"
            className="hanken-grotesk uppercase font-bold text-[2rem] leading-tight text-[var(--heading-color)] mb-6 md:pr-10 break-words"
          >
            {digimon.name}
          </h2>

          {!detail && !failed && (
            <div role="status" className="flex justify-center py-12">
              <LoaderCircle className="animate-spin" aria-hidden="true" />
              <span className="sr-only">Loading details</span>
            </div>
          )}

          {failed && (
            <p role="alert" className="text-red-600">
              The details could not be loaded. Close this window and try again.
            </p>
          )}

          {detail && (
            <>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-4">
                <Fact
                  label="Level"
                  value={detail.levels?.map((item) => item.level).join(", ")}
                />
                <Fact
                  label="Attribute"
                  value={detail.attributes?.map((item) => item.attribute).join(", ")}
                />
                <Fact
                  label="Type"
                  value={detail.types?.map((item) => item.type).join(", ")}
                />
                <Fact label="Release year" value={detail.releaseDate} />
                <Fact
                  label="X-Antibody"
                  value={detail.xAntibody ? "Yes" : "No"}
                />
              </dl>

              {description?.description && (
                <Section title="Profile">
                  <p className="hanken-grotesk text-[var(--body-and-label-color)] leading-relaxed whitespace-pre-line">
                    {description.description}
                  </p>
                </Section>
              )}

              {detail.fields?.length > 0 && (
                <Section title="Fields">
                  <ul className="flex flex-wrap gap-x-5 gap-y-3">
                    {detail.fields.map((field) => (
                      <li
                        key={field.id}
                        className="hanken-grotesk flex items-center gap-2 text-[var(--heading-color)]"
                      >
                        {field.image && (
                          <img src={field.image} alt="" className="h-6 w-6 object-contain" />
                        )}
                        {field.field}
                      </li>
                    ))}
                  </ul>
                </Section>
              )}

              {detail.skills?.length > 0 && (
                <Section title={`Skills (${detail.skills.length})`}>
                  <ul className="space-y-4">
                    {detail.skills.map((skill) => (
                      <li key={skill.id} className="hanken-grotesk">
                        <span className="font-semibold text-[var(--heading-color)]">
                          {skill.skill}
                        </span>
                        {skill.translation && (
                          <span className="text-[var(--neutral-color)]">
                            {" "}
                            ({skill.translation})
                          </span>
                        )}
                        {skill.description && (
                          <p className="text-[0.9375rem] text-[var(--body-and-label-color)]">
                            {skill.description}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                </Section>
              )}

              <EvolutionList
                title="Evolves from"
                evolutions={detail.priorEvolutions}
              />
              <EvolutionList
                title="Evolves into"
                evolutions={detail.nextEvolutions}
              />
            </>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={close}
        aria-label="Close"
        className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-md border border-gray-300 bg-white text-[var(--primary-color)] hover:bg-[var(--secondary-color)] hover:border-[var(--secondary-color)] hover:text-white transition-colors"
      >
        <X size={20} />
      </button>
    </dialog>
  );
};

export default DigimonModal;
