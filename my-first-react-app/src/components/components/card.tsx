import "./card.css";

export function Card({
  title,
  text,
  image,
  authorName,
}: {
  title: string;
  text: string;
  image: string;
  authorName: string;
}) {
  return (
    <div id="card">
      <h2>{title}</h2>
      <p>{text}</p>
      <img src={image} />
      <p>Author: {authorName}</p>
    </div>
  );
}
