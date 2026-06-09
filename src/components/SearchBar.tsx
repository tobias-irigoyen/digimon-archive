type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
};

const SearchBar = ({ value, onChange }: SearchBarProps) => {
  
  
  return (
    <div className="flex justify-start items-center gap-4 mb-6 bg-white px-4 py-6 rounded-md border border-gray-300">
      <input
        className="w-[500px] border border-gray-400 rounded-lg py-2 pl-4 pr-4"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Find a Digimon..."
      />
    </div>
  );
};

export default SearchBar;
