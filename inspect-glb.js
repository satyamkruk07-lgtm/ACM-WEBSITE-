import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import fs from 'fs';

// A mock environment for Node.js to use Three.js GLTFLoader without DOM
const toArrayBuffer = (buf) => {
    const ab = new ArrayBuffer(buf.length);
    const view = new Uint8Array(ab);
    for (let i = 0; i < buf.length; ++i) {
        view[i] = buf[i];
    }
    return ab;
};

const data = fs.readFileSync('c:/Users/satya/Downloads/ACM Website/public/feltronic.glb');
const arrayBuffer = toArrayBuffer(data);

// Actually, GLTFLoader requires a DOM to parse images in Node.js, it might fail.
// A better way is to just create a minimal React component and console.log it in the browser,
// OR use a tool like gltf-pipeline or draco3d, OR run a quick script if possible.
