import Site from "../neon/Site";
import Feed from "./Feed";
export const metadata = { title: "music" };
export default function Music() {
  return (
    <Site page="/music">
      <div className="intro">
        <small>04 / Listening room</small>
        <h1>Music</h1>
        <p className="lead">
          I play guitar and I’ll take any excuse to sing karaoke. My own
          releases will live here. For now, here’s what I’m listening to.
        </p>
      </div>
      <Feed />
    </Site>
  );
}
