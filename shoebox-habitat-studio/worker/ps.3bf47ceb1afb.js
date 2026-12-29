const SEND=self.postMessage.bind(self);
importScripts("/asset-studio/gens/monsters.js");
importScripts("/shoebox-habitat-studio/worker/cutout.f057bc4ecaca.js");
self.runStudio(SEND,self.onmessage,undefined);
