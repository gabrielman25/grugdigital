Grug Characters: General 1
==========================

47 blocky R6 characters (10 main, 17 fantasy, 20 bonus), each a separate rigged .glb with 27 built-in animations.

Characters
----------
  01-ben         Ben      Breton Stripe
  02-cass        Cass     Firefighter
  03-tilly       Tilly    Tuxedo
  04-sam         Sam      Police Officer
  05-kai         Kai      Scientist
  06-cleo        Cleo     Techwear
  07-zed         Zed      Skater
  08-tess        Tess     Construction
  09-yara        Yara     Gridiron
  10-elio        Elio     Orange Camo

Fantasy characters
------------------
  fantasy-01-sir-rowan            Sir Rowan
  fantasy-02-elara-the-mage       Elara the Mage
  fantasy-03-bram-the-blacksmith  Bram the Blacksmith
  fantasy-04-mira-the-innkeeper   Mira the Innkeeper
  fantasy-05-fenn-the-ranger      Fenn the Ranger
  fantasy-06-king-aldric          King Aldric
  fantasy-07-princess-isolde      Princess Isolde
  fantasy-08-tobin-the-jester     Tobin the Jester
  fantasy-09-brother-osric        Brother Osric
  fantasy-10-nyx-the-thief        Nyx the Thief
  fantasy-11-greta-the-farmer     Greta the Farmer
  fantasy-12-thorgar-the-viking   Thorgar the Viking
  fantasy-13-sister-wren          Sister Wren
  fantasy-14-captain-dain         Captain Dain
  fantasy-15-pip-the-squire       Pip the Squire
  fantasy-16-morwen-the-witch     Morwen the Witch
  fantasy-17-odo-the-merchant     Odo the Merchant

  Same files and the same 27 animations. Glasses, earrings, necklaces, swords and bags are separate meshes under the
  Head and Torso; the R6-setup.lua in these folders also welds them on.

Each character folder
---------------------
  <Name>.glb     the rigged model: HumanoidRootPart > Torso > Head, arms and legs, joint pivots at the R6
                 Motor6D positions, 1 unit = 1 Roblox stud, facing -Z. Hair and face are part of the Head.
  shirt.png      585x559 Roblox classic Shirt template
  pants.png      585x559 Roblox classic Pants template
  head.png       the head / face texture
  R6-setup.lua   Roblox Studio Command Bar script that rigs the imported model (Motor6Ds + Humanoid)
  preview.png    a picture of the character

Animations (glTF animation clips in every .glb)
-----------------------------------------------
  Idle, Talk, Walk, Strut (formal walk), Jog, Sprint, Crouch, Sneak (crouch walk), Jump (full, plus start / air / land), Roll, Swim, Push, Drive, Sit, Sit & talk, Dance, Interact, Pick up, Jab, Cross punch, Sword attack, Cast spell, Hit reaction, Knock-out
  Clip names ending in _Loop loop seamlessly.

Roblox Studio
-------------
  1. Home > Import 3D, pick a .glb. Keep the rig as one model.
  2. Select the imported model, open View > Command Bar, paste R6-setup.lua and press Enter.
     It prints "R6 rig ready: <name>" and the character is a normal R6 rig (works with R6 animations).
  Or dress your own R6/R15 avatars: upload shirt.png and pants.png in the Creator Hub as a Shirt and Pants.

Blender / Godot / Unity / Unreal
--------------------------------
  Import the .glb directly (Blender: File > Import > glTF 2.0; Godot: drop it in the project;
  Unity: a glTF importer such as glTFast; Unreal: the glTF importer). The animations come in as clips
  on the model; each body part is a rigid mesh driven by its node, so no skinning setup is needed.

Bonus characters
----------------
  Bonus characters/: the looks the dice button rolls in the previewer: a random head, hair and face wearing
  a preset outfit. Same files and the same 27 animations as the main characters.

Preview
-------
  All 47 are in the Grug Avatar Maker app: https://grugdigital.com/avatar-maker/
  Pick a character, drag to turn it, and choose any of its 27 animations.

Credits
-------
  Characters made with Grug Avatar Studio (https://grugdigital.com/character/). Outfit textures painted with
  Google Gemini from the studio's templates. Animations retargeted from the Universal Animation Library by
  Quaternius (CC0). The app uses three.js (MIT, see licenses/three-LICENSE.txt).
