// The page's words for settings and their choices. Short, one or two words each
const cap = s => s[0].toUpperCase() + s.slice(1);
const SET = { made: 'Made of', lean: 'Leans', foot: 'Base', mark: 'Sign', low: 'Below', mid: 'Middle', card: 'Inside', tree: 'Beside', moss: 'Moss', holds: 'Weapon', many: 'How many', land: 'Ground', top: 'On top', inside: 'Falling', cane: 'Candy cane', face: 'Face', gem: 'Gem', color: 'Color', colors: 'Colors', key: 'Key' };
const PICK = { shirt: 'Shirt color', pants: 'Pants color', dark: 'Dark wood', rose: 'Rose gold', none: 'None', yes: 'Yes', no: 'No', rays: 'Rays', disc: 'Sun', much: 'Lots', little: 'A little', snow: 'Snow', own: 'In color', metal: 'All metal', top: 'Top hat', wool: 'Wool hat', sun: 'Sunflower', stone: 'Stone', '22.5': 'Left', '-22.5': 'Right' };
export const settingName = k => SET[k] || cap(k), choiceName = v => PICK[v] || cap(String(v));
// on small tiles: at most about a dozen letters
export const HOLD_SHORT = { hand: 'Stands', ahead: 'Looks ahead', cradle: 'Cradled', shoulder: 'On shoulder', palm: 'Sits', high: 'Held high', hug: 'Hugged', piggy: 'Piggyback', peek: 'Peeks up', hang: 'Hangs on', feet: 'Upside down', fly: 'Flies' };
export const POSE_SHORT = { sitUp: 'Sits, arms up', carry: 'Reaching', hang: 'Arms up', peep: 'Looks aside' };
export const STYLE_SHORT = { plain: 'As it is', globe: 'Globe', idol: 'Idol', guardian: 'Winged', trophy: 'Cup', bobble: 'Bobble', chess: 'Chess', pole: 'Totem pole', statue: 'Statue', jack: 'Jack in box', ghost: 'Ghost', boxed: 'Toy in box', cake: 'Cake', bloom: 'Flower', nest: 'Dolls', windup: 'Wind-up', balloons: 'Balloons', throne: 'Throne', cookie: 'Cookie' };
