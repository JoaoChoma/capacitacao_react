function CategoryFilter({ categories, selectedCategory, onCategoryChange }) {
  return (
    <label className="category-field">
      <span>Categoria</span>
      <select
        value={selectedCategory}
        onChange={(event) => onCategoryChange(event.target.value)}
      >
        <option value="Todas">Todas</option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
    </label>
  );
}

export default CategoryFilter;
