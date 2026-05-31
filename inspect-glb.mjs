import { NodeIO } from '@gltf-transform/core';

async function main() {
  const io = new NodeIO();
  const document = await io.read('c:/Users/satya/Downloads/ACM Website/public/feltronic.glb');
  const root = document.getRoot();

  console.log("=== ANIMATIONS ===");
  root.listAnimations().forEach(anim => {
    console.log("- " + anim.getName());
  });

  console.log("\n=== MESHES ===");
  root.listMeshes().forEach(mesh => {
    console.log("- " + mesh.getName());
  });

  console.log("\n=== MATERIALS ===");
  root.listMaterials().forEach(mat => {
    console.log("- " + mat.getName());
  });
}

main().catch(console.error);
