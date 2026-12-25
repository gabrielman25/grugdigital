// Colours. Every rock style can wear every palette: main, dark, light, accent (stains, bands, veins).
import { srgb } from '../core/math.js';
export const ROCK = {
  grey: ['#8f8b84', '#5b5955', '#bdb8ad', '#8a6a4c'], pink: ['#b08c7c', '#6e5750', '#d6bcac', '#5f6066'], gold: ['#c59a62', '#8d6138', '#e3c795', '#a9552e'], rust: ['#b2532f', '#772f1d', '#dc9763', '#f0cda0'],
  blue: ['#5c6771', '#363e47', '#8b98a3', '#77604a'], cream: ['#d8d3c5', '#aba38f', '#f0ede4', '#a08a62'], charcoal: ['#4b4a4b', '#2b2b2e', '#74716d', '#70523a'], black: ['#38322f', '#1c1919', '#625550', '#7e3420'], green: ['#5f7868', '#32473c', '#98ad99', '#a8925e'],
  violet: ['#7a62a6', '#3f2f68', '#b8a2dd', '#dd8fc2'], teal: ['#3f8c92', '#1e525d', '#8bd0c9', '#e4bf72'], candy: ['#d98ba5', '#9d4d6c', '#f5c8d2', '#f6e0a6'], ice: ['#8db7d4', '#4a789f', '#d8edf7', '#74d2e2'], lime: ['#8f9f45', '#4d5c25', '#c9d27c', '#6b4f8f'],
};
ROCK.soil = ['#7a5c40', '#4c3727', '#a5835c', '#8a4f33'];
export const GROUND = { meadow: '#6b7f3a', lawn: '#4f7a35', dry: '#a3935a', earth: '#7d5f43', clay: '#9a5a3c', sand: '#cbb083', snow: '#e6ebf0', ash: '#55524f', teal: '#3f8275', violet: '#75609a', candy: '#cf8fa6', autumn: '#a8662f' };
export const lin = h => srgb(h);
