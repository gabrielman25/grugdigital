// The generators whose models come out as one file. Scenes, rooms, doors, people, cats and models with extra files or
// notices have makers of their own.
const supported = new Set(
  ('arms computers consoles displays fixtures furniture globes handhelds hobby-aquariums hobby-knitting hobby-model-kits hobby-painting hobby-pottery ' +
    'hobby-sewing hobby-stained-glass keys kitchen monsters pixels plants posters shelf shop terrain torches treasure workplaces').split(' ')
);
export const direct = (pack) => supported.has(pack);
