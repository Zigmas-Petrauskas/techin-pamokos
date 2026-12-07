import { Search, ArrowDownUp } from "lucide-react";

// Vizitų paieškos ir rūšiavimo komponentas
const AppointmentFilters = ({
  search,
  setSearch,
  sortBy,
  setSortBy,
  sortOrder,
  setSortOrder,
}) => {
  return (
    <div className="grid gap-3 rounded-lg bg-(--color-surface) p-4 shadow-(--shadow-card) md:grid-cols-3">
      {/* Vizitų paieška */}
      <div>
        <label htmlFor="search" className="mb-1 block font-medium">
          Paieška
        </label>

        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-(--color-text-muted)"
            aria-hidden="true"
          />

          <input
            id="search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Gyvūnas arba savininkas"
            maxLength={200}
            className="h-(--input-height) w-full rounded-md border border-(--color-border) bg-(--color-surface) pl-10 pr-3"
          />
        </div>
      </div>

      {/* Rūšiavimo kriterijus */}
      <div>
        <label htmlFor="sortBy" className="mb-1 block font-medium">
          Rūšiuoti pagal
        </label>

        <select
          id="sortBy"
          value={sortBy}
          onChange={(event) => setSortBy(event.target.value)}
          className="h-(--input-height) w-full rounded-md border border-(--color-border) bg-(--color-surface) px-3"
        >
          <option value="petName">Gyvūno vardą</option>
          <option value="ownerName">Savininko vardą</option>
          <option value="visitDate">Vizito datą</option>
        </select>
      </div>

      {/* Rūšiavimo kryptis */}
      <div>
        <label
          htmlFor="sortOrder"
          className="mb-1 flex items-center gap-2 font-medium"
        >
          <ArrowDownUp size={16} aria-hidden="true" />
          Rūšiavimo tvarka
        </label>

        <select
          id="sortOrder"
          value={sortOrder}
          onChange={(event) => setSortOrder(event.target.value)}
          className="h-(--input-height) w-full rounded-md border border-(--color-border) bg-(--color-surface) px-3"
        >
          <option value="asc">Didėjančia tvarka</option>
          <option value="desc">Mažėjančia tvarka</option>
        </select>
      </div>
    </div>
  );
};

export default AppointmentFilters;
