/*************************************************
 * Component: SearchBar
 * Purpose:
 * Allows the user to search meals by name.
 *************************************************/

function SearchBar({
    value,
    onChange
}) {
    return (
        <input
            type="text"
            placeholder="Search meals..."
            value={value}
            onChange={(event) =>
                onChange(event.target.value)
            }
        />
    );
}

export default SearchBar;