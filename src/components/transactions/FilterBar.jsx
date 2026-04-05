import { Search } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { useTheme } from "../../hooks/useTheme";
import { ALL_CATEGORIES, SORT_OPTIONS } from "../../constants";
import { Card } from "../ui/Card";

export function FilterBar() {
  const { state, dispatch } = useApp();
  const t = useTheme();
  const { filters } = state;

  const setFilter = (patch) => dispatch({ type: "SET_FILTER", payload: patch });

  const hasActiveFilters =
    filters.search || filters.type !== "all" || filters.category !== "all";

  const selectStyle = {
    background:   t.hover,
    border:       `1px solid ${t.border}`,
    borderRadius: 10,
    padding:      "8px 12px",
    color:        t.text,
    fontSize:     13,
    outline:      "none",
    fontFamily:   "inherit",
    cursor:       "pointer",
    height:       38,
  };

  return (
    <Card style={{ padding: 16 }}>
      <div
        style={{
          display:     "flex",
          gap:         10,
          flexWrap:    "wrap",
          alignItems:  "center",
        }}
      >
        {/* Search */}
        <div style={{ position: "relative", flex: 1, minWidth: 180 }}>
          <Search
            size={13}
            style={{
              position:  "absolute",
              left:      11,
              top:       "50%",
              transform: "translateY(-50%)",
              color:     t.sub,
              pointerEvents: "none",
            }}
          />
          <input
            style={{
              ...selectStyle,
              paddingLeft: 32,
              width:       "100%",
            }}
            placeholder="Search transactions…"
            value={filters.search}
            onChange={(e) => setFilter({ search: e.target.value })}
          />
        </div>

        {/* Type filter */}
        <select
          style={selectStyle}
          value={filters.type}
          onChange={(e) => setFilter({ type: e.target.value })}
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        {/* Category filter */}
        <select
          style={selectStyle}
          value={filters.category}
          onChange={(e) => setFilter({ category: e.target.value })}
        >
          <option value="all">All Categories</option>
          {ALL_CATEGORIES.map((cat) => (
            <option key={cat}>{cat}</option>
          ))}
        </select>

        {/* Sort */}
        <select
          style={selectStyle}
          value={filters.sort}
          onChange={(e) => setFilter({ sort: e.target.value })}
        >
          {SORT_OPTIONS.map(({ value, label }) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>

        {/* Clear filters */}
        {hasActiveFilters && (
          <button
            onClick={() => dispatch({ type: "RESET_FILTERS" })}
            style={{
              background:   t.dangerFade,
              border:       "none",
              borderRadius: 10,
              padding:      "8px 14px",
              color:        t.danger,
              cursor:       "pointer",
              fontSize:     13,
              fontWeight:   600,
              fontFamily:   "inherit",
              height:       38,
            }}
          >
            Clear
          </button>
        )}
      </div>
    </Card>
  );
}
