// Draws faces off the main thread
import { run } from './jobs.js'; postMessage('ready'); onmessage = async e => postMessage(...await run(e.data));
