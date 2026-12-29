export type UserRole = "admin" | "user";

export interface User {
  id: number;
  email: string;
  username: string;
  name: string;
  passwordHash: string;
  role: UserRole;
  createdAt: string;
  updatedAt: string;
  lastLoginAt: string | null;
}

export type NewUser = Omit<User, "id" | "createdAt" | "updatedAt" | "lastLoginAt"> & {
  password?: string;
};

export interface Authenticator {
  id: string;
  userId: number;
  publicKey: Buffer;
  counter: number;
  deviceType: string;
  backedUp: boolean;
  transports: string | null;
  createdAt: string;
}

/** What a bike's instrument counts in. Stored distances are always km. */
export type DistanceUnit = "km" | "mi";

/**
 * The odometer was replaced (or a five-digit counter rolled over). Readings are
 * raw instrument values; every stored `odo` is the TOTAL distance, i.e. the
 * instrument reading plus the offsets of all changes dated on or before it.
 */
export interface OdometerChange {
  id: number;
  motorcycleId: number;
  /** YYYY-MM-DD */
  date: string;
  /** What the old instrument showed when it came off. */
  readingBefore: number;
  /** What the new instrument showed when it went on. */
  readingAfter: number;
  kind: OdometerChangeKind;
  /** readingBefore - readingAfter */
  offset: number;
}

export type OdometerChangeKind = "replacement" | "rollover";

export type NewOdometerChange = Pick<OdometerChange, "date" | "readingBefore" | "readingAfter" | "kind">;

export interface Motorcycle {
  id: number;
  make: string;
  model: string;
  fabricationDate: string | null;
  userId: number;
  vin: string | null;
  engineNumber: string | null;
  vehicleNr: string | null;
  numberPlate: string | null;
  image: string | null;
  isVeteran: boolean;
  /** Lifecycle status. The backend still emits a derived `isArchived` for legacy clients. */
  status: MotorcycleStatus;
  /** Sidecar rig — gates the sidecar-related UI (e.g. sidecar tire pressure). */
  hasSidecar: boolean;
  /**
   * Further, unidentified previous owners exist beyond the recorded ones — the
   * ownership history is incomplete. When true the clients stop asserting a
   * definitive "N. Hand" position.
   */
  hasUnknownOwners: boolean;
  firstRegistration: string | null;
  initialOdo: number;
  manualOdo: number | null;
  /** Unit the instrument counts in (migration 070). Absent on older backends = km. */
  odometerUnit?: DistanceUnit;
  /** Instrument replacements / rollovers, oldest first. Absent on older backends. */
  odometerChanges?: OdometerChange[];
  /** Sum of all change offsets: stored total = instrument reading + this. */
  odometerOffset?: number;
  purchaseDate: string | null;
  purchasePrice: number | null;
  normalizedPurchasePrice: number | null;
  currencyCode: string | null;
  fuelTankSize: number | null;
  /** Model-series link for derived part compatibility (migration 012). */
  seriesId: number | null;
  /**
   * Per-wheel brake type; null = unconfigured (maintenance UI then shows every
   * brake option). Sidecar only meaningful when hasSidecar. See migration 038.
   */
  frontBrakeType: BrakeType | null;
  rearBrakeType: BrakeType | null;
  sidecarBrakeType: BrakeType | null;
  /**
   * Drivetrain; null = unconfigured (maintenance UI shows every option). Filters
   * chain- vs shaft-drive options. See migration 039.
   */
  driveType: DriveType | null;
  /** Sale details, populated when status === "sold" (see migration 040). */
  soldDate: string | null;
  salePrice: number | null;
  normalizedSalePrice: number | null;
  saleCurrencyCode: string | null;
  buyerName: string | null;
  /** Odometer at the sale (migration 059); null when unknown. */
  saleOdo: number | null;
  latestOdo?: number | null;
  openIssues?: number;
  maintenanceCount?: number;
}

/** Lifecycle: active fleet, or sold (no longer owned — hidden by default). */
export type MotorcycleStatus = "active" | "sold";

/** Disc (Scheibenbremse) vs drum (Trommelbremse) brake at a wheel. */
export type BrakeType = "disc" | "drum";

/** Chain (Kettenantrieb) vs shaft (Kardanantrieb) final drive. */
export type DriveType = "chain" | "shaft";

export type NewMotorcycle = Omit<Motorcycle, "id" | "latestOdo" | "openIssues" | "maintenanceCount">;
export type EditorMotorcycle = Partial<NewMotorcycle>;

export type MaintenanceType =
  | "tire"
  | "battery"
  | "brakepad"
  | "chain"
  | "brakerotor"
  | "fluid"
  | "general"
  | "repair"
  | "service"
  | "inspection"
  | "location"
  | "fuel";

export type FluidType =
  | "engineoil"
  | "gearboxoil"
  | "finaldriveoil"
  | "finaldrivegearboxoil"
  | "forkoil"
  | "brakefluid"
  | "coolant";

export type TirePosition = "front" | "rear" | "sidecar";
export type BatteryType = "lead-acid" | "gel" | "agm" | "lithium-ion" | "other";
export type OilType = "synthetic" | "semi-synthetic" | "mineral";

export interface MaintenanceRecord {
  id: number;
  date: string;
  odo: number;
  motorcycleId: number;
  cost: number | null;
  normalizedCost: number | null;
  /** Normalized (CHF) value of the parts booked against this entry, derived by
   *  the server from its consumptions (backend migration 046). Read-only —
   *  never submitted. null = no parts booked; 0 = booked but unpriced. */
  partsCost: number | null;
  currency: string | null;
  description: string | null;
  /** Formatted twin of `description` (bold, italic, brand colors); only honoured
   *  while it strips to `description`. See `~/utils/formatted-text`. */
  descriptionMarkup: string | null;
  type: MaintenanceType;
  brand: string | null;
  model: string | null;
  tirePosition: TirePosition | null;
  tireSize: string | null;
  dotCode: string | null;
  batteryType: BatteryType | null;
  fluidType: FluidType | null;
  viscosity: string | null;
  oilType: OilType | null;
  locationId: number | null;
  fuelType: string | null;
  fuelAmount: number | null;
  pricePerUnit: number | null;
  fuelConsumption: number | null;
  tripDistance: number | null;
  fuelAdditiveAdded: boolean;
  leadSubstituteAdded: boolean;
  /** Fuel only: the tank was filled up. Consumption runs full tank to full tank. */
  fullTank: boolean;
  parentId: number | null;
}

export type NewMaintenanceRecord = Omit<MaintenanceRecord, "id"> & {
  bundledItems?: string[];
  /** Offset already contained in `odo`. 0 = `odo` is the raw instrument
   *  reading and the server adds the offset for the record's date. */
  odoOffset?: number;
};
export type EditMaintenanceRecord = Partial<NewMaintenanceRecord>;

export interface Issue {
  id: number;
  motorcycleId: number;
  odo: number;
  title: string;
  description: string | null;
  /** Formatted twin of `description` (bold, italic, brand colors); only honoured
   *  while it strips to `description`. See `~/utils/formatted-text`. */
  descriptionMarkup: string | null;
  priority: "low" | "medium" | "high";
  status: "new" | "in_progress" | "done";
  date: string | null;
  /** Spare parts linked to this defect (migration 063). Read-only, emitted by
   *  the issue lists; absent on older backends. */
  linkedParts?: IssueLinkedPart[];
}

/** A spare part linked to a defect, with its live on-hand count. */
export interface IssueLinkedPart {
  id: number;
  name: string;
  partNumber: string;
  onHand: number;
}

export type NewIssue = Omit<Issue, "id" | "linkedParts"> & {
  /** See `NewMaintenanceRecord.odoOffset`. */
  odoOffset?: number;
};
export type EditorIssue = Partial<NewIssue>;

export type LocationType =
  | "storage"
  | "maintenanceShop"
  | "fuelStation"
  | "inspection"
  | "other";

export interface Location {
  id: number;
  name: string;
  type: LocationType;
  latitude: number | null;
  longitude: number | null;
  /** ISO 3166-1 alpha-2 (uppercase); filled by reverse geocoding, `null` when unknown. */
  countryCode: string | null;
  userId: number;
  createdAt: string;
  updatedAt: string | null;
}

export type NewLocation = Omit<
  Location,
  "id" | "createdAt" | "updatedAt" | "latitude" | "longitude" | "countryCode"
> & {
  latitude?: number | null;
  longitude?: number | null;
  countryCode?: string | null;
};

export interface CurrencySetting {
  id: number;
  code: string;
  symbol: string;
  label: string | null;
  conversionFactor: number;
  createdAt: string;
  /** When the rate was last fetched or edited; absent from older APIs, null when unknown. */
  rateUpdatedAt?: string | null;
}

export type NewCurrencySetting = Omit<CurrencySetting, "id" | "createdAt" | "label" | "rateUpdatedAt"> & {
  label?: string | null;
};

/**
 * Admin-configured minimum build numbers for the iOS app. Builds at or below
 * `softUpgradeBuild` see an update reminder; builds below `hardUpgradeBuild`
 * are out of support and stop talking to the backend. 0 disables a check.
 */
export interface AppUpgradeSettings {
  id: number;
  softUpgradeBuild: number;
  hardUpgradeBuild: number;
  updatedAt: string;
}

export interface CurrentLocation {
  id: number;
  motorcycleId: number;
  locationId: number;
  odometer: number | null;
  date: string;
}

export type NewCurrentLocationRecord = Omit<CurrentLocation, "id">;

export type PressureUnit = "bar" | "psi";

/**
 * Recommended tire pressures for a motorcycle. One row per motorcycle
 * (1:1) — we deliberately do not model loadouts (Solo / Beifahrer /
 * Beladen) as separate rows; if the user wants to record those they
 * keep them in the description fields of maintenance records.
 *
 * Canonical storage is in bar; psi entries get converted on save.
 * `preferredUnit` is remembered so the form re-opens in the unit the
 * user originally typed, with the converted value rendered as a small
 * secondary line.
 */
export interface TirePressure {
  id: number;
  motorcycleId: number;
  /**
   * One optional front/rear pair per riding configuration; at least one
   * pair is present on a stored record.
   */
  frontBar: number | null;
  rearBar: number | null;
  /** Riding with a passenger; null when not recorded. */
  frontPassengerBar: number | null;
  rearPassengerBar: number | null;
  /** Offroad riding; null when not recorded. */
  frontOffroadBar: number | null;
  rearOffroadBar: number | null;
  /**
   * Sidecar wheel — a third tire position with one optional value per
   * configuration; `sidecarBar` is the solo value. All null on motorcycles
   * without a sidecar.
   */
  sidecarBar: number | null;
  sidecarPassengerBar: number | null;
  sidecarOffroadBar: number | null;
  preferredUnit: PressureUnit;
  createdAt: string;
  updatedAt: string;
}

export type NewTirePressure = Omit<TirePressure, "id" | "createdAt" | "updatedAt">;

export interface TorqueSpecification {
  id: number;
  motorcycleId: number;
  category: string;
  name: string;
  torque: number;
  torqueEnd: number | null;
  variation: number | null;
  toolSize: string | null;
  description: string | null;
  /**
   * Formatted twin of `description` (see `~/utils/formatted-text`). Plain
   * `description` is what older iOS builds read; the markup is only honoured
   * while it strips to it.
   */
  descriptionMarkup: string | null;
  unverified: boolean;
  createdAt: string;
}

/** A torque value shared into the model catalog (`GET /model-series/:id/torque-specs`).
 *  Visible to every user of the server; contributors are named by username only. */
export interface CatalogTorqueSpec {
  id: number;
  seriesId: number;
  seriesName: string;
  seriesManufacturer: string;
  userId: number;
  contributorUsername: string;
  category: string;
  name: string;
  torque: number;
  torqueEnd: number | null;
  variation: number | null;
  toolSize: string | null;
  description: string | null;
  descriptionMarkup: string | null;
  unverified: boolean;
  createdAt: string;
}

/** One user's shared list on one catalog node. */
export interface CatalogTorqueContribution {
  seriesId: number;
  seriesName: string;
  seriesManufacturer: string;
  userId: number;
  contributorUsername: string;
  count: number;
  sharedAt: string;
  isOwn: boolean;
}

export interface CatalogTorqueSpecs {
  torqueSpecs: CatalogTorqueSpec[];
  contributions: CatalogTorqueContribution[];
}

export type NewTorqueSpecification = Omit<TorqueSpecification, "id" | "createdAt" | "torqueEnd" | "variation" | "toolSize" | "description" | "descriptionMarkup" | "unverified"> & {
  torqueEnd?: number | null;
  variation?: number | null;
  toolSize?: string | null;
  description?: string | null;
  /** Absent = keep, null/"" = clear, value = replace (update only). */
  descriptionMarkup?: string | null;
  unverified?: boolean;
};

/** Free-form Title/Value pair attached to a motorcycle (e.g. spark plug model). */
export interface MotorcycleDetail {
  id: number;
  motorcycleId: number;
  title: string;
  value: string;
  createdAt: string;
}

export type NewMotorcycleDetail = Omit<MotorcycleDetail, "id" | "createdAt">;

export interface UserSettings {
  id: number;
  userId: number;
  tireInterval: number;
  batteryLithiumInterval: number;
  batteryDefaultInterval: number;
  engineOilInterval: number;
  gearboxOilInterval: number;
  finalDriveOilInterval: number;
  finalDriveGearboxOilInterval: number;
  forkOilInterval: number;
  brakeFluidInterval: number;
  coolantInterval: number;
  chainInterval: number;
  tireKmInterval: number | null;
  engineOilKmInterval: number | null;
  gearboxOilKmInterval: number | null;
  finalDriveOilKmInterval: number | null;
  finalDriveGearboxOilKmInterval: number | null;
  forkOilKmInterval: number | null;
  brakeFluidKmInterval: number | null;
  coolantKmInterval: number | null;
  chainKmInterval: number | null;
  minKmPerYear: number;
  updatedAt: string;
}

export type NewUserSettings = Omit<UserSettings, "id" | "updatedAt">;

export interface Session {
  id: number;
  token: string;
  userId: number;
  expiresAt: string;
  createdAt: string;
}

export type NewSession = Omit<Session, "id" | "createdAt">;

export interface Document {
  id: number;
  title: string;
  filePath: string;
  previewPath: string | null;
  uploadedBy: string | null;
  ownerId: number | null;
  isPrivate: boolean;
  createdAt: string;
  updatedAt: string;
  /** Document type key (see `~/utils/document-types`); absent on older APIs. */
  docType?: string | null;
}

export type NewDocument = Omit<Document, "id" | "createdAt" | "updatedAt">;

export interface DocumentMotorcycle {
  documentId: number;
  motorcycleId: number;
}

export type NewDocumentMotorcycle = DocumentMotorcycle;

export interface PreviousOwner {
  id: number;
  motorcycleId: number;
  name: string;
  surname: string;
  purchaseDate: string | null;
  sortOrder: number;
  address: string | null;
  city: string | null;
  postcode: string | null;
  country: string | null;
  phoneNumber: string | null;
  email: string | null;
  comments: string | null;
  /** Formatted twin of `comments` (bold, italic, brand colors); only honoured
   *  while it strips to `comments`. See `~/utils/formatted-text`. */
  commentsMarkup: string | null;
  createdAt: string;
  updatedAt: string;
}

export type NewPreviousOwner = Omit<
  PreviousOwner,
  "id" | "createdAt" | "updatedAt" | "sortOrder"
>;

export interface Challenge {
  id: string;
  userId: number | null;
  challenge: string;
  expiresAt: string;
  createdAt: string;
}

export type NewChallenge = Omit<Challenge, "createdAt">;

export interface Expense {
  id: number;
  userId: number;
  date: string;
  amount: number;
  currency: string;
  category: string;
  description: string | null;
  /** Formatted twin of `description` (bold, italic, brand colors); only honoured
   *  while it strips to `description`. See `~/utils/formatted-text`. */
  descriptionMarkup: string | null;
  intervalMonths: number | null;
  createdAt: string;
  updatedAt: string;
  motorcycleIds?: number[];
}

export type NewExpense = Omit<Expense, "id" | "userId" | "createdAt" | "updatedAt">;

export type ApiTokenScope = "read" | "write";

/** Personal API token for the MCP server (`<backend>/mcp`). The secret itself
 *  is only ever returned once, on creation, and is not part of this shape. */
export interface ApiToken {
  id: number;
  userId: number;
  name: string;
  tokenPrefix: string;
  scope: ApiTokenScope;
  createdAt: string;
  lastUsedAt: string | null;
  expiresAt: string | null;
  revokedAt: string | null;
  /** `"personal"` for tokens minted under Settings, `"oauth"` for connections
   *  established through the OAuth consent flow. Absent on older backends. */
  kind?: "personal" | "oauth";
  /** May manage moto-monitor firmware over MCP while its user is an admin. */
  firmwareAccess?: boolean;
}

/** The verified OAuth client shown on the consent page (`GET /api/oauth/consent`). */
export interface OauthConsentClient {
  clientId: string;
  clientName: string;
  redirectHost: string;
}

export interface OauthConsentInfo {
  client: OauthConsentClient;
  scopes: ApiTokenScope[];
}

/** `POST /api/oauth/consent` — the user's decision on an authorization request. */
export interface OauthConsentRequest {
  clientId: string;
  redirectUri: string;
  scope: ApiTokenScope;
  state: string | null;
  codeChallenge: string;
  codeChallengeMethod: "S256";
  resource: string | null;
  /** Admins only, with scope "write". */
  firmwareAccess?: boolean;
  decision: "allow" | "deny";
}

export interface OauthConsentResponse {
  /** Where to send the browser next (the client's redirect URI, with code or error). */
  redirectUrl: string;
}

export type McpAuditOutcome = "ok" | "error" | "denied";

/** One MCP tool invocation as recorded by the backend audit log. */
export interface McpAuditEntry {
  id: number;
  tokenId: number;
  tokenName: string | null;
  tool: string;
  arguments: string | null;
  outcome: McpAuditOutcome;
  detail: string | null;
  createdAt: string;
}
