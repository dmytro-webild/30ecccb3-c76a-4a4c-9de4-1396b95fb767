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
  const { letterGeometries, birdGeometry, letterMaterial, birdMaterial, centerOffset } = useMemo(() => {
    const letterExtrudeOptions: THREE.ExtrudeGeometryOptions = {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.015,
      bevelSegments: 5,
    };

    const birdExtrudeOptions: THREE.ExtrudeGeometryOptions = {
      depth: 0.22,
      bevelEnabled: true,
      bevelThickness: 0.035,
      bevelSize: 0.02,
      bevelSegments: 6,
    };

    const lGeos: THREE.ExtrudeGeometry[] = [];
    let bGeo: THREE.ExtrudeGeometry | null = null;

    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    genrefData.shapes.forEach((s) => {
      s.outer.forEach(([x, y]) => {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      });
    });

    const midX = (minX + maxX) / 2;
    const midY = (minY + maxY) / 2;

    genrefData.shapes.forEach((s, idx) => {
      const shape = createShapeFromData(s);
      if (idx === 1) {
        bGeo = new THREE.ExtrudeGeometry(shape, birdExtrudeOptions);
      } else {
        lGeos.push(new THREE.ExtrudeGeometry(shape, letterExtrudeOptions));
      }
    });

    const lMat = new THREE.MeshPhysicalMaterial({
      name: "paint",
      color: new THREE.Color("#f8fafc"),
      roughness: 0.2,
      metalness: 0.15,
      clearcoat: 0.5,
      clearcoatRoughness: 0.1,
    });

    const bMat = new THREE.MeshPhysicalMaterial({
      name: "accent",
      color: new THREE.Color("#DB95D2"),
      roughness: 0.15,
      metalness: 0.2,
      clearcoat: 0.8,
      clearcoatRoughness: 0.05,
    });

    return {
      letterGeometries: lGeos,
      birdGeometry: bGeo,
      letterMaterial: lMat,
      birdMaterial: bMat,
      centerOffset: [-midX, -midY, -0.08] as [number, number, number],
    };
  }, []);

  return (
    <group position={centerOffset}>
      <group name="part-bird">
        {birdGeometry && (
          <mesh geometry={birdGeometry} material={birdMaterial} position={[0, 0, 0.02]} />
        )}
      </group>
      <group name="part-wordmark">
        {letterGeometries.map((geo, index) => (
          <mesh key={`letter-${index}`} geometry={geo} material={letterMaterial} />
        ))}
      </group>
    </group>
  );
}
