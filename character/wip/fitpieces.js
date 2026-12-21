/* Necklaces and bags fitted to the new body (work in progress). makeFitPieces(ctx) returns { attach(torsoFit), tick(dt) }:
   attach() is called each time the studio's torso pieces (necklace, bag, sword…) arrive in torsoFit (a Group riding the
   chest bone); tick() every frame. Until this is written the studio's own pieces are shown as they come. */
export function makeFitPieces(ctx) { return { attach() {}, tick() {} }; }
