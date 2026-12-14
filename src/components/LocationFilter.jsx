function LocationFilter({ locations, selected, onToggle }) {
  return (
    <fieldset>
      <legend>Location</legend>
      {locations.map((location) => (
        <label key={location} className="check">
          <input
            type="checkbox"
            checked={selected.includes(location)}
            onChange={() => onToggle(location)}
          />
          {location}
        </label>
      ))}
    </fieldset>
  );
}

export default LocationFilter;