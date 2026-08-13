/*************************************************
 * Component: SortMenu
 * Purpose:
 * Allows the user to choose how meals are sorted.
 *************************************************/

function SortMenu({
    value,
    onChange
}) {

    return (
        <select
            value={value}
            onChange={(event) => 
                onChange(event.target.value)
            }
        >
                <option value="name">
                    Name (A-Z)
                </option>

                <option value="calories">
                    Calories
                </option>

                <option value="protein">
                    Protein
                </option>

                <option value="carbs">
                    Carbs
                </option>

                <option value="fat">
                    Fat
                </option>
        </select>
    );
}


export default SortMenu;