import { useId } from "react";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Kbd } from "@/components/ui/kbd";
import { SearchIcon } from "lucide-react";

const SearchBar = ({
    value,
    onChange,
    placeholder = "Search...",
}) => {
	const compId = useId()

    return (
        <InputGroup>
            <InputGroupAddon>
                <SearchIcon className="size-4" />
                <span className="sr-only">Search</span>
            </InputGroupAddon>
            <InputGroupInput
                id={compId}
                type="search"
                placeholder={placeholder}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="[&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none [&::-webkit-search-results-button]:appearance-none [&::-webkit-search-results-decoration]:appearance-none"
            />
            <InputGroupAddon align="inline-end">
                <Kbd>⌘k</Kbd>
            </InputGroupAddon>
        </InputGroup>
    );
};

export default SearchBar;
