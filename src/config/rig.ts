// src/config/rig.ts
// Physical rig geometry — 3-zone serpentine PVC pipeline across 4 sensor stations (S1–S4).
// Zone 1: S1 -> S2 (Top-Left Tee) | Zone 2: S2 -> S3 (Bottom-Mid Tee) | Zone 3: S3 -> S4 (Top-Right Tee).
// Live only: 4 junctions × 2 sensors = 8 sensors (flow + pressure, no vibration yet).
// Matches public/pipeline.glb orientation (rotated +90 deg Y to span left -> right).

export const STATION_IDS = ["S1", "S2", "S3", "S4"] as const;
export type StationId = (typeof STATION_IDS)[number];

export const ZONE_IDS = [1, 2, 3] as const;
export type ZoneId = (typeof ZONE_IDS)[number];

export interface ZoneMeta {
  id: ZoneId;
  stationA: StationId;
  stationB: StationId;
}

// 3 Monitored Zones bounded by adjacent sensor stations (S1–S4)
export const ZONES: ZoneMeta[] = [
  { id: 1, stationA: "S1", stationB: "S2" },
  { id: 2, stationA: "S2", stationB: "S3" },
  { id: 3, stationA: "S3", stationB: "S4" },
];

export interface Sensor3DNode {
  stationId: StationId;
  zoneId: ZoneId;
  /** Emitter pad anchor right on top of the blue PVC pipe centerline (midpoint between Flow & Pressure) */
  labelPos: [number, number, number];
  /** Pipe centerline X coordinate for this serpentine leg */
  pipeX: number;
  /** Top-surface pin position centered on the white turbine flow sensor cap */
  flowPos: [number, number, number];
  /** Top-surface pin position centered on the black pressure transducer body */
  pressurePos: [number, number, number];
}

// Exact Three.js world positions derived from public/pipeline.glb vertices:
// Model centered at origin, bottom at y=0, rotated +90 deg around Y, scaled to 11 units wide (scale=7.891).
// Blue PVC pipe crown y = 0.268; white flow cap top y = 0.387; black pressure top y = 0.259.
export const SENSOR_3D_NODES: Record<StationId, Sensor3DNode> = {
  S1: {
    stationId: "S1",
    zoneId: 1,
    pipeX: -3.393,
    labelPos: [-3.393, 0.27, 0.561],
    flowPos: [-3.417, 0.42, 1.46],
    pressurePos: [-2.671, 0.268, -0.339],
  },
  S2: {
    stationId: "S2",
    zoneId: 2,
    pipeX: -1.46,
    labelPos: [-1.46, 0.27, -0.15],
    flowPos: [-1.484, 0.42, -1.065],
    pressurePos: [-0.738, 0.268, 0.766],
  },
  S3: {
    stationId: "S3",
    zoneId: 3,
    pipeX: 0.473,
    labelPos: [0.473, 0.27, 0.561],
    flowPos: [0.45, 0.42, 1.46],
    pressurePos: [1.196, 0.268, -0.339],
  },
  S4: {
    stationId: "S4",
    zoneId: 3,
    pipeX: 2.407,
    labelPos: [2.407, 0.27, -0.15],
    flowPos: [2.383, 0.42, -1.065],
    pressurePos: [3.129, 0.268, 0.766],
  },
};

export const SENSOR_3D_POSITIONS: Record<StationId, [number, number, number]> = {
  S1: SENSOR_3D_NODES.S1.labelPos,
  S2: SENSOR_3D_NODES.S2.labelPos,
  S3: SENSOR_3D_NODES.S3.labelPos,
  S4: SENSOR_3D_NODES.S4.labelPos,
};

export interface ZoneLeak3DNode {
  zoneId: ZoneId;
  /** Emitter crown position flush on top of the zone's T-junction leak fitting */
  emitterPos: [number, number, number];
  /** Exact orifice mouth center where pressurized water sprays outward on leak */
  orificePos: [number, number, number];
  /** Outward nozzle unit vector along the T-branch axis */
  outwardDir: [number, number, number];
  /** Flush floor ring center on the rubber mat directly underneath the Tee/orifice */
  floorRingPos: [number, number, number];
  /** True when public/pipeline.glb has a dedicated physical PVC Tee valve here */
  hasPhysicalTee: boolean;
}

/**
 * Exact 3D leak valve (PVC Tee junction) coordinates measured from public/pipeline.glb:
 * - Zone 1 (S1 -> S2): Top-left U-turn Tee protruding toward -Z (x = -2.426)
 * - Zone 2 (S2 -> S3): Bottom-middle U-turn Tee protruding toward +Z (x = -0.493)
 * - Zone 3 (S3 -> S4): Top-right U-turn Tee protruding toward -Z (x = +1.440)
 */
export const ZONE_LEAK_NODES: Record<ZoneId, ZoneLeak3DNode> = {
  1: {
    zoneId: 1,
    emitterPos: [-2.426, 0.316, -2.74],
    orificePos: [-2.426, 0.166, -3.077],
    outwardDir: [0, 0, -1],
    floorRingPos: [-2.426, 0.008, -2.84],
    hasPhysicalTee: true,
  },
  2: {
    zoneId: 2,
    emitterPos: [-0.493, 0.316, 2.85],
    orificePos: [-0.493, 0.166, 3.188],
    outwardDir: [0, 0, 1],
    floorRingPos: [-0.493, 0.008, 2.94],
    hasPhysicalTee: true,
  },
  3: {
    zoneId: 3,
    emitterPos: [1.44, 0.316, -2.74],
    orificePos: [1.44, 0.166, -3.077],
    outwardDir: [0, 0, -1],
    floorRingPos: [1.44, 0.008, -2.84],
    hasPhysicalTee: true,
  },
};
