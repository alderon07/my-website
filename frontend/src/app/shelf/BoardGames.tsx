import Image from "next/image";

const boardGames = [
  { title: "Magical Athlete", id: "454103", file: "454103.png" },
  { title: "Harmonies", id: "414317", file: "414317.png" },
  { title: "Flip 7", id: "420087", file: "420087.jpg" },
];

export default function BoardGames() {
  return (
    <section aria-labelledby="board-games">
      <div className="bar">
        <h2 id="board-games">Board games</h2>
        <small>{String(boardGames.length).padStart(2, "0")} picks</small>
      </div>
      <div className="games board-games">
        {boardGames.map(({ title, id, file }, index) => (
          <a
            className="game in"
            key={id}
            style={{ animationDelay: index * 55 + "ms" }}
            href={"https://boardgamegeek.com/boardgame/" + id}
          >
            <Image
              src={"/board-games/" + file}
              width={320}
              height={320}
              alt=""
            />
            <strong>{title}</strong>
          </a>
        ))}
      </div>
    </section>
  );
}
