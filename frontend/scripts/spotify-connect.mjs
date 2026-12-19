import { createServer } from "node:http";
import { randomBytes } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";

const { SPOTIFY_CLIENT_ID: client_id, SPOTIFY_CLIENT_SECRET: secret } =
  process.env;
if (!client_id || !secret)
  throw Error("Set SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET in .env.local");
const redirect_uri = "http://127.0.0.1:43821/callback";
const state = randomBytes(32).toString("hex");
const scope = "user-read-currently-playing user-top-read";
const params = new URLSearchParams({
  response_type: "code",
  client_id,
  redirect_uri,
  state,
  scope,
  show_dialog: "true",
});
let pending = false;
const server = createServer(async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (req.headers.host !== "127.0.0.1:43821") return res.writeHead(403).end();
  if (req.url === "/callback" || req.url === "/") {
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("X-Frame-Options", "DENY");
    return res.end(`<!doctype html><title>connect spotify</title>
      <body style="background:#101017;color:white;font:18px system-ui;padding:8%">
      <h1>connect spotify</h1>
      <p>add <code>${redirect_uri}</code> to your spotify app’s redirect URIs and save.</p>
      <p>authorize your website to show your current track and top artists publicly.</p>
      <a style="color:#54f4e1" href="https://accounts.spotify.com/authorize?${params.toString().replaceAll("&", "&amp;")}">continue to spotify ↗</a></body>`);
  }
  if (!req.url.startsWith("/callback?")) return res.writeHead(404).end();
  const url = new URL(req.url, redirect_uri);
  if (
    url.pathname != "/callback" ||
    pending ||
    url.searchParams.get("state") !== state
  )
    return res.writeHead(403).end();
  pending = true;
  try {
    const code = url.searchParams.get("code");
    if (!code) throw Error();
    const response = await fetch("https://accounts.spotify.com/api/token", {
      method: "POST",
      headers: {
        Authorization:
          "Basic " + Buffer.from(client_id + ":" + secret).toString("base64"),
      },
      body: new URLSearchParams({
        grant_type: "authorization_code",
        code,
        redirect_uri,
      }),
      signal: AbortSignal.timeout(15000),
    });
    const token = await response.json();
    if (
      !response.ok ||
      !token.refresh_token ||
      !scope.split(" ").every((s) => token.scope.split(" ").includes(s))
    )
      throw Error();
    const env = await readFile(".env.local", "utf8");
    const line = "SPOTIFY_REFRESH_TOKEN=" + token.refresh_token;
    const match = /^SPOTIFY_REFRESH_TOKEN=.*$/m;
    await writeFile(
      ".env.local",
      match.test(env)
        ? env.replace(match, () => line)
        : env + "\n" + line + "\n",
    );
    res.end("Spotify connected. Restart the site to load the new local token.");
    console.log(
      "Updated .env.local. Sync SPOTIFY_REFRESH_TOKEN to your hosting environment before deploying.",
    );
  } catch {
    res
      .writeHead(400)
      .end("Connection failed. Run npm run spotify:connect again.");
    process.exitCode = 1;
  } finally {
    server.close();
  }
});
server.listen(43821, "127.0.0.1", () => {
  console.log("Register this redirect URI in your Spotify app:", redirect_uri);
  console.log(
    "Open this link to authorize public playback and artist display:",
  );
  console.log(redirect_uri);
});
setTimeout(() => server.close(), 600000).unref();
