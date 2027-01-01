/* The Grug Code step: every setting and every word, in one place. Read by the page (code.js) and by the server (functions/api/grug-code.js).
   Read src/grug-code/README.md before you change it, then run: node src/grug-code/test.mjs */
(function () {
  var S = {
    /* false: the step shows on test links (*.pages.dev) and on this computer only, and grugdigital.com keeps its free download.
       true: it is on for everyone. Only on the owner's yes, once the game is public and GRUG_CODE_KEY is set in Cloudflare. */
    LIVE: false,
    /* The Roblox game's address. Empty until the game is public: the test link then shows the current code in its place. */
    GAME: '',
    /* What the wheel pays. 'points': skin points, which buy skin downloads and nothing else. 'pearls': the site's Pearls. */
    PAYS: 'points',
    COST: 100,   // one skin, in both sizes
    /* The wheel. size: how many twelfths of the wheel a prize has, so a bigger slice really is a bigger chance. The sizes add up to 12, and every
       prize is more than COST (test.mjs checks both). fill: brand kit colours, close in brightness, so the wheel never flickers as it turns. */
    WHEEL: [
      { prize: 110, size: 4, fill: '#9BE338', ink: '#1F1A17' },
      { prize: 300, size: 1, fill: '#6C00FF', ink: '#FFFFFF' },
      { prize: 120, size: 3, fill: '#FFC833', ink: '#1F1A17' },
      { prize: 150, size: 1, fill: '#FF8FC2', ink: '#1F1A17' },
      { prize: 130, size: 2, fill: '#4FD8C4', ink: '#1F1A17' },
      { prize: 200, size: 1, fill: '#FFFFFF', ink: '#1F1A17' }
    ],
    /* Wrong codes allowed from one address in ten minutes (the server counts). A right code never counts. */
    TRIES: 10,

    WORDS: {
      get: 'Get my skin', save: 'Download',
      codeTitle: 'Enter your Grug Code', codeText: 'Get it in our Roblox game. It works for 1 hour.',
      play: 'Play the game', use: 'Use code', field: 'Grug Code, 4 digits',
      wrong: 'That code doesn’t work. Get a fresh one in the game.', same: 'You used that code already. Get a fresh one in the game.', slow: 'Too many tries. Wait ten minutes.', net: 'No connection. Try again.', off: 'Codes aren’t open yet.',
      used: 'You used today’s code. The next one works in {h}.',
      soon: 'The game isn’t out yet. This is the test link, and the code right now is {code}.', again: 'Start the test over',
      wheelTitle: 'Spin the wheel', wheelText: 'A skin costs {c}, and every slice pays for it.', spin: 'Spin', odds: '{n} in 12',
      won: 'You won {n} points', wonPearls: 'You won {n} Pearls', have: 'Your skin costs {c}. You keep {k} for the next one.', payTitle: 'Your skin is ready', pay: 'Get my skin',
      ownTitle: 'Your skin is saved', ownText: '{n} left for next time.', done: 'Done',
      failed: 'That didn’t save. Nothing was spent.', close: 'Close', view: 'Your Minecraft skin in 3D'
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = S; else window.GRUG_CODE = S;
})();
