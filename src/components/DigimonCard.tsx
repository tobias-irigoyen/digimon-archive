type DigimonCardProps = {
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
};

const DigimonCard = ({
    name,
    image,
    number,
    attributes,
    levels
}: DigimonCardProps) => {
    return (
        <div className="">
            <img
                className="w-[240px] h-[240px] object-cover mb-4"
                src={image}
                alt={name}
            />

            <span className="jetbrains-mono text-[0.875rem] text-[var(--neutral-color)]">
                Serial: {number}-ALPHA
            </span>

            <h3 className="hanken-grotesk text-[2rem] font-semibold mb-3">
                {name}
            </h3>

            <div className="flex flex-wrap gap-4">
                {levels?.map((level) => (
                    <span
                        key={level.id}
                        className="jetbrains-mono text-[0.75rem] border border-[var(--neutral-color)] px-2 py-1"
                    >
                        {level.level}
                    </span>
                ))}
                {attributes?.map((attribute) => (
                    <span
                        key={attribute.id}
                        className="jetbrains-mono text-[0.75rem] border border-[var(--neutral-color)] px-2 py-1"
                    >
                        {attribute.attribute}
                    </span>
                ))}
            </div>
        </div>
    );
};

export default DigimonCard;