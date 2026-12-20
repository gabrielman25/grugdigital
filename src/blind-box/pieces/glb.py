import json, struct, numpy as np
def read_glb(path):
    b = open(path, 'rb').read()
    jl = struct.unpack_from('<I', b, 12)[0]; j = json.loads(b[20:20 + jl]); o = 20 + jl
    bl = struct.unpack_from('<I', b, o)[0]; bin_ = b[o + 8:o + 8 + bl]
    def acc(i):
        a = j['accessors'][i]; v = j['bufferViews'][a['bufferView']]; n = a['count']
        ct = {5126: np.float32, 5125: np.uint32, 5123: np.uint16}[a['componentType']]; k = {'VEC3': 3, 'VEC2': 2, 'SCALAR': 1}[a['type']]
        return np.frombuffer(bin_, ct, n * k, v.get('byteOffset', 0)).reshape(n, k) if k > 1 else np.frombuffer(bin_, ct, n, v.get('byteOffset', 0))
    pr = j['meshes'][0]['primitives'][0]
    P = acc(pr['attributes']['POSITION']); N = acc(pr['attributes']['NORMAL']); T = acc(pr['attributes']['TEXCOORD_0']); I = acc(pr['indices'])
    iv = j['bufferViews'][j['images'][0]['bufferView']]; png = bin_[iv.get('byteOffset', 0):iv.get('byteOffset', 0) + iv['byteLength']]
    mat = j['materials'][0]
    return P.copy(), N.copy(), T.copy(), I.copy(), png, mat.get('alphaMode', 'OPAQUE')
