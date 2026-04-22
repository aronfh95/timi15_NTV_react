import "./musicCard.css";

export function MusicCard({
  title,
  songText,
  image,
  authorName,
}: {
  tirle: string;
  text: string;
  imege: string;
  authorName: string;
}) {
  return (
    <div id="music">
      <h2>{title}</h2>
      <p>{songText}</p>
      <img src={image} />
      <p>Author: {authorName}</p>
    </div>
  );
}
