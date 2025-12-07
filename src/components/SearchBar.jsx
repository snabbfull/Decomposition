/**
 * Поле поиска с кнопкой для отправки запроса.
 */
export function SearchBar() {
  return (
    <div className="search-bar">
      <input type="text" placeholder="Поиск..." />
      <button>Искать</button>
    </div>
  );
}
