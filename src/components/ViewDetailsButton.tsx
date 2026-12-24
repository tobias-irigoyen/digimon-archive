import { ArrowRight } from "lucide-react";

type ViewDetailsButtonProps = {
  name: string;
  onClick: () => void;
};

/**
 * The button covers its whole card (`after:inset-0`), so a click anywhere on
 * the card opens the details. The card needs the `group relative` classes.
 */
const ViewDetailsButton = ({ name, onClick }: ViewDetailsButtonProps) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={`View details of ${name}`}
    aria-haspopup="dialog"
    className="hanken-grotesk font-semibold text-[0.875rem] whitespace-nowrap inline-flex items-center gap-1.5 text-black outline-none after:absolute after:inset-0 after:rounded-lg focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-black"
  >
    <span className="group-hover:underline underline-offset-4">View details</span>
    <ArrowRight
      size={16}
      aria-hidden="true"
      className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
    />
  </button>
);

export default ViewDetailsButton;
