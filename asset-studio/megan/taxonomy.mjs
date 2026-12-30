// All consumers, including the private reference viewer, walk the same tree.
// Habitat and other properties annotate a category; they are never ancestors.
import R from './registry.mjs';
const unique = a=>[...new Set(a)];
export function pathFor(key) {
  const path=[];
  while (key && R.categories[key] && !path.includes(key)) {
    path.push(key);
    key = R.categories[key].parent;
  }
  return path;
}
export function propertiesFor(path, entry) {
  return unique([...(entry?.facets||[]), ...path.flatMap(id=>R.categories[id].facets||[])]);
}
export function modelCategories(asset) {
  if (!asset || !Object.hasOwn(R.models,asset)) return [];
  const group=R.groups[R.models[asset][1]];
  const found = Object.keys(R.categories).filter(id=>{
    const c=R.categories[id];
    return c.assets?.includes(asset)||c.groups?.includes(group);
  });
  return found.filter(id=>!found.some(k=>k!==id && pathFor(k).includes(id)));
}
