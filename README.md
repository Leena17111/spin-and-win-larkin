# Pusing & Menang! · Spin & Win!

Team Eagles · UTM IT in Business · Karnival BJB Larkin Kita 2027

## Run the booth

Open the published link or double-click the standalone HTML in Chrome or Edge. For the booth, keep a local copy. Choose BM or EN at any time. The speaker toggles sound, the corners toggle fullscreen and the circular arrow restarts after confirmation.

Divide visitors into A and B. The glowing scoreboard shows whose turn it is. Press Spin, follow the challenge, then advance. Each team has three regular turns. Stars count used turns.

- **Spot It!** Start the clock and tap all three exposed private details within 20 seconds. Missed risks appear in red.
- **Red Flags! / Kesan Scam!** Tap two suspicious messages and press Check within 20 seconds. The two warning signs turn coral after scoring.
- **App Lock! / Kunci App!** Turn off unnecessary permissions for the displayed task and save within 20 seconds. The result shows the recommended settings. No real permissions are requested.
- **Lucky Spin!** Tap the gift. A bonus spin stays with the same team and cannot grant another bonus spin.

Each successful challenge awards one point. Lucky gifts can award two, one or one each. Highest score wins and ties share the trophy. Play Again resets both teams. No accounts or stored player data.

## Development

Node 24, npm ci, npm run dev. Run npm run build for dist/index.html with inline fonts, art and game logic. All effects use local Web Audio oscillators. The standalone HTML works by itself. On HTTPS, serve dist/sw.js alongside the HTML for offline revisits. The Pages workflow deploys pushes to main when Settings → Pages uses GitHub Actions.

Wheel selection uses uniform random indices and derives the final rotation from the target wedge. The challenge decks shuffle without replacement each game. All personal details in the cartoon illustrations are fictional.
