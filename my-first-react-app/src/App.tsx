import "./App.css";
import { Card } from "./components/components/card";
import { MusicCard } from "./mucic/musicCard";

const blogPosts = [
  {
    title: "dagur í lífinu mínu",
    text: "í dag fór ég að vinna",
    image:
      "https://imageio.forbes.com/specials-images/imageserve/647f8116232e9b434557b386/0x0.jpg?format=jpg&crop=5272,2964,x0,y272,safe&height=900&width=1600&fit=bounds",
    authorName: "Aron",
  },
  {
    title: "mitt líf",
    text: "erfiður vinnudagur",
    image:
      "https://imageio.forbes.com/specials-images/imageserve/647f8116232e9b434557b386/0x0.jpg?format=jpg&crop=5272,2964,x0,y272,safe&height=900&width=1600&fit=bounds",
    authorName: "jón",
  },
];

const musicData = [
  {
    title: "lægið Stál og kvífur",
    songText: "klasíg með bubba",
    image:
      "https://geymd.arnastofnun.is/ismus/data/ddd25054-0755-4273-8dce-7bf9d492ad14/filename.jpg",
    authorName: "bubbi",
  },
];

function App() {
  return (
    <div>
      <h2>Hæ</h2>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {blogPosts.map((blog) => (
          <Card
            title={blog.title}
            text={blog.text}
            image={blog.image}
            authorName={blog.authorName}
          />
        ))}
      </div>
      <div>
        <h2>top list songs</h2>
        {musicData.map((songs) => (
          <MusicCard
            tirle={songs.title}
            songText={songs.songText}
            imege={songs.image}
            authorName={songs.authorName}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
