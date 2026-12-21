# The .tuber file

One file for a Grug character, 2D or 3D, that every Grug app reads:

| | GrugTuber (`/grugtuber/`) | The Wizard Arcade (`/arcade/wizard-arcade/?tuber`) |
| --- | --- | --- |
| **2D** (`kind: "billboard"`) | opens back into the 2D editor, every layer and picture | a standing picture that turns to face the camera, feet on the ground |
| **3D** (`kind: "r6"`) | a 3D VTuber (idle and talking clips, face, head looks at the audience) | the character itself, limbs swinging as you walk |

In both apps the face follows the mic (talk) and blinks. Character packs are folders of `.tuber` files.

Who writes them: GrugTuber's **Save** (2D, or the 3D one in use), the Avatar Maker's **GrugTuber VTuber (.tuber)**
download (3D, `src/avatar-maker/app.js`), `src/grugtuber/samples.py` (the free 3D samples), and the VTuber & 3D
Character Maker's **.tuber** and **Go live** (3D, kind `rig`: `character/vtuber/tuber.js`; four of the samples come from
it through `src/grugtuber/maker_samples.py`).
Who reads them: GrugTuber (`readTuber` in `app.template.html`, `load3` in `three-mode.js`) and the Wizard Arcade
(the `tuber` script in `src/wizard-arcade/wizard-arcade.html`). Change this page with any of them.

## The container

A binary glTF 2.0 (`.glb`) with the extension name in `extensionsRequired`:

```json
"extensionsUsed": ["KHR_materials_variants", "GRUG_tuber", "..."],
"extensionsRequired": ["GRUG_tuber"]
```

`GRUG_tuber` being required makes ordinary glTF viewers refuse the file, so a `.tuber` only opens in Grug apps.
MIME type `application/vnd.grugdigital.tuber`. Units: 1 = 1 stud. Characters face -Z with their feet at y = 0
(the 3D rig's own origin may differ: readers put the lowest point on the ground).

## The faces

Four materials named `Face_neutral`, `Face_blink`, `Face_talk`, `Face_talk_blink` (`faces` lists the ones present;
`neutral` is required). The face primitive uses `Face_neutral`; `KHR_materials_variants` lists the four as variants
and maps each to its material. Readers pick talk when the mic hears you, blink on a timer (or the webcam), both when
both, and fall back to `talk`, `blink`, then `neutral`. A face picture alone (the Avatar Maker's painted or Gemini
heads) has one face, `open`.

## `extensions.GRUG_tuber`

Both kinds:

| key | |
| --- | --- |
| `version` | 1 or 2 (2D files with `setup` are 2) |
| `kind` | `"billboard"` (2D) or `"r6"` (3D; a file with no `kind` is 3D) |
| `app` | what wrote it: `"GrugTuber"`, `"Grug Avatar Maker"` |
| `name` | the character's name, shown when it is opened |
| `faces` | the face names present |
| `about` | one line for anyone who opens the JSON |

### 2D: `kind: "billboard"`

One quad, `height` studs tall (5) and `width` studs wide, feet at y = 0, facing -Z, double-sided, `KHR_materials_unlit`,
alpha mask. Its four face materials are whole pictures of the character (the four faces composed from the layers).
Games draw it standing, turned about +Y toward the camera (`billboard: "yaw"`, `base: "bottom"`).

`setup` holds the editable character, so GrugTuber can open it again:

```json
"setup": {
  "v": 1,
  "state": { "parts": { "body": {...}, "eyes": {...}, "mouth": {...} }, "set": { ... } },
  "images": {
    "body.main": [{ "bufferView": 12, "mimeType": "image/png" }],
    "eyes.neutral": [{ "bufferView": 13, "mimeType": "image/png" }, { "bufferView": 14, "mimeType": "image/png" }],
    "mouth.closed": [...], "bg": [...]
  }
}
```

- `images` keys are GrugTuber's layer states: `body.main`, `eyes.neutral`, `eyes.blink`, `eyes.angry`,
  `eyes.shocked`, `mouth.closed`, `mouth.open` (Talk 1), `mouth.open2` (Talk 2), `mouth.hold`, and `bg` (the
  background picture). Each is a list: several pictures for one state are picked at random. A key that is missing uses
  GrugTuber's default art.
- Each picture is the original file, stored in the same binary chunk and pointed at by `bufferView` (not glTF images,
  so viewers ignore them).
- `state` is GrugTuber's own settings object (part positions, rotation and scale, bust, blink, gate, background); the
  device ids are left out. Readers merge it over their defaults, so older or newer files still open.

### 3D: `kind: "r6"`

An R6 rig in nodes named `HumanoidRootPart` > `Torso` > `Head`, `Right Arm`, `Left Arm`, `Right Leg`, `Left Leg`. Each
part's node origin is its joint (shoulders, hips, neck). Anything else (hair, hats, accessories) is a mesh under the
part it moves with. The `HumanoidRootPart` material is hidden. Animation clips: `head` names the head node, `idle` and
`talk` name the clips GrugTuber blends between (`Idle_Loop`, `Idle_Talking_Loop`); games may use their own walk.

### 3D: `kind: "rig"`

A skinned character (the VTuber & 3D Character Maker's, `/character/vtuber/`): meshes skinned to a skeleton, 1 unit = 1
stud, facing -Z, the origin in the chest so it frames like an R6 (hips to the top of the hair is 3.8 studs).

| key | |
| --- | --- |
| `head` | the head bone's name (`head`): GrugTuber turns it to look at the audience |
| `torso` | the torso bone's name (`chest`): it leans a little with the head |
| `idle`, `talk` | the two clips (`Idle_Loop`, `Idle_Talking_Loop`) |
| `look` | `"model"`: a bone's own axes point anywhere, so readers turn the look into the model's axes first (GrugTuber: the bone's turn at rest, `B⁻¹ q B`) |

The faces are the same four materials and variants as an R6's, on the head's face. Readers never cull the skinned
meshes. **The Wizard Arcade does not read kind `rig` yet**: its reader draws R6 parts, finds none and says the file
is not a .tuber.

GrugTuber also opens a model handed over on the same site: a page puts `{ buf, name }` in GrugTuber's IndexedDB
(`grugtuber`, store `kv`, key `inbox`) and opens `/grugtuber/app`; at start GrugTuber opens it in 3D, adds it to your
characters and deletes the key.

## Making a pack

- **2D:** set each character up in GrugTuber (body, eyes, mouth, the pictures for every state) and press **Save**.
- **3D:** make each character in the Avatar Maker and download **GrugTuber VTuber (.tuber)**.

Each file is one character; a pack is a zip of them. Name files after the character (letters, digits, spaces, `. _ -`).
