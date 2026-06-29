const SearchBar = ({ value, onChange }) => {

  return (

    <input

      value={value}

      placeholder="Search User..."

      onChange={(e) =>

        onChange(e.target.value)

      }

      className="rounded-lg border px-4 py-2"

    />

  );

};

export default SearchBar;
// 