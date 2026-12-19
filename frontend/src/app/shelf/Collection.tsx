import Image from "next/image";

const games = [
  ["God of War", "1593500"],
  ["The Witcher 3: Wild Hunt", "292030"],
  ["Persona 5", "persona-5"],
  ["Hollow Knight: Silksong", "1030300"],
  ["Fallout 4", "377160"],
  ["The Last of Us", "the-last-of-us"],
  ["League of Legends", "league-of-legends"],
];

const books = [
  ["The Perks of Being a Wallflower", "9780671027346", "Stephen Chbosky"],
  ["Ready Player One", "9780307887443", "Ernest Cline"],
  ["The Martian", "9780553418026", "Andy Weir"],
  ["Mistborn: The Final Empire", "9780765350381", "Brandon Sanderson"],
  ["The Name of the Wind", "9780756404741", "Patrick Rothfuss"],
];

const anime = [
  ["Code Geass", "1575"],
  ["Mushishi", "457"],
  ["Grave of the Fireflies", "578"],
];

const manga = [
  ["Tokyo Ghoul", "9781421580364", "Sui Ishida"],
  ["Berserk", "9781593070205", "Kentaro Miura"],
  ["The Breaker", "9781950912247", "Jeon Geuk-jin & Park Jin-hwan"],
  ["Three Days of Happiness", "97553", "Sugaru Miaki & Shōichi Taguchi"],
];

export default function Collection({
  category,
}: {
  category: "games" | "books" | "anime" | "manga";
}) {
  const items = { games, books, anime, manga }[category];
  return (
    <section aria-label={category === "games" ? "Video games" : category}>
      <div className="bar">
        {category === "games" && <h2 id="games">Video games</h2>}
        <small>{String(items.length).padStart(2, "0")} picks</small>
      </div>
      <div className={category === "books" ? "games books" : "games"}>
        {items.map(([title, id, author], index) => (
          <a
            className="game in"
            key={id}
            style={{ animationDelay: index * 55 + "ms" }}
            href={
              id === "97553"
                ? "https://anilist.co/manga/97553/"
                : category === "anime"
                  ? "https://myanimelist.net/anime/" + id
                  : author
                    ? "https://openlibrary.org/isbn/" + id
                    : id === "league-of-legends"
                      ? "https://www.leagueoflegends.com/"
                      : id === "the-last-of-us"
                        ? "https://www.mobygames.com/game/60922/the-last-of-us/"
                        : id === "persona-5"
                          ? "https://store.playstation.com/en-us/product/UP2611-CUSA05877_00-PERSONA512345678"
                          : "https://store.steampowered.com/app/" + id + "/"
            }
          >
            <Image
              width={300}
              height={450}
              src={"/" + category + "/" + id + ".jpg"}
              alt=""
              unoptimized
            />
            <strong>{title}</strong>
            {author && <div className="author">{author}</div>}
            {id === "9780765350381" && <small>my favorite in the series</small>}
          </a>
        ))}
      </div>
    </section>
  );
}
