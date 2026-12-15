import { useMemo } from "react";
import * as THREE from "three";
import genrefData from "@/genref-1.json";

function createShapeFromData(shapeData: { outer: number[][]; holes?: number[][][] }) {
  const shape = new THREE.Shape();
  if (!shapeData.outer || shapeData.outer.length === 0) return shape;

  shape.moveTo(shapeData.outer[0][0], shapeData.outer[0][1]);
  for (let i = 1; i < shapeData.outer.length; i++) {
    shape.lineTo(shapeData.outer[i][0], shapeData.outer[i][1]);
  }
  shape.closePath();

  if (shapeData.holes) {
    for (const holeData of shapeData.holes) {
      if (!holeData || holeData.length === 0) continue;
      const path = new THREE.Path();
      path.moveTo(holeData[0][0], holeData[0][1]);
      for (let j = 1; j < holeData.length; j++) {
        path.lineTo(holeData[j][0], holeData[j][1]);
      }
      path.closePath();
      shape.holes.push(path);
    }
  }
  return shape;
}

export default function MadParrotLogo() {
  const { letterGeometries, birdGeometry, letterMaterial, birdMaterial } = useMemo(() => {
    const extrudeOptions: THREE.ExtrudeGeometryOptions = {
      depth: 0.16,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.015,
      bevelSegments: 4,
    };

    const lGeos: THREE.ExtrudeGeometry[] = [];
    let bGeo: THREE.ExtrudeGeometry | null = null;

    genrefData.shapes.forEach((s, idx) => {
      const shape = createShapeFromData(s);
      const geo = new THREE.ExtrudeGeometry(shape, extrudeOptions);
      if (idx === 1) {
        bGeo = geo;
      } else {
        lGeos.push(geo);
      }
    });

    const lMat = new THREE.MeshPhysicalMaterial({
      name: "paint",
      color: new THREE.Color("#f8fafc"),
      roughness: 0.22,
      metalness: 0.15,
      clearcoat: 0.4,
      clearcoatRoughness: 0.1,
    });

    const accentHex = (typeof window !== "undefined"
      ? getComputedStyle(document.documentElement).getPropertyValue("--primary-cta").trim()
      : "") || "#ec4899";

    const bMat = new THREE.MeshPhysicalMaterial({
      name: "accent",
      color: new THREE.Color(accentHex),
      roughness: 0.18,
      metalness: 0.1,
      clearcoat: 0.7,
      clearcoatRoughness: 0.08,
    });

    return {
      letterGeometries: lGeos,
      birdGeometry: bGeo,
      letterMaterial: lMat,
      birdMaterial: bMat,
    };
  }, []);

  return (
    <group position={[0, 0, -0.08]}>
      {letterGeometries.map((geo, index) => (
        <mesh key={`letter-${index}`} geometry={geo} material={letterMaterial} />
      ))}
      {birdGeometry && (
        <mesh geometry={birdGeometry} material={birdMaterial} />
      )}
    </group>
  );
}
