import {
  ChevronDown,
  House,
  LayoutGrid,
  MapPin,
  Search,
  Tag,
} from "lucide-react";

const propertyTypes = [
  { value: "", label: "All Types" },
  { value: "residential", label: "Residential" },
  { value: "commercial", label: "Commercial" },
  { value: "land", label: "Land" },
];

const propertyStatuses = [
  { value: "", label: "All Status" },
  { value: "available", label: "Available" },
  { value: "under-construction", label: "Under Construction" },
  { value: "coming-soon", label: "Coming Soon" },
  { value: "sold", label: "Sold" },
  { value: "rented", label: "Rented" },
];

export default function PropertySearch() {
  return (
    <form
      className="property-search"
      action="/properties"
      method="get"
      aria-label="Search properties"
    >
      <div className="property-search__field">
        <House aria-hidden="true" className="property-search__icon" size={23} />
        <div className="property-search__control">
          <label htmlFor="property-type">Property Type</label>
          <select id="property-type" name="type" defaultValue="">
            {propertyTypes.map((option) => (
              <option key={option.value || "all"} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            className="property-search__chevron"
            size={14}
          />
        </div>
      </div>

      <div className="property-search__field">
        <MapPin
          aria-hidden="true"
          className="property-search__icon"
          size={23}
        />
        <div className="property-search__control">
          <label htmlFor="property-location">Location</label>
          <select id="property-location" name="location" defaultValue="">
            <option value="">Any Location</option>
            <option value="abuja">Abuja, FCT</option>
          </select>
          <ChevronDown
            aria-hidden="true"
            className="property-search__chevron"
            size={14}
          />
        </div>
      </div>

      <div className="property-search__field">
        <Tag aria-hidden="true" className="property-search__icon" size={23} />
        <div className="property-search__control">
          <label htmlFor="property-price">Price Range</label>
          <select id="property-price" name="maxPrice" defaultValue="">
            <option value="">Any Price</option>
            <option value="50000000">Up to ₦50,000,000</option>
            <option value="100000000">Up to ₦100,000,000</option>
            <option value="250000000">Up to ₦250,000,000</option>
          </select>
          <ChevronDown
            aria-hidden="true"
            className="property-search__chevron"
            size={14}
          />
        </div>
      </div>

      <div className="property-search__field">
        <LayoutGrid
          aria-hidden="true"
          className="property-search__icon"
          size={23}
        />
        <div className="property-search__control">
          <label htmlFor="property-status">Property Status</label>
          <select id="property-status" name="status" defaultValue="">
            {propertyStatuses.map((option) => (
              <option key={option.value || "all"} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            className="property-search__chevron"
            size={14}
          />
        </div>
      </div>

      <button className="property-search__submit" type="submit">
        <Search aria-hidden="true" size={19} />
        Search Properties
      </button>
    </form>
  );
}
