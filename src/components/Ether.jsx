/**
 * Сейчас в эфире
 */

export function Ether () {
  return (
    <div className="ether-widget">
      <h2>Сейчас в эфире</h2>
      <EtherItem
        img="https://via.placeholder.com/50"
        title="Шоу 'Утро с нами'"
        link="https://example.com/morning-show"
        chanel="Канал 1"
      />
      <EtherItem
        img="https://via.placeholder.com/50"
        title="Документальный фильм 'Природа'"
        link="https://example.com/nature-doc"
        chanel="Канал 2"
      />
      <EtherItem
        img="https://via.placeholder.com/50"
        title="Музыкальный концерт"
        link="https://example.com/music-concert"
        chanel="Музыка ТВ"
      />
    </div>
  )
}

function EtherItem({ img, title, link, chanel }) { 
  return (
    <div className="ether-item">
      <img src={img} alt={title} className="ether-img" />
      <a href={link} className="ether-link">
        {title}
      </a>
      <span className="ether-chanel">{chanel}</span>
    </div>
  );
}