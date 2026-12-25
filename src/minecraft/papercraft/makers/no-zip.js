// Takes the place of the zip package that the two makers use to write their Minecraft files. A paper tool needs only the pixels, so nothing is packed here.
export const zlibSync = b => b.subarray(0, 0), unzlibSync = () => { throw new Error('not here'); }, unzipSync = unzlibSync, zipSync = unzlibSync;
