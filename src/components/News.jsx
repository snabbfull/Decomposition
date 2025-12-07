/**
 * News Component отвеает за отображение интерактивного списка новостей.
 * Каждый элемент новостей включает изображение, заголовок и ссылку для чтения полной статьи.
 */

function NewsItem({ img, title, link }) {
  return (
    <div className="news-item">
      <img src={img} alt={title} className="news-image" />
      <h3 className="news-title">{title}</h3>
      <a href={link} className="news-link">Read more</a>
    </div>
  );
}

export function News() {
  const newsData = [
    {
      img: 'https://example.com/image1.jpg',
      title: 'News Item 1',
      link: 'https://example.com/news1'
    },
    {
      img: 'https://example.com/image2.jpg',
      title: 'News Item 2',
      link: 'https://example.com/news2'
    },
    {
      img: 'https://example.com/image3.jpg',
      title: 'News Item 3',
      link: 'https://example.com/news3'
    }
  ];

  return (
    <div className="news-container">
      {newsData.map((item, index) => (
        <NewsItem
          key={index}
          img={item.img}
          title={item.title}
          link={item.link}
        />
      ))}
    </div>
  );
}