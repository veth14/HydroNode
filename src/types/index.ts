// src/types/index.ts
// Shared TypeScript types used across the app.
// Live-only 3-zone (S1→S2, S2→S3, S3→S4), 4-station (8-sensor) setup: Flow + Pressure per junction.

export type StationId = "S1" | "S2" | "S3" | "S4";
export type ZoneId = 1 | 2 | 3;
export type StationStatus = "online" | "offline" | "alert" | "elevated";
export type ZoneStatus = "healthy" | "alert" | "warning";
export type SamplingMode = "normal" | "elevated";
export type PumpStatus = "off" | "starting" | "running";
export type Severity = "low" | "medium" | "high";
export type AlertStatus = "active" | "acknowledged" | "resolved";

export interface SeverityThresholds {
  low: number;
  medium: number;
}

export interface StationReading {
  stationId: StationId;
  t: string; // ISO timestamp
  flow: number;
  pressure: number;
  vibration: number;
}

export interface AlertFeatures {
  pressureDropRate: number;
  flowDifference: number;
  vibrationRms: number;
  dominantFreq?: number;
  bandEnergy?: number;
}

export interface IngestAlert {
  stationId: StationId;
  t: string;
  confidence: number;
  features: AlertFeatures;
}

export interface IngestPayload {
  deviceId: string;
  sentAt: string;
  readings: StationReading[];
  alerts: IngestAlert[];
  samplingModes: Partial<Record<StationId, SamplingMode>>;
  pumpStatus?: PumpStatus;
}

// Live station state (from Zustand store)
export interface LiveStation {
  id: StationId;
  name: string;
  status: StationStatus;
  samplingMode: SamplingMode;
  lastSeen: string | null;
  latestFlow: number | null;
  latestPressure: number | null;
  latestVibration: number | null;
}

// Live zone state
export interface LiveZone {
  id: ZoneId;
  name: string;
  status: ZoneStatus;
  stationA: StationId;
  stationB: StationId;
}

// Full raw sensor_data snapshot attached by /api/alerts when reading from friend's DB
export interface FriendAlertSourceDetail {
  rowId: number;
  firmwareStatus: string;
  eventKind: "normal" | "leak" | "sensor_failure" | "other";
  localizationRaw: string;
  pumpStatus: "ON" | "OFF";
  flows: [number, number, number, number];
  pressuresBar: [number, number, number, number];
  pressuresAdc: [number, number, number, number];
  confidenceRaw: number;
  isNoFlow: boolean;
}

// Active alert for display
export interface LiveAlert {
  id: number;
  stationId: StationId;
  zoneId: ZoneId | null;
  ts: string;
  features: AlertFeatures | null;
  confidence: number;
  severity: Severity;
  si: number | null;
  leakRate: number | null;
  recommendedAction: string | null;
  status: AlertStatus;
  repeatCount: number;
  /** Present when sourced directly from friend's Neon sensor_data table */
  source?: FriendAlertSourceDetail;
}

export interface KpiData {
  activeAlerts: number;
  zonesHealthy: number;
  zonesTotal: number;
  stationsOnline: number;
  stationsTotal: number;
  estimatedWaterLoss: number; // L/min
  lastUpdated: string | null;
  pumpStatus: PumpStatus;
  pumpStatusRaw?: "ON" | "OFF";
  pumpUpdatedAt: string | null;
  lastPumpChangedAt?: string | null;
  isStale?: boolean;
  systemStatus?: string | null;
}

export interface DbUsage {
  dbSizeBytes: number;
  rawRows: number;
  minuteRows: number;
  alertRows: number;
}
