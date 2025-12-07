/**
 * Виджет посещенных страниц
 */
export function Visited() {
  return (
    <div className="visited-widget">
      <h2>Посещаемое</h2>
      <VisitedItem
        title="Example Site 1"
        discription="Описание посещенного сайта 1."
        link="https://example.com/site1"
      />
      <VisitedItem
        title="Example Site 2"
        discription="Описание посещенного сайта 2."
        link="https://example.com/site2"
      />
      <VisitedItem
        title="Example Site 3"
        discription="Описание посещенного сайта 3."
        link="https://example.com/site3"
      />
    </div>
  )
}

function VisitedItem ({ title, discription, link }) {
  return (
    <div className="visited-item">
      <a href={link} className="visited-link">
        {title}
      </a>
      <p className="visited-discription">{discription}</p>
    </div>
  );
}