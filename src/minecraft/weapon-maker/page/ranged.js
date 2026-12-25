// What theirs/viewer.js and theirs/rules.js (the weapon chat's own, unchanged) look for in window.Ranged. Import this before them.
import { states } from '../gen/index.js'; import { SPEC } from '../gen/spec.js'; import { X, block, place } from '../gen/view.js'; import { body, pose, solid, useOf } from '../gen/person.js'; import { first } from '../gen/hold.js'; import { SIZE, mesh } from '../gen/mesh.js'; import { LAND, viewOf } from '../theirs/gen.js';
window.Ranged = { SPEC, X, place, block, body, pose, solid, first, useOf, states, mesh, SIZE, LAND, viewOf };
