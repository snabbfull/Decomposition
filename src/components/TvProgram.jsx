/**
 * Виджет телепрограммы
 */

export function TvProgram() {
  return (
    <div className="tv-widget">
      <h2>Телепрограмма</h2>
      <TVItem time="18:00" program="Новости" chanel="Первый канал" />
      <TVItem time="19:00" program="Фильм 'Приключения'" chanel="Кино" />
      <TVItem time="21:00" program="Спорт" chanel="Спорт" />
    </div>
  )
}

function TVItem({ time, program, chanel }) {
  return (
    <div className="tv-item">
      <span className="tv-time">{time}</span>
      <span className="tv-program">{program}</span>
      <span className="tv-chanel">{chanel}</span>
    </div>
  );
}
