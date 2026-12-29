const SEND=self.postMessage.bind(self);
importScripts("/src/minecraft/pet-maker/art/wolf-pets.js");
importScripts("/shoebox-habitat-studio/worker/cutout.f057bc4ecaca.js");
self.runStudio(SEND,self.onmessage,{W:self.WolfPets});
