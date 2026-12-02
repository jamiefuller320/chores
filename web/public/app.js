const listEl = document.querySelector("#chore-list");
const homeProgressEl = document.querySelector("#home-progress");
const scoreboardEl = document.querySelector("#scoreboard");
const peoplePanelEl = document.querySelector("#people-panel");
const managePanelEl = document.querySelector("#manage-panel");
const emptyEl = document.querySelector("#empty-state");
const summaryEl = document.querySelector("#summary");
const composerDock = document.querySelector("#composer-dock");
const composerDialog = document.querySelector("#composer-dialog");
const newTaskToggle = document.querySelector("#new-task-toggle");
const composerCloseBtn = document.querySelector("#composer-close");
const form = document.querySelector("#add-form");
const formStatus = document.querySelector("#form-status");
const titleInput = document.querySelector("#title");
const descriptionInput = document.querySelector("#description");
const assigneeInput = document.querySelector("#assignee");
const dueDateInput = document.querySelector("#dueDate");
const completeByFields = document.querySelector("#complete-by-fields");
const completeByInput = document.querySelector("#completeBy");
const kindInput = document.querySelector("#kind");
const recurrenceFields = document.querySelector("#recurrence-fields");
const recurrenceIntervalInput = document.querySelector("#recurrenceInterval");
const recurrenceUnitInput = document.querySelector("#recurrenceUnit");
const recurrenceIntervalLabel = document.querySelector(
  "#recurrence-interval-label",
);
const recurrenceUnitText = document.querySelector("#recurrence-unit-text");
const recurrenceHint = document.querySelector("#recurrence-hint");
const pointsFields = document.querySelector("#points-fields");
const pointsInput = document.querySelector("#points");
const stepsInput = document.querySelector("#steps");
const referencePhotoInput = document.querySelector("#referencePhoto");
const meSelect = document.querySelector("#me-person");
const adminHint = document.querySelector("#admin-hint");
const filterButtons = [...document.querySelectorAll(".filter")];
const taskDialog = document.querySelector("#task-dialog");
const taskCardTitle = document.querySelector("#task-card-title");
const taskCardBody = document.querySelector("#task-card-body");
const taskCardActions = document.querySelector("#task-card-actions");
const taskCardClose = document.querySelector("#task-card-close");
const completeDialog = document.querySelector("#complete-dialog");
const completeForm = document.querySelector("#complete-form");
const completeTitleEl = document.querySelector("#complete-title");
const completePersonSelect = document.querySelector("#complete-person");
const completeMinutesInput = document.querySelector("#complete-minutes");
const completeDifficultyInput = document.querySelector("#complete-difficulty");
const proofPhotoInput = document.querySelector("#proofPhoto");
const proofVideo = document.querySelector("#proof-video");
const proofPreview = document.querySelector("#proof-preview");
const proofCanvas = document.querySelector("#proof-canvas");
const proofOpenCameraBtn = document.querySelector("#proof-open-camera");
const proofShutterBtn = document.querySelector("#proof-shutter");
const proofRetakeBtn = document.querySelector("#proof-retake");
const proofPickFileBtn = document.querySelector("#proof-pick-file");
const proofCameraStatus = document.querySelector("#proof-camera-status");
const proofCameraStage = document.querySelector("#proof-camera-block .camera-stage");
const referenceOpenCameraBtn = document.querySelector("#reference-open-camera");
const referenceCameraStatus = document.querySelector("#reference-camera-status");
const editDialog = document.querySelector("#edit-dialog");
const editForm = document.querySelector("#edit-form");
const editSheetTitle = document.querySelector("#edit-sheet-title");
const editSheetSubtitle = document.querySelector("#edit-sheet-subtitle");
const editTitleInput = document.querySelector("#edit-title");
const editDescriptionInput = document.querySelector("#edit-description");
const editAssigneeInput = document.querySelector("#edit-assignee");
const editCompleteByFields = document.querySelector("#edit-complete-by-fields");
const editCompleteByInput = document.querySelector("#edit-completeBy");
const editKindInput = document.querySelector("#edit-kind");
const editRecurrenceFields = document.querySelector("#edit-recurrence-fields");
const editRecurrenceIntervalInput = document.querySelector("#edit-recurrenceInterval");
const editRecurrenceUnitInput = document.querySelector("#edit-recurrenceUnit");
const editRecurrenceIntervalLabel = document.querySelector(
  "#edit-recurrence-interval-label",
);
const editRecurrenceUnitText = document.querySelector(
  "#edit-recurrence-unit-text",
);
const editRecurrenceHint = document.querySelector("#edit-recurrence-hint");
const editPointsInput = document.querySelector("#edit-points");
const editDueDateInput = document.querySelector("#edit-dueDate");
const editStepsInput = document.querySelector("#edit-steps");
const editReferencePhotoInput = document.querySelector("#edit-referencePhoto");
const editReferenceOpenCameraBtn = document.querySelector("#edit-reference-open-camera");
const editRefHint = document.querySelector("#edit-ref-hint");
const editDeleteBtn = document.querySelector("#edit-delete");
const editDuplicateBtn = document.querySelector("#edit-duplicate");
const cameraDialog = document.querySelector("#camera-dialog");
const sharedVideo = document.querySelector("#shared-video");
const sharedPreview = document.querySelector("#shared-preview");
const sharedCanvas = document.querySelector("#shared-canvas");
const sharedShutterBtn = document.querySelector("#shared-shutter");
const sharedRetakeBtn = document.querySelector("#shared-retake");
const sharedKeepBtn = document.querySelector("#shared-keep");
const sharedCancelBtn = document.querySelector("#shared-cancel");
const sharedCameraStatus = document.querySelector("#shared-camera-status");
const sharedCameraStage = document.querySelector("#camera-dialog .camera-stage");
const shareEnabledInput = document.querySelector("#share-enabled");
const shareSplitFields = document.querySelector("#share-split-fields");
const sharePeopleList = document.querySelector("#share-people-list");
const shareSplitStatus = document.querySelector("#share-split-status");
const shareRenegotiateDialog = document.querySelector("#share-renegotiate-dialog");
const shareRenegotiatePeople = document.querySelector("#share-renegotiate-people");
const shareRenegotiateStatus = document.querySelector("#share-renegotiate-status");
const shareDisagreeDialog = document.querySelector("#share-disagree-dialog");
const shareDisagreeWarning = document.querySelector("#share-disagree-warning");
const loginScreen = document.querySelector("#login-screen");
const loginPeopleEl = document.querySelector("#login-people");
const loginIntroEl = document.querySelector("#login-intro");
const loginForm = document.querySelector("#login-form");
const loginSelectedName = document.querySelector("#login-selected-name");
const loginSelectedDot = document.querySelector("#login-selected-dot");
const loginUsernameInput = document.querySelector("#login-username");
const loginPasswordInput = document.querySelector("#login-password");
const loginStatusEl = document.querySelector("#login-status");
const loginSubmitBtn = document.querySelector("#login-submit");
const accountBar = document.querySelector("#account-bar");
const accountNameEl = document.querySelector("#account-name");
const passwordNudge = document.querySelector("#password-nudge");
const accountDialog = document.querySelector("#account-dialog");
const accountForm = document.querySelector("#account-form");
const accountSubtitle = document.querySelector("#account-subtitle");
const accountUsernameInput = document.querySelector("#account-username");
const accountCurrentInput = document.querySelector("#account-current");
const accountNewInput = document.querySelector("#account-new");
const accountConfirmInput = document.querySelector("#account-confirm");
const accountStatusEl = document.querySelector("#account-status");
const resetPasswordDialog = document.querySelector("#reset-password-dialog");
const resetPasswordForm = document.querySelector("#reset-password-form");
const resetPasswordTitle = document.querySelector("#reset-password-title");
const resetPasswordValue = document.querySelector("#reset-password-value");
const resetPasswordStatus = document.querySelector("#reset-password-status");

/** Base URL for this deploy (works on GitHub project Pages under /chores/). */
const BASE = new URL("./", import.meta.url);
const STORAGE_KEY_V1 = "chores.household.v1";
const STORAGE_KEY_V2 = "chores.household.v2";
const ME_KEY = "chores.me.personId";
/** Stale-while-revalidate cache for list/scoreboard paint. */
const SWR_CACHE_KEY = "chores.swr.v1";
/** Local colour picks kept when people.color is not migrated yet. */
const COLOR_OVERRIDES_KEY = "chores.people.colorOverrides.v1";
/** Signed-in account on this device: { token, personId, displayName, role, color, mustChangePassword }. */
const SESSION_KEY = "chores.session.v1";
/** Set once Supabase answers the accounts RPCs, so offline loads still require a login. */
const ACCOUNTS_SEEN_KEY = "chores.accounts.enabled";
const CONFIG = window.CHORES_CONFIG ?? {};
const PROOF_TTL_DAYS = 7;
const PHOTO_BUCKET = "chore-photos";
const DEFAULT_PERIODIC_INTERVAL = 4;
const DEFAULT_PERIODIC_UNIT = "week";
/** Sensible starting N for the explicit “every N days after done” path. */
const DEFAULT_DAYS_AFTER_INTERVAL = 7;
const DEFAULT_TASK_POINTS = 1;
const DEFAULT_HOUSEHOLD_TIMEZONE = "Europe/London";
const HOUSEHOLD_META_ID = "default";
/** Soft mid-tone identity colours (page background when “I am” is set). */
const DEFAULT_PERSON_COLORS = [
  "#3d8b6e",
  "#c46b3a",
  "#3a7ca5",
  "#b85c7a",
  "#8a7a3d",
  "#2e8b8b",
  "#c49a3a",
  "#6d7f9c",
];
const HEX_COLOR_RE = /^#[0-9A-Fa-f]{6}$/;
const DEFAULT_THEME_COLOR = "#1f6f5b";
/** Paste into School Compass Supabase → SQL → New query → Run. */
const PEOPLE_COLOR_SQL = `-- Adds people.color (#RRGGBB) for identity page-background tinting.
-- Safe to re-run. Also in repo supabase/people-color-column.sql.

alter table public.people add column if not exists color text;

update public.people as p
set color = d.color
from (
  select
    id,
    (array[
      '#3d8b6e',
      '#c46b3a',
      '#3a7ca5',
      '#b85c7a',
      '#8a7a3d',
      '#2e8b8b',
      '#c49a3a',
      '#6d7f9c'
    ])[
      ((row_number() over (order by created_at nulls last, id) - 1) % 8) + 1
    ] as color
  from public.people
) as d
where p.id = d.id
  and (
    p.color is null
    or btrim(p.color) = ''
    or p.color !~ '^#[0-9A-Fa-f]{6}$'
  );

alter table public.people
  alter column color set default '#3d8b6e';

update public.people set color = '#3d8b6e' where color is null;

alter table public.people
  alter column color set not null;

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'people_color_hex_check'
  ) then
    alter table public.people
      add constraint people_color_hex_check
      check (color ~ '^#[0-9A-Fa-f]{6}$');
  end if;
end $$;`;
/** Paste into School Compass Supabase → SQL → New query → Run. */
const POCKET_MONEY_SQL = `-- Per-child points target + pocket money (£) settings and running owed tally.
-- Safe to re-run. Also in repo supabase/pocket-money.sql / schema.sql.

alter table public.people
  add column if not exists points_target integer;

alter table public.people
  add column if not exists pocket_money_amount numeric(10, 2);

alter table public.people
  add column if not exists pocket_money_owed numeric(10, 2);

alter table public.people
  add column if not exists pocket_money_last_credited_week timestamptz;

update public.people
set pocket_money_amount = 0
where pocket_money_amount is null;

update public.people
set pocket_money_owed = 0
where pocket_money_owed is null;

alter table public.people
  alter column pocket_money_amount set default 0;

alter table public.people
  alter column pocket_money_owed set default 0;

alter table public.people
  alter column pocket_money_amount set not null;

alter table public.people
  alter column pocket_money_owed set not null;

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'people_points_target_check'
  ) then
    alter table public.people
      add constraint people_points_target_check
      check (points_target is null or points_target >= 0);
  end if;
  if not exists (
    select 1 from pg_constraint
    where conname = 'people_pocket_money_amount_check'
  ) then
    alter table public.people
      add constraint people_pocket_money_amount_check
      check (pocket_money_amount >= 0);
  end if;
  if not exists (
    select 1 from pg_constraint
    where conname = 'people_pocket_money_owed_check'
  ) then
    alter table public.people
      add constraint people_pocket_money_owed_check
      check (pocket_money_owed >= 0);
  end if;
end $$;`;
/**
 * v1 product default: treat the Pages UI as full parent/admin mode.
 * Real logins + password-reset authority come later (see chore-model-plan).
 */
const ADMIN_UI_MODE = true;
/**
 * Agent/Puppeteer leftover titles from edit-persist demos. Retire on load so
 * they never stick in the open list; never create these in product flows.
 */
const AGENT_TEST_TITLE_RE = /^EditPersist\b/i;

let filter = "open";
/** Recently created chores kept visible across brief Supabase read-after-write races. */
const recentCreates = new Map();
/** @type {Array<Record<string, unknown>>} */
let chores = [];
/** @type {Array<{id: string, displayName: string, role: string, color: string}>} */
let people = [];
/** True when PostgREST reports people.color missing (schema not migrated). */
let peopleColorColumnMissing = false;
/** True when pocket-money columns on people are missing (schema not migrated). */
let peoplePocketMoneyColumnsMissing = false;
/** Person id with the inline colour editor open, or null. */
let openColorEditorPersonId = null;
/** @type {Map<string, Record<string, unknown>>} */
let templatesById = new Map();
/** @type {Array<Record<string, unknown>>} */
let completions = [];
/** @type {Array<Record<string, unknown>>} */
let shareNegotiations = [];
/** @type {Array<Record<string, unknown>>} */
let shareAllocations = [];
/** True when share_* tables are missing (schema not migrated). */
let shareTablesMissing = false;
/** @type {string | null} */
let pendingDisagreeNegotiationId = null;
/** @type {string | null} */
let pendingRenegotiateNegotiationId = null;
/** @type {Array<{id: string, personId: string, points: number, reason?: string, createdAt: string, createdByPersonId?: string}>} */
let pointsAdjustments = [];
/** @type {Array<{personId: string, displayName: string, role: string, points: number}>} */
let scoreRows = [];
/** @type {Array<{id: string, weekEnding: string, periodLabel?: string, personId: string, displayName: string, points: number}>} */
let pointsHistory = [];
/** @type {string | null} */
let lastPointsResetAt = null;
/** @type {string} */
let householdTimezone = DEFAULT_HOUSEHOLD_TIMEZONE;
/** @type {"supabase-rich" | "supabase" | "api" | "local"} */
let backend = "local";
/** @type {ReturnType<typeof setInterval> | null} */
let pollTimer = null;
/** @type {Record<string, unknown> | null} */
let pendingComplete = null;
/** @type {Record<string, unknown> | null} */
let pendingEdit = null;
/** Edit sheet: normal PATCH vs create-from-copy (Duplicate). */
/** @type {"edit" | "duplicate"} */
let editMode = "edit";
/** Source reference photo path kept when Duplicate copies without a new file. */
/** @type {string | null} */
let duplicateSourceRefPath = null;
/** @type {Record<string, unknown> | null} */
let pendingTaskCard = null;
/** @type {boolean} */
let paintedFromCache = false;
/** @type {boolean} */
let composerOpen = false;
/** True after detectBackend finishes so claim release can persist. */
let backendReady = false;
/** Monotonic load generation — drop stale poll/save responses. */
let loadEpoch = 0;
/** Last painted board fingerprint; quiet polls skip DOM/SWR when unchanged. */
let lastBoardFingerprint = "";
/** @type {Set<string>} */
const pendingReleaseIds = new Set();
/** @type {ReturnType<typeof setTimeout> | null} */
let releasePersistTimer = null;
/** @type {ReturnType<typeof setTimeout> | null} */
let releaseTickTimer = null;
/** @type {MediaStream | null} */
let proofStream = null;
/** @type {MediaStream | null} */
let sharedStream = null;
/** @type {File | null} */
let proofCapturedFile = null;
/** @type {((file: File | null) => void) | null} */
let sharedCameraResolve = null;
/** @type {File | null} */
let sharedCapturedFile = null;
/** True when supabase/accounts.sql is installed: logins + session-scoped RLS. */
let accountsEnabled = false;
/** @type {{token: string, personId: string, displayName: string, role: string, color?: string | null, mustChangePassword: boolean} | null} */
let session = readSession();
/** @type {Array<{id: string, display_name: string, role: string, color?: string | null}>} */
let loginPeople = [];
/** @type {string | null} */
let loginSelectedId = null;
/** @type {((value: void) => void) | null} */
let loginResolve = null;
/** @type {Map<string, {mustChangePassword: boolean, lockedUntil: string | null, lastLoginAt: string | null}>} */
let accountStatusById = new Map();
/** @type {string | null} */
let resetPasswordPersonId = null;
let sessionLostHandling = false;

const checkIcon = `
  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M5 10.5 8.2 13.7 15 6.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
`;

function formatDue(dueDate) {
  if (!dueDate) return null;
  const date = new Date(
    dueDate.includes("T") ? dueDate : `${dueDate}T12:00:00`,
  );
  if (Number.isNaN(date.getTime())) return dueDate;
  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
  }).format(date);
}

function formatCompleteBy(iso) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

function completeByFromLocalInput(value) {
  if (!value) return undefined;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return undefined;
  return date.toISOString();
}

function completeByToLocalInput(iso) {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function claimHoldExpired(chore, now = Date.now()) {
  const status = chore.instanceStatus || chore.status;
  if (status === "done" || status === "waiting" || status === "retired") {
    return false;
  }
  const until = chore.completeBy || chore.complete_by;
  if (!until) return false;
  if (status !== "assigned" && !chore.assignee && !chore.assigneePersonId) {
    return false;
  }
  const ms = Date.parse(until);
  return !Number.isNaN(ms) && ms <= now;
}

function releasedChoreView(chore) {
  const next = { ...chore, status: "open", instanceStatus: "open" };
  delete next.assignee;
  delete next.assigneePersonId;
  delete next.completeBy;
  delete next.complete_by;
  return next;
}

function schedulePersistReleases() {
  if (releasePersistTimer) return;
  releasePersistTimer = setTimeout(() => {
    releasePersistTimer = null;
    if (!backendReady) return;
    void flushReleasedClaims();
  }, 0);
}

function scheduleNextReleaseTick() {
  if (releaseTickTimer) clearTimeout(releaseTickTimer);
  releaseTickTimer = null;
  const now = Date.now();
  let soonest = null;
  for (const chore of chores) {
    const until = chore.completeBy || chore.complete_by;
    const status = chore.instanceStatus || chore.status;
    if (!until || status === "done" || status === "waiting" || status === "retired") {
      continue;
    }
    const ms = Date.parse(until);
    if (Number.isNaN(ms) || ms <= now) continue;
    if (soonest === null || ms < soonest) soonest = ms;
  }
  if (soonest === null) return;
  releaseTickTimer = setTimeout(() => {
    render();
  }, Math.max(0, soonest - Date.now() + 40));
}

/** Drop expired assignee holds in the in-memory list and queue a persist. */
function absorbExpiredClaims() {
  const now = Date.now();
  let count = 0;
  const next = chores.map((chore) => {
    if (!claimHoldExpired(chore, now)) return chore;
    count += 1;
    pendingReleaseIds.add(String(chore.id));
    return releasedChoreView(chore);
  });
  if (count === 0) return 0;
  chores = next;
  schedulePersistReleases();
  if (pendingTaskCard && taskDialog?.open) {
    const fresh = chores.find((c) => c.id === pendingTaskCard.id);
    if (fresh && pendingTaskCard.assignee && !fresh.assignee) {
      openTaskCard(fresh);
    }
  }
  return count;
}

async function flushReleasedClaims() {
  if (!backendReady || pendingReleaseIds.size === 0) return;
  const ids = [...pendingReleaseIds];
  pendingReleaseIds.clear();
  const patch = {
    status: "open",
    assignee_person_id: null,
    assignee: null,
    assigned_at: null,
    complete_by: null,
  };
  try {
    if (backend === "supabase-rich") {
      await Promise.all(
        ids.map((id) =>
          supabaseWriteOmittingUnknownColumns(
            `task_instances?id=eq.${encodeURIComponent(id)}&status=eq.assigned`,
            {
              method: "PATCH",
              headers: { Prefer: "return=minimal" },
              body: JSON.stringify(patch),
            },
            ["complete_by"],
          ).catch(() => null),
        ),
      );
      await Promise.all(
        ids.map((id) =>
          supabaseRequest(`chores?id=eq.${encodeURIComponent(id)}`, {
            method: "PATCH",
            headers: { Prefer: "return=minimal" },
            body: JSON.stringify({ assignee: null }),
          }).catch(() => null),
        ),
      );
    } else if (backend === "local") {
      const store = loadLocalV2();
      let changed = false;
      store.instances = store.instances.map((row) => {
        if (!ids.includes(row.id)) return row;
        changed = true;
        const cleared = { ...row, status: "open" };
        delete cleared.assignee;
        delete cleared.assigneePersonId;
        delete cleared.assignee_person_id;
        delete cleared.assignedAt;
        delete cleared.assigned_at;
        delete cleared.completeBy;
        delete cleared.complete_by;
        return cleared;
      });
      if (changed) saveLocalV2(store);
    }
  } catch (error) {
    for (const id of ids) pendingReleaseIds.add(id);
    console.warn("Could not release expired claims", error);
  }
}

function syncCompleteByFields() {
  const showAdd = Boolean(assigneeInput.value.trim());
  completeByFields?.classList.toggle("hidden", !showAdd);
  if (!showAdd && completeByInput) completeByInput.value = "";
  const showEdit = Boolean(editAssigneeInput?.value.trim());
  editCompleteByFields?.classList.toggle("hidden", !showEdit);
  if (!showEdit && editCompleteByInput) editCompleteByInput.value = "";
}

function assignmentHoldError(assignee, completeByIso) {
  if (!assignee) return null;
  if (backend === "api" || backend === "supabase") return null;
  if (!completeByIso) {
    return "Set a complete-by time when assigning someone.";
  }
  return null;
}

function setStatus(message, { tone = "neutral" } = {}) {
  if (!formStatus) return;
  formStatus.textContent = message || "";
  formStatus.classList.toggle("is-error", tone === "error");
  formStatus.classList.toggle("is-ok", tone === "ok");
}

function formatAddError(error) {
  const raw = String(error?.message || error || "Could not add task.");
  if (/complete_by/i.test(raw) || /PGRST204/i.test(raw)) {
    return `Could not save task (database column missing). Run the complete_by SQL in Supabase, then try again. (${raw})`;
  }
  if (/Failed to fetch|NetworkError|Load failed/i.test(raw)) {
    return `Could not reach Supabase — check connection and try again. (${raw})`;
  }
  return raw.startsWith("Could not") ? raw : `Could not add task: ${raw}`;
}

/** Close composer and put the created open task on the title list immediately. */
function showCreatedTaskOnList(created) {
  if (!created) return;
  rememberCreatedChore(created);
  if (
    filter === "done" ||
    filter === "scores" ||
    filter === "people" ||
    filter === "manage"
  ) {
    filter = "open";
    filterButtons.forEach((item) => {
      const active = item.dataset.filter === "open";
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-selected", active ? "true" : "false");
    });
  }
  if (filter === "open" || filter === "all") {
    chores = [created, ...chores.filter((c) => String(c.id) !== String(created.id))];
    writeSwrCache();
    render();
  }
}

function newId(prefix) {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function parseSteps(raw) {
  if (!raw?.trim()) return [];
  return raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((text, index) => ({ ordinal: index + 1, text }));
}

function proofExpiresAt(iso) {
  const ms = Date.parse(iso);
  const base = Number.isNaN(ms) ? Date.now() : ms;
  return new Date(base + PROOF_TTL_DAYS * 86400000).toISOString();
}

function isAdminRole(role) {
  return role === "parent";
}

function currentPerson() {
  const id = meSelect.value;
  if (!id) return null;
  return people.find((p) => p.id === id) ?? null;
}

function normalizePersonColor(value) {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!HEX_COLOR_RE.test(trimmed)) return null;
  return trimmed.toLowerCase();
}

function loadColorOverrides() {
  try {
    const raw = localStorage.getItem(COLOR_OVERRIDES_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }
    /** @type {Record<string, string>} */
    const out = {};
    for (const [id, value] of Object.entries(parsed)) {
      const color = normalizePersonColor(value);
      if (color) out[id] = color;
    }
    return out;
  } catch {
    return {};
  }
}

function saveColorOverride(personId, color) {
  const next = { ...loadColorOverrides(), [personId]: color };
  localStorage.setItem(COLOR_OVERRIDES_KEY, JSON.stringify(next));
}

function clearColorOverride(personId) {
  const next = { ...loadColorOverrides() };
  if (!(personId in next)) return;
  delete next[personId];
  localStorage.setItem(COLOR_OVERRIDES_KEY, JSON.stringify(next));
}

function peopleColorSqlReminder() {
  return "People colour needs the people.color column — paste supabase/people-color-column.sql in Supabase SQL, then refresh.";
}

function pickDefaultPersonColor(existing = people) {
  const used = new Set(
    (existing || [])
      .map((p) => normalizePersonColor(p.color))
      .filter(Boolean),
  );
  for (const candidate of DEFAULT_PERSON_COLORS) {
    if (!used.has(candidate.toLowerCase())) return candidate.toLowerCase();
  }
  return DEFAULT_PERSON_COLORS[
    (existing?.length || 0) % DEFAULT_PERSON_COLORS.length
  ].toLowerCase();
}

function defaultColorForId(personId) {
  const id = String(personId || "");
  let hash = 0;
  for (let i = 0; i < id.length; i += 1) {
    hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
  }
  return DEFAULT_PERSON_COLORS[hash % DEFAULT_PERSON_COLORS.length].toLowerCase();
}

function parseNonNegInt(value) {
  if (value === null || value === undefined || value === "") return null;
  const n = Math.floor(Number(value));
  if (!Number.isFinite(n) || n < 0) return null;
  return n;
}

function parseMoneyAmount(value) {
  if (value === null || value === undefined || value === "") return 0;
  const n = Number(value);
  if (!Number.isFinite(n) || n < 0) return 0;
  return Math.round(n * 100) / 100;
}

function formatPounds(amount) {
  const n = parseMoneyAmount(amount);
  return `£${n.toFixed(2)}`;
}

function toPersonView(row) {
  if (!row || typeof row !== "object") return null;
  const id = String(row.id);
  const overrides = loadColorOverrides();
  const color =
    normalizePersonColor(overrides[id]) ||
    normalizePersonColor(row.color) ||
    defaultColorForId(id);
  const pointsTarget = parseNonNegInt(
    row.pointsTarget ?? row.points_target,
  );
  return {
    id,
    displayName: row.displayName ?? row.display_name,
    role: row.role ?? "child",
    color,
    pointsTarget,
    pocketMoneyAmount: parseMoneyAmount(
      row.pocketMoneyAmount ?? row.pocket_money_amount,
    ),
    pocketMoneyOwed: parseMoneyAmount(
      row.pocketMoneyOwed ?? row.pocket_money_owed,
    ),
    pocketMoneyLastCreditedWeek:
      row.pocketMoneyLastCreditedWeek ??
      row.pocket_money_last_credited_week ??
      null,
  };
}

function childPeople(list = people) {
  return (list ?? []).filter((p) => p.role === "child");
}

function weekPointsFor(personId) {
  return scoreRows.find((r) => r.personId === personId)?.points ?? 0;
}

/**
 * Plan pocket-money credits for a closed week (idempotent via last credited week).
 * @returns {Array<{personId: string, nextOwed: number, amount: number, weekEnding: string}>}
 */
function planPocketMoneyCredits(peopleList, closingPointsByPerson, weekEndingIso) {
  const credits = [];
  for (const person of peopleList ?? []) {
    if (person.role !== "child") continue;
    const target = Number(person.pointsTarget) || 0;
    if (target <= 0) continue;
    const amount = parseMoneyAmount(person.pocketMoneyAmount);
    if (amount <= 0) continue;
    if (person.pocketMoneyLastCreditedWeek === weekEndingIso) continue;
    const pts = closingPointsByPerson.get(person.id) ?? 0;
    if (pts < target) continue;
    credits.push({
      personId: person.id,
      amount,
      nextOwed:
        Math.round((parseMoneyAmount(person.pocketMoneyOwed) + amount) * 100) /
        100,
      weekEnding: weekEndingIso,
    });
  }
  return credits;
}

function syncIdentityBackground() {
  const person = currentPerson();
  const color = person ? normalizePersonColor(person.color) || person.color : null;
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (!color) {
    document.body.classList.remove("has-identity-tint");
    document.body.style.removeProperty("--identity-color");
    if (themeMeta) themeMeta.setAttribute("content", DEFAULT_THEME_COLOR);
    return;
  }
  document.body.classList.add("has-identity-tint");
  document.body.style.setProperty("--identity-color", color);
  if (themeMeta) themeMeta.setAttribute("content", color);
}

function isAdmin() {
  // With accounts installed the signed-in parent is the admin; before the SQL
  // is pasted the shared-device admin UI stays as it was.
  if (accountsEnabled) return isAdminRole(session?.role);
  if (ADMIN_UI_MODE) return true;
  return isAdminRole(currentPerson()?.role);
}

/** Child / other sessions: Mark done only (server enforces the same). */
function isRestrictedSession() {
  return accountsEnabled && Boolean(session) && !isAdminRole(session.role);
}

/**
 * Household upkeep writes (weekly reset, pocket-money credit, healing
 * approvals, spawning missing cycles) need parent rights under accounts.
 */
function canMaintainHousehold() {
  return !accountsEnabled || isAdmin();
}

function readSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    if (!parsed?.token || !parsed?.personId) return null;
    return parsed;
  } catch {
    return null;
  }
}

function saveSession(next) {
  session = next;
  if (next) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(next));
  } else {
    localStorage.removeItem(SESSION_KEY);
  }
}

function sessionFromRpc(token, result) {
  const person = result?.person ?? {};
  return {
    token,
    personId: String(person.id),
    displayName: person.display_name ?? "Someone",
    role: person.role ?? "child",
    color: person.color ?? null,
    mustChangePassword: Boolean(result?.must_change_password),
  };
}

function isAgentTestJunkTitle(title) {
  return typeof title === "string" && AGENT_TEST_TITLE_RE.test(title.trim());
}

/** In admin UI mode, Mark done awards points immediately (no separate Approve). */
function autoApproveOnComplete() {
  return ADMIN_UI_MODE;
}

function awardPointsForChore(chore) {
  const template = chore?.templateId
    ? templatesById.get(chore.templateId)
    : null;
  const raw =
    template?.points != null
      ? template.points
      : chore?.points != null
        ? chore.points
        : DEFAULT_TASK_POINTS;
  return Math.max(0, Math.floor(Number(raw)));
}

function shareSqlReminder() {
  return "Paste supabase/share-split.sql (or schema.sql) on School Compass to enable shared splits.";
}

function toShareNegotiationView(row) {
  if (!row) return null;
  return {
    id: row.id,
    instanceId: row.instanceId ?? row.instance_id,
    completionId: row.completionId ?? row.completion_id,
    proposerPersonId: row.proposerPersonId ?? row.proposer_person_id,
    status: row.status,
    totalPoints: Number(row.totalPoints ?? row.total_points ?? 0),
    participantCount: Number(
      row.participantCount ?? row.participant_count ?? 0,
    ),
    disagreeCount: Number(row.disagreeCount ?? row.disagree_count ?? 0),
    round: Number(row.round ?? 1),
    createdAt: row.createdAt ?? row.created_at,
    updatedAt: row.updatedAt ?? row.updated_at,
  };
}

function toShareAllocationView(row) {
  if (!row) return null;
  return {
    id: row.id,
    negotiationId: row.negotiationId ?? row.negotiation_id,
    personId: row.personId ?? row.person_id,
    sharePercent: Number(row.sharePercent ?? row.share_percent ?? 0),
    points: row.points == null ? null : Number(row.points),
    response: row.response ?? null,
    respondedAt: row.respondedAt ?? row.responded_at ?? null,
    awardCompletionId:
      row.awardCompletionId ?? row.award_completion_id ?? null,
    createdAt: row.createdAt ?? row.created_at,
  };
}

function negotiationForCompletion(completionId) {
  if (!completionId) return null;
  return (
    (shareNegotiations ?? [])
      .map((row) => toShareNegotiationView(row))
      .find((n) => n && n.completionId === completionId) || null
  );
}

function negotiationForInstance(instanceId) {
  if (!instanceId) return null;
  const matches = (shareNegotiations ?? [])
    .map((row) => toShareNegotiationView(row))
    .filter((n) => n && n.instanceId === instanceId);
  if (matches.length === 0) return null;
  matches.sort(
    (a, b) => Date.parse(b.updatedAt || b.createdAt || "") - Date.parse(a.updatedAt || a.createdAt || ""),
  );
  return matches[0];
}

function allocationsForNegotiation(negotiationId) {
  return (shareAllocations ?? [])
    .map((row) => toShareAllocationView(row))
    .filter((a) => a && a.negotiationId === negotiationId);
}

/**
 * Integer point shares that sum to totalPoints (largest remainder).
 * @param {number} totalPoints
 * @param {Array<{personId: string, sharePercent: number}>} parts
 */
function allocateSharePoints(totalPoints, parts) {
  const total = Math.max(0, Math.floor(Number(totalPoints) || 0));
  const cleaned = (parts ?? [])
    .map((p) => ({
      personId: p.personId,
      sharePercent: Number(p.sharePercent),
    }))
    .filter((p) => p.personId && Number.isFinite(p.sharePercent) && p.sharePercent > 0);
  if (cleaned.length === 0) return [];
  const exact = cleaned.map((p) => {
    const raw = (total * p.sharePercent) / 100;
    const floor = Math.floor(raw);
    return { ...p, points: floor, frac: raw - floor };
  });
  let remainder = total - exact.reduce((sum, p) => sum + p.points, 0);
  const ranked = [...exact].sort(
    (a, b) => b.frac - a.frac || a.personId.localeCompare(b.personId),
  );
  for (let i = 0; i < ranked.length && remainder > 0; i += 1) {
    ranked[i].points += 1;
    remainder -= 1;
  }
  const byId = new Map(ranked.map((p) => [p.personId, p.points]));
  return cleaned.map((p) => ({
    personId: p.personId,
    sharePercent: p.sharePercent,
    points: byId.get(p.personId) ?? 0,
  }));
}

function normalizeShareDraft(entries, proposerPersonId) {
  const selected = (entries ?? []).filter((e) => e.selected && e.personId);
  if (!proposerPersonId) {
    return { ok: false, error: "Choose who did it before sharing." };
  }
  if (!selected.some((e) => e.personId === proposerPersonId)) {
    return { ok: false, error: "The person who did it must be in the share." };
  }
  if (selected.length < 2) {
    return { ok: false, error: "Pick at least one other person to share with." };
  }
  let sum = 0;
  for (const entry of selected) {
    const pct = Number(entry.sharePercent);
    if (!Number.isFinite(pct) || pct <= 0 || pct > 100) {
      return { ok: false, error: "Each share must be greater than 0%." };
    }
    sum += pct;
  }
  if (Math.round(sum * 100) !== 10000) {
    return {
      ok: false,
      error: `Percents must total 100% (now ${sum.toFixed(1)}%).`,
    };
  }
  return {
    ok: true,
    participants: selected.map((e) => ({
      personId: e.personId,
      sharePercent: Number(e.sharePercent),
    })),
  };
}

function equalSharePercents(count) {
  if (count <= 0) return [];
  const base = Math.floor((10000 / count)) / 100;
  const parts = Array.from({ length: count }, () => base);
  let sumBps = parts.reduce((s, p) => s + Math.round(p * 100), 0);
  let i = 0;
  while (sumBps < 10000) {
    parts[i % count] = Math.round(parts[i % count] * 100 + 1) / 100;
    sumBps += 1;
    i += 1;
  }
  while (sumBps > 10000) {
    parts[i % count] = Math.round(parts[i % count] * 100 - 1) / 100;
    sumBps -= 1;
    i += 1;
  }
  return parts;
}

function readSharePeopleDraft(container, proposerPersonId) {
  if (!container) return [];
  return [...container.querySelectorAll(".share-person-row")].map((row) => {
    const checkbox = row.querySelector('input[type="checkbox"]');
    const percentInput = row.querySelector('input[type="number"]');
    const personId = checkbox?.value || row.dataset.personId || "";
    const forced = personId === proposerPersonId;
    return {
      personId,
      selected: forced || Boolean(checkbox?.checked),
      sharePercent: Number(percentInput?.value || 0),
    };
  });
}

function renderSharePeoplePicker(
  container,
  {
    proposerPersonId = null,
    selectedIds = null,
    percentsByPerson = null,
    lockProposer = true,
    statusEl = shareSplitStatus,
    proposerLabel = "did it",
  } = {},
) {
  if (!container) return;
  container.innerHTML = "";
  const activePeople = (people ?? []).filter((p) => p.active !== false);
  const preselected =
    selectedIds instanceof Set
      ? selectedIds
      : new Set(
          selectedIds ??
            (proposerPersonId ? [proposerPersonId] : []),
        );
  if (proposerPersonId) preselected.add(proposerPersonId);
  const selectedList = activePeople.filter((p) => preselected.has(p.id));
  const defaults = equalSharePercents(Math.max(selectedList.length, 2));
  let defaultIdx = 0;
  for (const person of activePeople) {
    const selected = preselected.has(person.id);
    const row = document.createElement("div");
    row.className = `share-person-row${
      lockProposer && person.id === proposerPersonId ? " is-locked" : ""
    }`;
    row.dataset.personId = person.id;
    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.value = person.id;
    checkbox.checked = selected;
    if (lockProposer && person.id === proposerPersonId) {
      checkbox.checked = true;
      checkbox.disabled = true;
    }
    const name = document.createElement("span");
    name.textContent =
      person.id === proposerPersonId
        ? `${person.displayName} (${proposerLabel})`
        : person.displayName;
    label.append(checkbox, name);
    const percent = document.createElement("input");
    percent.type = "number";
    percent.min = "0.01";
    percent.max = "100";
    percent.step = "0.01";
    percent.inputMode = "decimal";
    percent.setAttribute("aria-label", `Percent for ${person.displayName}`);
    const preset =
      percentsByPerson?.get?.(person.id) ??
      (selected ? defaults[defaultIdx++] : 0);
    percent.value = selected ? String(preset) : "";
    percent.disabled = !selected;
    checkbox.addEventListener("change", () => {
      refreshSharePercentDefaults(container, proposerPersonId);
      updateShareSplitStatus(container, proposerPersonId, statusEl);
    });
    percent.addEventListener("input", () => {
      updateShareSplitStatus(container, proposerPersonId, statusEl);
    });
    row.append(label, percent);
    container.append(row);
  }
  refreshSharePercentDefaults(container, proposerPersonId, {
    onlyIfEmpty: true,
    percentsByPerson,
  });
  updateShareSplitStatus(container, proposerPersonId, statusEl);
}

function refreshSharePercentDefaults(
  container,
  proposerPersonId,
  { onlyIfEmpty = false, percentsByPerson = null } = {},
) {
  if (!container) return;
  const rows = [...container.querySelectorAll(".share-person-row")];
  const selectedRows = rows.filter((row) => {
    const checkbox = row.querySelector('input[type="checkbox"]');
    const personId = checkbox?.value || row.dataset.personId;
    return personId === proposerPersonId || checkbox?.checked;
  });
  const defaults = equalSharePercents(selectedRows.length);
  selectedRows.forEach((row, index) => {
    const percent = row.querySelector('input[type="number"]');
    const checkbox = row.querySelector('input[type="checkbox"]');
    const personId = checkbox?.value || row.dataset.personId;
    if (!percent) return;
    percent.disabled = false;
    const preset = percentsByPerson?.get?.(personId);
    if (preset != null) {
      percent.value = String(preset);
      return;
    }
    if (!onlyIfEmpty || !percent.value) {
      percent.value = String(defaults[index] ?? 0);
    }
  });
  for (const row of rows) {
    const checkbox = row.querySelector('input[type="checkbox"]');
    const percent = row.querySelector('input[type="number"]');
    const personId = checkbox?.value || row.dataset.personId;
    const selected = personId === proposerPersonId || checkbox?.checked;
    if (!selected && percent) {
      percent.value = "";
      percent.disabled = true;
    }
  }
}

function updateShareSplitStatus(container, proposerPersonId, statusEl) {
  if (!statusEl) return;
  if (shareTablesMissing) {
    statusEl.textContent = shareSqlReminder();
    return;
  }
  const draft = normalizeShareDraft(
    readSharePeopleDraft(container, proposerPersonId),
    proposerPersonId,
  );
  statusEl.textContent = draft.ok
    ? `${draft.participants.length} people · 100%`
    : draft.error || "";
}

function syncShareCompleteFields() {
  const enabled = Boolean(shareEnabledInput?.checked);
  shareSplitFields?.classList.toggle("hidden", !enabled);
  if (enabled) {
    const proposerId = completePersonSelect?.value || meSelect?.value || null;
    renderSharePeoplePicker(sharePeopleList, {
      proposerPersonId: proposerId,
    });
  }
  if (shareSplitStatus && !enabled) shareSplitStatus.textContent = "";
}

function stepsToTextarea(steps) {
  if (!Array.isArray(steps) || steps.length === 0) return "";
  return [...steps]
    .sort((a, b) => (a.ordinal ?? 0) - (b.ordinal ?? 0))
    .map((s) => s.text)
    .join("\n");
}

function readSwrCache() {
  try {
    const raw = localStorage.getItem(SWR_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeSwrCache() {
  try {
    const openViews = (chores || []).filter(
      (c) =>
        !isAgentTestJunkTitle(c.title) &&
        (c.instanceStatus === "noticed" ||
          c.instanceStatus === "open" ||
          c.instanceStatus === "assigned" ||
          (c.status === "open" && !c.instanceStatus)),
    );
    const payload = {
      savedAt: Date.now(),
      backend,
      people,
      scoreRows,
      pointsHistory,
      pointsAdjustments,
      lastPointsResetAt,
      openChores: openViews,
      allChores: chores,
    };
    localStorage.setItem(SWR_CACHE_KEY, JSON.stringify(payload));
  } catch (error) {
    console.warn("SWR cache write failed", error);
  }
}

function paintFromSwrCache() {
  const cached = readSwrCache();
  if (!cached) return false;
  people = Array.isArray(cached.people)
    ? cached.people.map((p) => toPersonView(p)).filter(Boolean)
    : [];
  scoreRows = Array.isArray(cached.scoreRows) ? cached.scoreRows : [];
  pointsHistory = Array.isArray(cached.pointsHistory)
    ? mapHistoryRows(cached.pointsHistory)
    : [];
  pointsAdjustments = Array.isArray(cached.pointsAdjustments)
    ? mapAdjustmentRows(cached.pointsAdjustments)
    : [];
  lastPointsResetAt = cached.lastPointsResetAt ?? null;
  if (filter === "open" && Array.isArray(cached.openChores)) {
    chores = cached.openChores;
  } else if (Array.isArray(cached.allChores)) {
    chores = cached.allChores;
  } else if (Array.isArray(cached.openChores)) {
    chores = cached.openChores;
  } else {
    chores = [];
  }
  paintedFromCache = true;
  render();
  summaryEl.textContent =
    filter === "scores"
      ? "Cached scores — refreshing…"
      : filter === "people"
        ? "Cached people — refreshing…"
        : filter === "manage"
          ? "Cached manage — refreshing…"
          : "Showing cached list — refreshing…";
  return true;
}

function canUseGetUserMedia() {
  return Boolean(navigator.mediaDevices?.getUserMedia);
}

function stopMediaStream(stream) {
  if (!stream) return;
  for (const track of stream.getTracks()) {
    track.stop();
  }
}

function stopProofCamera() {
  stopMediaStream(proofStream);
  proofStream = null;
  if (proofVideo) {
    proofVideo.srcObject = null;
    proofVideo.classList.add("hidden");
  }
}

function stopSharedCamera() {
  stopMediaStream(sharedStream);
  sharedStream = null;
  if (sharedVideo) {
    sharedVideo.srcObject = null;
  }
}

async function canvasToImageFile(canvas, name = "photo.jpg") {
  const blob = await new Promise((resolve, reject) => {
    canvas.toBlob(
      (result) => {
        if (result) resolve(result);
        else reject(new Error("Could not capture photo"));
      },
      "image/jpeg",
      0.92,
    );
  });
  return new File([blob], name, { type: "image/jpeg" });
}

function assignFileToInput(input, file) {
  if (!input || !file) return;
  try {
    const transfer = new DataTransfer();
    transfer.items.add(file);
    input.files = transfer.files;
  } catch (error) {
    console.warn("Could not assign file to input", error);
  }
}

function resetProofCameraUi() {
  stopProofCamera();
  proofCapturedFile = null;
  if (proofPhotoInput) proofPhotoInput.value = "";
  if (proofPreview) {
    proofPreview.src = "";
    proofPreview.classList.add("hidden");
  }
  if (proofCanvas) proofCanvas.classList.add("hidden");
  proofOpenCameraBtn?.classList.remove("hidden");
  proofShutterBtn?.classList.add("hidden");
  proofRetakeBtn?.classList.add("hidden");
  proofCameraStage?.classList.remove("is-live");
  if (proofCameraStatus) {
    proofCameraStatus.textContent = canUseGetUserMedia()
      ? "Open the camera for a quick proof shot, or use the photo library."
      : "Camera API unavailable — use the photo library (or system camera via file picker).";
  }
}

async function startProofCamera() {
  if (!canUseGetUserMedia()) {
    if (proofCameraStatus) {
      proofCameraStatus.textContent =
        "In-page camera blocked — opening the system camera / library.";
    }
    proofPhotoInput?.click();
    return;
  }
  try {
    stopProofCamera();
    proofCapturedFile = null;
    proofPreview?.classList.add("hidden");
    proofStream = await navigator.mediaDevices.getUserMedia({
      audio: false,
      video: {
        facingMode: { ideal: "environment" },
        width: { ideal: 1280 },
        height: { ideal: 960 },
      },
    });
    proofVideo.srcObject = proofStream;
    proofVideo.classList.remove("hidden");
    proofCameraStage?.classList.add("is-live");
    proofOpenCameraBtn?.classList.add("hidden");
    proofShutterBtn?.classList.remove("hidden");
    proofRetakeBtn?.classList.add("hidden");
    if (proofCameraStatus) {
      proofCameraStatus.textContent = "Aim at the finished work, then take a photo.";
    }
    await proofVideo.play().catch(() => {});
  } catch (error) {
    console.warn("getUserMedia failed", error);
    if (proofCameraStatus) {
      proofCameraStatus.textContent =
        "Could not open in-page camera — falling back to photo library.";
    }
    proofPhotoInput?.click();
  }
}

async function shutterProofCamera() {
  if (!proofVideo || !proofCanvas || !proofStream) return;
  const width = proofVideo.videoWidth || 1280;
  const height = proofVideo.videoHeight || 960;
  proofCanvas.width = width;
  proofCanvas.height = height;
  const ctx = proofCanvas.getContext("2d");
  if (!ctx) throw new Error("Could not capture frame");
  ctx.drawImage(proofVideo, 0, 0, width, height);
  const file = await canvasToImageFile(proofCanvas, `proof_${Date.now()}.jpg`);
  proofCapturedFile = file;
  assignFileToInput(proofPhotoInput, file);
  proofPreview.src = URL.createObjectURL(file);
  proofPreview.classList.remove("hidden");
  proofVideo.classList.add("hidden");
  stopProofCamera();
  proofShutterBtn?.classList.add("hidden");
  proofRetakeBtn?.classList.remove("hidden");
  proofOpenCameraBtn?.classList.add("hidden");
  proofCameraStage?.classList.add("is-live");
  if (proofCameraStatus) {
    proofCameraStatus.textContent = "Photo ready — retake if you want another shot.";
  }
}

function fillCompletePersonSelect() {
  const previous =
    completePersonSelect.value ||
    meSelect.value ||
    localStorage.getItem(ME_KEY) ||
    "";
  completePersonSelect.innerHTML = `<option value="">Choose a name…</option>`;
  for (const person of people) {
    const opt = document.createElement("option");
    opt.value = person.id;
    opt.textContent = person.displayName;
    completePersonSelect.append(opt);
  }
  if (previous && people.some((p) => p.id === previous)) {
    completePersonSelect.value = previous;
  }
}

async function openSharedCamera() {
  return new Promise((resolve) => {
    sharedCameraResolve = resolve;
    sharedPreview?.classList.add("hidden");
    sharedKeepBtn?.classList.add("hidden");
    sharedRetakeBtn?.classList.add("hidden");
    sharedShutterBtn?.classList.remove("hidden");
    sharedCameraStage?.classList.add("is-live");
    if (sharedCameraStatus) {
      sharedCameraStatus.textContent = "Starting camera…";
    }
    if (typeof cameraDialog.showModal === "function") {
      cameraDialog.showModal();
    }
    void (async () => {
      if (!canUseGetUserMedia()) {
        if (sharedCameraStatus) {
          sharedCameraStatus.textContent =
            "In-page camera unavailable on this browser.";
        }
        return;
      }
      try {
        stopSharedCamera();
        sharedStream = await navigator.mediaDevices.getUserMedia({
          audio: false,
          video: {
            facingMode: { ideal: "environment" },
            width: { ideal: 1280 },
            height: { ideal: 960 },
          },
        });
        sharedVideo.srcObject = sharedStream;
        sharedVideo.classList.remove("hidden");
        await sharedVideo.play().catch(() => {});
        if (sharedCameraStatus) {
          sharedCameraStatus.textContent = "Take a photo of the standard.";
        }
      } catch (error) {
        console.warn("Shared camera failed", error);
        if (sharedCameraStatus) {
          sharedCameraStatus.textContent =
            "Could not open camera. Use the file picker instead.";
        }
      }
    })();
  });
}

function closeSharedCamera(file) {
  stopSharedCamera();
  sharedPreview?.classList.add("hidden");
  sharedVideo?.classList.remove("hidden");
  sharedCameraStage?.classList.remove("is-live");
  const resolve = sharedCameraResolve;
  sharedCameraResolve = null;
  if (cameraDialog?.open) cameraDialog.close();
  resolve?.(file ?? null);
}

function resolveRecurrence(kind, interval, unit) {
  if (kind === "once") return {};
  if (kind === "daily") {
    return { recurrenceInterval: 1, recurrenceUnit: "day", cooldownDays: 1 };
  }
  const resolvedUnit = unit || DEFAULT_PERIODIC_UNIT;
  const fallbackInterval =
    resolvedUnit === "day"
      ? DEFAULT_DAYS_AFTER_INTERVAL
      : DEFAULT_PERIODIC_INTERVAL;
  const resolvedInterval =
    interval !== undefined && Number(interval) > 0
      ? Math.floor(Number(interval))
      : fallbackInterval;
  return {
    recurrenceInterval: resolvedInterval,
    recurrenceUnit: resolvedUnit,
    cooldownDays: resolvedInterval * (resolvedUnit === "week" ? 7 : 1),
  };
}

/**
 * UI kind → stored template kind + recurrence.
 * `days_after` is the explicit “every N days after done” path (periodic + day).
 * `periodic` in the UI means weekly cadence (default every 4 weeks).
 */
function resolveKindSelection(uiKind, interval, unit) {
  if (uiKind === "days_after") {
    const recurrence = resolveRecurrence(
      "periodic",
      interval || DEFAULT_DAYS_AFTER_INTERVAL,
      "day",
    );
    return { kind: "periodic", ...recurrence, uiKind: "days_after" };
  }
  if (uiKind === "periodic") {
    const recurrence = resolveRecurrence(
      "periodic",
      interval || DEFAULT_PERIODIC_INTERVAL,
      "week",
    );
    return { kind: "periodic", ...recurrence, uiKind: "periodic" };
  }
  const kind = uiKind || "once";
  return { kind, ...resolveRecurrence(kind, interval, unit), uiKind: kind };
}

/** Map a stored template back to the composer/edit select value. */
function uiKindFromStored(kind, interval, unit) {
  if (kind === "periodic" && (unit || DEFAULT_PERIODIC_UNIT) === "day") {
    return "days_after";
  }
  if (kind === "periodic") return "periodic";
  return kind || "once";
}

function formatRecurrenceLabel(kind, interval, unit) {
  if (kind === "once") return null;
  if (kind === "daily") return "Daily";
  const resolved = resolveRecurrence(kind, interval, unit);
  const n = resolved.recurrenceInterval ?? DEFAULT_PERIODIC_INTERVAL;
  const u = resolved.recurrenceUnit ?? DEFAULT_PERIODIC_UNIT;
  if (u === "week") return n === 1 ? "Every week" : `Every ${n} weeks`;
  return n === 1 ? "Every day after done" : `Every ${n} days after done`;
}

/** Drop null/undefined keys so PostgREST won’t reject unknown optional columns. */
function omitNullish(obj) {
  const out = {};
  for (const [key, value] of Object.entries(obj)) {
    if (value !== null && value !== undefined) out[key] = value;
  }
  return out;
}

function isMissingColumnError(error, column) {
  const message = String(error?.message || error || "");
  return (
    /PGRST204/i.test(message) ||
    (column
      ? new RegExp(`Could not find the '${column}' column`, "i").test(message)
      : /Could not find the '[^']+' column/i.test(message))
  );
}

function isMissingTableError(error, table) {
  const message = String(error?.message || error || "");
  const code = String(error?.code || "");
  if (code === "PGRST205" || code === "42P01") return true;
  if (/Could not find the table/i.test(message)) {
    if (!table) return true;
    return new RegExp(table, "i").test(message);
  }
  if (table && new RegExp(`relation ["']?public\\.${table}`, "i").test(message)) {
    return true;
  }
  return false;
}

/**
 * PATCH/POST helper: if PostgREST rejects an optional column (e.g. complete_by
 * not yet migrated), retry once without that key.
 */
async function supabaseWriteOmittingUnknownColumns(
  path,
  options,
  optionalColumns = ["complete_by"],
) {
  try {
    return await supabaseRequest(path, options);
  } catch (error) {
    const bodyRaw = options.body;
    if (typeof bodyRaw !== "string") throw error;
    let parsed;
    try {
      parsed = JSON.parse(bodyRaw);
    } catch {
      throw error;
    }
    const drop = optionalColumns.filter(
      (col) =>
        Object.prototype.hasOwnProperty.call(parsed, col) &&
        isMissingColumnError(error, col),
    );
    if (drop.length === 0) throw error;
    const next = { ...parsed };
    for (const col of drop) delete next[col];
    if (Object.keys(next).length === Object.keys(parsed).length) throw error;
    console.warn(
      `Supabase missing column(s) ${drop.join(", ")}; retrying without them. Run schema.sql alter for complete_by.`,
      error,
    );
    return supabaseRequest(path, {
      ...options,
      body: JSON.stringify(next),
    });
  }
}

function nextDueAt(completedAtIso, kind, interval, unit) {
  if (kind === "once") return undefined;
  const ms = Date.parse(completedAtIso);
  const base = Number.isNaN(ms) ? Date.now() : ms;
  if (kind === "daily") {
    const d = new Date(base);
    d.setUTCDate(d.getUTCDate() + 1);
    d.setUTCHours(0, 0, 0, 0);
    return d.toISOString();
  }
  const { cooldownDays } = resolveRecurrence(kind, interval, unit);
  return new Date(base + (cooldownDays ?? 28) * 86400000).toISOString();
}

function awardTimeIso(event) {
  return (
    event.assessedAt ??
    event.assessed_at ??
    event.completedAt ??
    event.completed_at
  );
}

/**
 * Current scoreboard = approved awards + signed adjustments since last weekly
 * reset (additive model). Completions are never deleted; history rows hold
 * closed-week totals.
 */
function computeScoreboard(
  peopleList,
  completionList,
  sinceIso = null,
  adjustmentList = [],
) {
  const sinceMs =
    sinceIso && !Number.isNaN(Date.parse(sinceIso))
      ? Date.parse(sinceIso)
      : null;
  const totals = new Map();
  for (const event of completionList) {
    const status = event.assessmentStatus ?? event.assessment_status;
    const personId = event.personId ?? event.person_id;
    if (status !== "approved" || !personId) continue;
    if (sinceMs != null) {
      const awarded = awardTimeIso(event);
      const awardedMs = awarded ? Date.parse(awarded) : NaN;
      if (Number.isNaN(awardedMs) || awardedMs < sinceMs) continue;
    }
    const add = Number(event.pointsAwarded ?? event.points_awarded ?? 0);
    totals.set(personId, (totals.get(personId) ?? 0) + add);
  }
  for (const adj of adjustmentList ?? []) {
    const personId = adj.personId ?? adj.person_id;
    if (!personId) continue;
    if (sinceMs != null) {
      const created = adj.createdAt ?? adj.created_at;
      const createdMs = created ? Date.parse(created) : NaN;
      if (Number.isNaN(createdMs) || createdMs < sinceMs) continue;
    }
    const delta = Number(adj.points ?? 0);
    if (!Number.isFinite(delta) || delta === 0) continue;
    totals.set(personId, (totals.get(personId) ?? 0) + delta);
  }
  return peopleList
    .map((person) => ({
      personId: person.id,
      displayName: person.displayName,
      role: person.role,
      points: totals.get(person.id) ?? 0,
    }))
    .sort(
      (a, b) =>
        b.points - a.points || a.displayName.localeCompare(b.displayName),
    );
}

function zonedParts(timeZone, date) {
  const dtf = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
  const raw = Object.fromEntries(
    dtf
      .formatToParts(date)
      .filter((p) => p.type !== "literal")
      .map((p) => [p.type, p.value]),
  );
  let hour = Number(raw.hour);
  if (hour === 24) hour = 0;
  return {
    year: Number(raw.year),
    month: Number(raw.month),
    day: Number(raw.day),
    hour,
    minute: Number(raw.minute),
    second: Number(raw.second),
    weekday: raw.weekday,
  };
}

function zonedLocalToUtcMs(timeZone, year, month, day, hour = 0, minute = 0, second = 0) {
  const utcGuess = Date.UTC(year, month - 1, day, hour, minute, second);
  const asLocal = zonedParts(timeZone, new Date(utcGuess));
  const asLocalUtc = Date.UTC(
    asLocal.year,
    asLocal.month - 1,
    asLocal.day,
    asLocal.hour,
    asLocal.minute,
    asLocal.second,
  );
  const wanted = Date.UTC(year, month - 1, day, hour, minute, second);
  return utcGuess + (wanted - asLocalUtc);
}

/** Most recent Monday 00:00 household TZ (<= now) — closes Sunday night. */
function currentWeekStartIso(timeZone = householdTimezone, now = new Date()) {
  const parts = zonedParts(timeZone, now);
  const weekdayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const dow = weekdayMap[parts.weekday] ?? 1;
  const daysSinceMonday = (dow + 6) % 7;
  const mondayUtc = Date.UTC(parts.year, parts.month - 1, parts.day);
  const mondayDate = new Date(mondayUtc - daysSinceMonday * 86400000);
  const y = mondayDate.getUTCFullYear();
  const m = mondayDate.getUTCMonth() + 1;
  const d = mondayDate.getUTCDate();
  return new Date(zonedLocalToUtcMs(timeZone, y, m, d, 0, 0, 0)).toISOString();
}

function periodLabelForWeekEnding(weekEndingIso, timeZone = householdTimezone) {
  const endMs = Date.parse(weekEndingIso);
  if (Number.isNaN(endMs)) return "Past week";
  const sunday = new Date(endMs - 86400000);
  const parts = zonedParts(timeZone, sunday);
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  return `Week ending ${parts.day} ${months[parts.month - 1]} ${parts.year}`;
}

function mapHistoryRows(rows) {
  return (rows ?? []).map((row) => ({
    id: row.id,
    weekEnding: row.weekEnding ?? row.week_ending,
    periodLabel: row.periodLabel ?? row.period_label ?? undefined,
    personId: row.personId ?? row.person_id,
    displayName: row.displayName ?? row.display_name,
    points: Number(row.points ?? 0),
    createdAt: row.createdAt ?? row.created_at,
  }));
}

function mapAdjustmentRows(rows) {
  return (rows ?? [])
    .map((row) => {
      const personId = row.personId ?? row.person_id;
      const points = Number(row.points ?? 0);
      if (!personId || !Number.isFinite(points) || points === 0) return null;
      const createdAt = row.createdAt ?? row.created_at ?? new Date().toISOString();
      const reasonRaw = row.reason;
      const reason =
        typeof reasonRaw === "string" && reasonRaw.trim()
          ? reasonRaw.trim()
          : undefined;
      const createdBy =
        row.createdByPersonId ?? row.created_by_person_id ?? undefined;
      return {
        id: row.id || newId("padj"),
        personId,
        points: Math.trunc(points),
        ...(reason ? { reason } : {}),
        createdAt,
        ...(createdBy ? { createdByPersonId: createdBy } : {}),
      };
    })
    .filter(Boolean)
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
}

function groupHistoryByWeek(rows) {
  const groups = new Map();
  for (const row of rows) {
    const key = `${row.weekEnding}::${row.periodLabel ?? ""}`;
    if (!groups.has(key)) {
      groups.set(key, {
        weekEnding: row.weekEnding,
        periodLabel: row.periodLabel || periodLabelForWeekEnding(row.weekEnding),
        rows: [],
      });
    }
    groups.get(key).rows.push(row);
  }
  return [...groups.values()]
    .map((g) => ({
      ...g,
      rows: g.rows.sort(
        (a, b) =>
          b.points - a.points || a.displayName.localeCompare(b.displayName),
      ),
    }))
    .sort((a, b) => Date.parse(b.weekEnding) - Date.parse(a.weekEnding));
}

function paintRecurrenceFields(uiKind, {
  intervalInput,
  unitInput,
  fieldsEl,
  labelEl,
  unitTextEl,
  hintEl,
  applyDefaultInterval = false,
} = {}) {
  const show = uiKind === "periodic" || uiKind === "days_after";
  fieldsEl?.classList.toggle("hidden", !show);
  if (!show) return;
  if (uiKind === "days_after") {
    if (unitInput) unitInput.value = "day";
    if (applyDefaultInterval && intervalInput) {
      intervalInput.value = String(DEFAULT_DAYS_AFTER_INTERVAL);
    }
    if (labelEl) labelEl.textContent = "Every";
    if (unitTextEl) unitTextEl.textContent = "days after done";
    if (hintEl) {
      hintEl.textContent =
        "Comes back N days after the last completion (cooldown).";
    }
  } else {
    if (unitInput) unitInput.value = "week";
    if (applyDefaultInterval && intervalInput) {
      intervalInput.value = String(DEFAULT_PERIODIC_INTERVAL);
    }
    if (labelEl) labelEl.textContent = "Every";
    if (unitTextEl) unitTextEl.textContent = "weeks";
    if (hintEl) {
      hintEl.textContent = "Default for weekly repeats is every 4 weeks.";
    }
  }
}

function syncComposerAdminUi({ applyDefaultInterval = false } = {}) {
  pointsFields.classList.remove("hidden");
  syncAccountUi();
  paintRecurrenceFields(kindInput.value, {
    intervalInput: recurrenceIntervalInput,
    unitInput: recurrenceUnitInput,
    fieldsEl: recurrenceFields,
    labelEl: recurrenceIntervalLabel,
    unitTextEl: recurrenceUnitText,
    hintEl: recurrenceHint,
    applyDefaultInterval,
  });
  if (editKindInput) {
    paintRecurrenceFields(editKindInput.value, {
      intervalInput: editRecurrenceIntervalInput,
      unitInput: editRecurrenceUnitInput,
      fieldsEl: editRecurrenceFields,
      labelEl: editRecurrenceIntervalLabel,
      unitTextEl: editRecurrenceUnitText,
      hintEl: editRecurrenceHint,
      applyDefaultInterval,
    });
  }
  syncCompleteByFields();
}

function supabaseConfigured() {
  return Boolean(CONFIG.supabaseUrl?.trim() && CONFIG.supabaseAnonKey?.trim());
}

function supabaseHeaders(extra = {}) {
  const key = CONFIG.supabaseAnonKey.trim();
  return {
    apikey: key,
    Authorization: `Bearer ${key}`,
    "Content-Type": "application/json",
    ...(session?.token ? { "x-chores-session": session.token } : {}),
    ...extra,
  };
}

async function supabaseRpc(fn, args = {}) {
  return supabaseRequest(`rpc/${fn}`, {
    method: "POST",
    body: JSON.stringify(args),
  });
}

function storagePublicUrl(path) {
  if (!path) return null;
  if (/^(https?:|data:)/i.test(path)) return path;
  if (!CONFIG.supabaseUrl) return path;
  const base = CONFIG.supabaseUrl.replace(/\/$/, "");
  return `${base}/storage/v1/object/public/${PHOTO_BUCKET}/${path.replace(/^\//, "")}`;
}

async function supabaseRequest(path, options = {}) {
  const url = new URL(path, `${CONFIG.supabaseUrl.replace(/\/$/, "")}/rest/v1/`);
  const response = await fetch(url, {
    ...options,
    headers: supabaseHeaders(options.headers),
  });
  if (response.status === 204) return null;
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message =
      data?.message ||
      data?.error_description ||
      data?.hint ||
      data?.error ||
      `Supabase ${response.status}`;
    const err = new Error(message);
    err.code = data?.code;
    err.status = response.status;
    throw err;
  }
  return data;
}

async function uploadPhoto(file, folder) {
  if (!file) return null;
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
  const path = `${folder}/${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}.${ext || "jpg"}`;
  const url = new URL(
    `storage/v1/object/${PHOTO_BUCKET}/${path}`,
    `${CONFIG.supabaseUrl.replace(/\/$/, "")}/`,
  );
  const key = CONFIG.supabaseAnonKey.trim();
  const response = await fetch(url, {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": file.type || "image/jpeg",
      "x-upsert": "true",
      ...(session?.token ? { "x-chores-session": session.token } : {}),
    },
    body: file,
  });
  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data?.message || `Photo upload failed (${response.status})`);
  }
  return path;
}

function rowToLegacyChore(row) {
  return {
    id: row.id,
    title: row.title,
    ...(row.description ? { description: row.description } : {}),
    ...(row.assignee ? { assignee: row.assignee } : {}),
    status: row.status,
    ...(row.due_date ? { dueDate: row.due_date } : {}),
    createdAt: row.created_at,
    ...(row.completed_at ? { completedAt: row.completed_at } : {}),
    mode: "legacy",
  };
}

function latestCompletionForInstance(instanceId, list = completions) {
  const matches = (list ?? []).filter((c) => {
    if ((c.instanceId ?? c.instance_id) !== instanceId) return false;
    // Sibling share awards are not the primary completion for the task card.
    const shareOf = c.shareOfCompletionId ?? c.share_of_completion_id;
    return !shareOf;
  });
  if (matches.length === 0) return null;
  matches.sort((a, b) => {
    const ta = Date.parse(a.completedAt ?? a.completed_at ?? "") || 0;
    const tb = Date.parse(b.completedAt ?? b.completed_at ?? "") || 0;
    return tb - ta;
  });
  return matches[0];
}

function instanceToView(row, template, completionList = completions) {
  const status = row.status;
  const openLike =
    status === "noticed" || status === "open" || status === "assigned";
  const steps = Array.isArray(template?.steps) ? template.steps : [];
  const kind = template?.kind || "once";
  const interval = template?.recurrence_interval ?? template?.recurrenceInterval;
  const unit = template?.recurrence_unit ?? template?.recurrenceUnit;
  const points = Number(
    template?.points ?? DEFAULT_TASK_POINTS,
  );
  const completion = latestCompletionForInstance(row.id, completionList);
  const assessmentStatus =
    completion?.assessmentStatus ?? completion?.assessment_status ?? null;
  const share = negotiationForInstance(row.id);
  const description =
    row.description || template?.description || undefined;
  return {
    id: row.id,
    title: row.title,
    ...(description ? { description } : {}),
    ...(row.assignee ? { assignee: row.assignee } : {}),
    status: openLike ? "open" : status === "waiting" ? "waiting" : "done",
    instanceStatus: status,
    ...(row.due_date ? { dueDate: row.due_date } : {}),
    ...(row.due_at ? { dueAt: row.due_at } : {}),
    ...(row.complete_by ? { completeBy: row.complete_by } : {}),
    createdAt: row.created_at,
    ...(row.completed_at ? { completedAt: row.completed_at } : {}),
    templateId: row.template_id ?? undefined,
    assigneePersonId: row.assignee_person_id ?? undefined,
    steps,
    referencePhotoPath: template?.reference_photo_path || undefined,
    kind,
    recurrenceInterval: interval,
    recurrenceUnit: unit,
    points,
    completionId: completion?.id,
    assessmentStatus,
    shareNegotiationId: share?.id,
    shareStatus: share?.status,
    shareDisagreeCount: share?.disagreeCount,
    shareParticipantCount: share?.participantCount,
    mode: "instance",
  };
}

/** Stable snapshot of list/scoreboard state for poll short-circuit + stale drops. */
function boardFingerprint(snapshot = null) {
  const c = snapshot?.chores ?? chores;
  const p = snapshot?.people ?? people;
  const scores = snapshot?.scoreRows ?? scoreRows;
  const history = snapshot?.pointsHistory ?? pointsHistory;
  const resetAt = snapshot?.lastPointsResetAt ?? lastPointsResetAt;
  return JSON.stringify({
    filter,
    backend,
    resetAt: resetAt ?? null,
    people: (p ?? []).map((row) => [
      row.id,
      row.displayName,
      row.role,
      row.pointsTarget ?? null,
      row.pocketMoneyAmount ?? 0,
      row.pocketMoneyOwed ?? 0,
      row.pocketMoneyLastCreditedWeek ?? null,
    ]),
    scores: (scores ?? []).map((row) => [row.personId, row.points]),
    history: (history ?? []).map((row) => [
      row.id,
      row.personId,
      row.points,
      row.weekEnding,
    ]),
    chores: (c ?? []).map((row) => [
      row.id,
      row.title,
      row.description ?? null,
      row.status,
      row.instanceStatus ?? null,
      row.assignee ?? null,
      row.assigneePersonId ?? null,
      row.points ?? null,
      row.kind ?? null,
      row.recurrenceInterval ?? null,
      row.recurrenceUnit ?? null,
      row.dueDate ?? null,
      row.dueAt ?? null,
      row.completeBy ?? null,
      row.assessmentStatus ?? null,
      row.completionId ?? null,
      row.shareNegotiationId ?? null,
      row.shareStatus ?? null,
      row.shareDisagreeCount ?? null,
      row.templateId ?? null,
      row.referencePhotoPath ?? null,
      JSON.stringify(row.steps ?? []),
    ]),
    shares: (shareNegotiations ?? []).map((n) => {
      const view = toShareNegotiationView(n);
      return view
        ? [
            view.id,
            view.status,
            view.disagreeCount,
            view.round,
            view.completionId,
          ]
        : [];
    }),
    shareAllocs: (shareAllocations ?? []).map((a) => {
      const view = toShareAllocationView(a);
      return view
        ? [view.id, view.negotiationId, view.personId, view.sharePercent, view.response]
        : [];
    }),
  });
}

async function listLegacySupabase(status) {
  let path = "chores?select=*&order=created_at.desc";
  if (
    status !== "all" &&
    status !== "scores" &&
    status !== "people" &&
    status !== "manage"
  ) {
    path += `&status=eq.${encodeURIComponent(status)}`;
  }
  const rows = await supabaseRequest(path);
  return (rows ?? []).map(rowToLegacyChore);
}

function isOpenLikeInstanceStatus(status) {
  return status === "noticed" || status === "open" || status === "assigned";
}

function isLiveInstanceStatus(status) {
  return isOpenLikeInstanceStatus(status) || status === "waiting";
}

/**
 * Daily miss rule: one open cycle per template. Also retire zombie
 * open/assigned/noticed rows superseded by a newer completion (leftover
 * assigned beds were killing the next day's waiting on every load).
 */
function pickDuplicateInstanceRetires(instanceRows) {
  const rows = instanceRows ?? [];
  const retireIds = new Set();

  // 1) Open cycles started at/before a later completion for the same template
  // are leftovers from an earlier day — retire them so waiting can survive.
  const latestDoneMsByTemplate = new Map();
  for (const row of rows) {
    if (row.status !== "done") continue;
    const templateId = row.template_id ?? row.templateId;
    if (!templateId) continue;
    const doneMs =
      Date.parse(
        row.completed_at ||
          row.completedAt ||
          row.created_at ||
          row.createdAt ||
          0,
      ) || 0;
    const prev = latestDoneMsByTemplate.get(templateId) || 0;
    if (doneMs > prev) latestDoneMsByTemplate.set(templateId, doneMs);
  }
  for (const row of rows) {
    if (!isOpenLikeInstanceStatus(row.status)) continue;
    const templateId = row.template_id ?? row.templateId;
    if (!templateId) continue;
    const latestDone = latestDoneMsByTemplate.get(templateId);
    if (latestDone == null) continue;
    const openMs = Date.parse(row.created_at || row.createdAt || 0) || 0;
    if (openMs <= latestDone) retireIds.add(row.id);
  }

  // 2) Classic one-live-cycle dedupe among remaining live rows.
  const byTemplate = new Map();
  for (const row of rows) {
    const templateId = row.template_id ?? row.templateId;
    if (!templateId || !isLiveInstanceStatus(row.status)) continue;
    if (retireIds.has(row.id)) continue;
    const list = byTemplate.get(templateId) || [];
    list.push(row);
    byTemplate.set(templateId, list);
  }
  for (const list of byTemplate.values()) {
    const openLike = list
      .filter((row) => isOpenLikeInstanceStatus(row.status))
      .sort((a, b) => {
        const aMs = Date.parse(a.created_at || a.createdAt || 0) || 0;
        const bMs = Date.parse(b.created_at || b.createdAt || 0) || 0;
        return bMs - aMs;
      });
    for (const extra of openLike.slice(1)) {
      retireIds.add(extra.id);
    }
    const keepOpen = openLike[0] || null;
    if (keepOpen) {
      for (const row of list) {
        if (row.status === "waiting") retireIds.add(row.id);
      }
    } else {
      const waiting = list
        .filter((row) => row.status === "waiting")
        .sort((a, b) => {
          const aMs = Date.parse(a.created_at || a.createdAt || 0) || 0;
          const bMs = Date.parse(b.created_at || b.createdAt || 0) || 0;
          return bMs - aMs;
        });
      for (const extra of waiting.slice(1)) {
        retireIds.add(extra.id);
      }
    }
  }
  return [...retireIds];
}

async function retireDuplicateTemplateInstancesRich(instanceRows) {
  const ids = pickDuplicateInstanceRetires(instanceRows);
  if (ids.length === 0) return false;
  await Promise.all(
    ids.map((id) =>
      supabaseRequest(`task_instances?id=eq.${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify({ status: "retired" }),
      }).catch((error) => {
        console.warn("Retire duplicate instance failed", id, error);
      }),
    ),
  );
  return true;
}

function retireDuplicateTemplateInstancesLocal(store) {
  const ids = new Set(
    pickDuplicateInstanceRetires(
      (store.instances ?? []).map((row) => ({
        id: row.id,
        template_id: row.templateId ?? row.template_id,
        status: row.status,
        created_at: row.createdAt ?? row.created_at,
        completed_at: row.completedAt ?? row.completed_at,
      })),
    ),
  );
  if (ids.size === 0) return { store, changed: false };
  const instances = store.instances.map((row) =>
    ids.has(row.id) ? { ...row, status: "retired" } : row,
  );
  return { store: { ...store, instances }, changed: true };
}

/**
 * Admin UI mode: leftover pending completions (stale PWA / older clients)
 * should still count on the weekly scoreboard. Idempotent.
 * Skip ids in skipCompletionIds (active share negotiations stay pending).
 */
function healPendingApprovalsInCompletions(
  completionRows,
  templateMap,
  skipCompletionIds = null,
) {
  if (!ADMIN_UI_MODE) {
    return { completions: completionRows ?? [], changed: false };
  }
  let changed = false;
  const completions = (completionRows ?? []).map((row) => {
    const status = row.assessment_status ?? row.assessmentStatus;
    const personId = row.person_id ?? row.personId;
    if (status !== "pending" || !personId) return row;
    if (skipCompletionIds?.has?.(row.id)) return row;
    // Sibling share awards should never be healed as primary full-point awards.
    if (row.share_of_completion_id || row.shareOfCompletionId) return row;
    const templateId = row.template_id ?? row.templateId;
    const template = templateId ? templateMap.get(templateId) : null;
    const award = Math.max(
      0,
      Math.floor(Number(template?.points ?? DEFAULT_TASK_POINTS)),
    );
    const completedAt = row.completed_at ?? row.completedAt;
    changed = true;
    if (row.assessment_status !== undefined || row.points_awarded !== undefined) {
      return {
        ...row,
        assessment_status: "approved",
        points_awarded: award,
        assessed_at: row.assessed_at ?? completedAt ?? new Date().toISOString(),
        assessed_by_person_id: row.assessed_by_person_id ?? personId,
      };
    }
    return {
      ...row,
      assessmentStatus: "approved",
      pointsAwarded: award,
      assessedAt: row.assessedAt ?? completedAt ?? new Date().toISOString(),
      assessedByPersonId: row.assessedByPersonId ?? personId,
    };
  });
  return { completions, changed };
}

async function healPendingApprovalsRich(
  completionRows,
  templateMap,
  skipCompletionIds = null,
) {
  const beforeById = new Map(
    (completionRows ?? []).map((row) => [row.id, row]),
  );
  const { completions, changed } = healPendingApprovalsInCompletions(
    completionRows,
    templateMap,
    skipCompletionIds,
  );
  if (!changed) return { completions: completionRows ?? [], changed: false };
  // Child devices show the healed totals; a parent device persists them.
  if (!canMaintainHousehold()) return { completions, changed: true };
  const now = new Date().toISOString();
  await Promise.all(
    completions
      .filter((row) => {
        const before = beforeById.get(row.id);
        const was =
          (before?.assessment_status ?? before?.assessmentStatus) === "pending";
        const nextStatus = row.assessment_status ?? row.assessmentStatus;
        return was && nextStatus === "approved";
      })
      .map((row) =>
        supabaseRequest(
          `completion_events?id=eq.${encodeURIComponent(row.id)}`,
          {
            method: "PATCH",
            headers: { Prefer: "return=minimal" },
            body: JSON.stringify({
              assessment_status: "approved",
              points_awarded:
                row.points_awarded ?? row.pointsAwarded ?? DEFAULT_TASK_POINTS,
              assessed_at:
                row.assessed_at ??
                row.assessedAt ??
                row.completed_at ??
                row.completedAt ??
                now,
              assessed_by_person_id:
                row.assessed_by_person_id ??
                row.assessedByPersonId ??
                row.person_id ??
                row.personId ??
                null,
            }),
          },
        ).catch((error) => {
          console.warn("Heal pending approval failed", row.id, error);
        }),
      ),
  );
  return { completions, changed: true };
}

/**
 * Active recurring templates with no live instance (e.g. Delete retired the
 * waiting row, or scheduleNext skipped) get a fresh open/waiting cycle.
 */
function planMissingRecurringCycles(instanceRows, templateMap) {
  const liveTemplates = new Set();
  const latestDoneByTemplate = new Map();
  for (const row of instanceRows ?? []) {
    const templateId = row.template_id ?? row.templateId;
    if (!templateId) continue;
    if (isLiveInstanceStatus(row.status)) liveTemplates.add(templateId);
    if (row.status !== "done") continue;
    const doneMs =
      Date.parse(row.completed_at || row.completedAt || row.created_at || 0) ||
      0;
    const prev = latestDoneByTemplate.get(templateId);
    if (!prev || doneMs > prev.ms) {
      latestDoneByTemplate.set(templateId, { ms: doneMs, row });
    }
  }
  const plans = [];
  const nowMs = Date.now();
  for (const [templateId, template] of templateMap.entries()) {
    if (!template || template.active === false) continue;
    const kind = template.kind || "once";
    if (kind === "once") continue;
    if (liveTemplates.has(templateId)) continue;
    const latest = latestDoneByTemplate.get(templateId);
    const completedAt =
      latest?.row?.completed_at ||
      latest?.row?.completedAt ||
      new Date().toISOString();
    const dueAt = nextDueAt(
      completedAt,
      kind,
      template.recurrence_interval ?? template.recurrenceInterval,
      template.recurrence_unit ?? template.recurrenceUnit,
    );
    const dueMs = dueAt ? Date.parse(dueAt) : nowMs;
    const status =
      !dueAt || Number.isNaN(dueMs) || dueMs <= nowMs ? "open" : "waiting";
    plans.push({
      templateId,
      template,
      dueAt: dueAt ?? null,
      status,
      completedAt,
    });
  }
  return plans;
}

async function ensureMissingRecurringCyclesRich(instanceRows, templateMap) {
  if (!canMaintainHousehold()) return false;
  const plans = planMissingRecurringCycles(instanceRows, templateMap);
  if (plans.length === 0) return false;
  const now = new Date().toISOString();
  await Promise.all(
    plans.map((plan) =>
      supabaseRequest("task_instances", {
        method: "POST",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify({
          id: newId("inst"),
          template_id: plan.templateId,
          title: plan.template.title,
          estimated_minutes: plan.template.estimated_minutes ?? 10,
          status: plan.status,
          assignee_person_id: null,
          assignee: null,
          opened_at: now,
          due_at: plan.dueAt,
          source: "schedule",
          created_at: now,
        }),
      }).catch((error) => {
        console.warn(
          "Ensure missing recurring cycle failed",
          plan.templateId,
          error,
        );
      }),
    ),
  );
  return true;
}

function ensureMissingRecurringCyclesLocal(store) {
  const templateMap = new Map(
    (store.templates ?? []).map((t) => [
      t.id,
      {
        ...t,
        active: t.active !== false,
        kind: t.kind ?? "once",
        recurrence_interval: t.recurrenceInterval ?? t.recurrence_interval,
        recurrence_unit: t.recurrenceUnit ?? t.recurrence_unit,
        estimated_minutes: t.estimatedMinutes ?? t.estimated_minutes,
      },
    ]),
  );
  const instanceRows = (store.instances ?? []).map((row) => ({
    id: row.id,
    template_id: row.templateId ?? row.template_id,
    status: row.status,
    created_at: row.createdAt ?? row.created_at,
    completed_at: row.completedAt ?? row.completed_at,
  }));
  const plans = planMissingRecurringCycles(instanceRows, templateMap);
  if (plans.length === 0) return { store, changed: false };
  const now = new Date().toISOString();
  const instances = [
    ...store.instances,
    ...plans.map((plan) => ({
      id: newId("inst"),
      templateId: plan.templateId,
      title: plan.template.title,
      status: plan.status,
      dueAt: plan.dueAt || undefined,
      openedAt: now,
      createdAt: now,
      source: "schedule",
      estimatedMinutes: plan.template.estimated_minutes ?? 10,
    })),
  ];
  return { store: { ...store, instances }, changed: true };
}

async function promoteDueWaitingRich(instanceRows) {
  const now = Date.now();
  const openTemplateIds = new Set(
    (instanceRows ?? [])
      .filter((row) => isOpenLikeInstanceStatus(row.status) && row.template_id)
      .map((row) => row.template_id),
  );
  const due = (instanceRows ?? []).filter((row) => {
    if (row.status !== "waiting" || !row.due_at) return false;
    if (row.template_id && openTemplateIds.has(row.template_id)) return false;
    const ms = Date.parse(row.due_at);
    return !Number.isNaN(ms) && ms <= now;
  });
  // One promote per template even if several waiting rows are due.
  const seenTemplates = new Set();
  const toPromote = [];
  for (const row of due) {
    const templateId = row.template_id || row.id;
    if (seenTemplates.has(templateId)) continue;
    seenTemplates.add(templateId);
    toPromote.push(row);
  }
  await Promise.all(
    toPromote.map((row) =>
      supabaseRequest(`task_instances?id=eq.${encodeURIComponent(row.id)}`, {
        method: "PATCH",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify({
          status: "open",
          opened_at: new Date().toISOString(),
          assignee_person_id: null,
          assignee: null,
          assigned_at: null,
        }),
      }).catch(() => null),
    ),
  );
  return toPromote.length > 0;
}

async function releaseExpiredClaimsRich(instanceRows) {
  const nowIso = new Date().toISOString();
  const now = Date.now();
  const due = (instanceRows ?? []).filter((row) => {
    if (row.status === "done" || row.status === "waiting" || row.status === "retired") {
      return false;
    }
    if (!row.complete_by) return false;
    const ms = Date.parse(row.complete_by);
    if (Number.isNaN(ms) || ms > now) return false;
    return row.status === "assigned" || Boolean(row.assignee || row.assignee_person_id);
  });
  await Promise.all(
    due.map((row) =>
      supabaseWriteOmittingUnknownColumns(
        `task_instances?id=eq.${encodeURIComponent(row.id)}&status=neq.done`,
        {
          method: "PATCH",
          headers: { Prefer: "return=minimal" },
          body: JSON.stringify({
            status: "open",
            assignee_person_id: null,
            assignee: null,
            assigned_at: null,
            complete_by: null,
            opened_at: nowIso,
          }),
        },
        ["complete_by"],
      ).catch(() => null),
    ),
  );
  await Promise.all(
    due.map((row) =>
      supabaseRequest(`chores?id=eq.${encodeURIComponent(row.id)}`, {
        method: "PATCH",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify({ assignee: null }),
      }).catch(() => null),
    ),
  );
  return due.length > 0;
}

async function fetchHouseholdMetaRich() {
  try {
    const rows = await supabaseRequest(
      `household_meta?id=eq.${encodeURIComponent(HOUSEHOLD_META_ID)}&select=*`,
    );
    const row = rows?.[0];
    if (!row) {
      return {
        id: HOUSEHOLD_META_ID,
        timezone: DEFAULT_HOUSEHOLD_TIMEZONE,
        last_points_reset_at: null,
      };
    }
    return row;
  } catch {
    // Schema not applied yet — skip weekly reset until James pastes SQL.
    return null;
  }
}

async function fetchPointsHistoryRich() {
  try {
    const rows = await supabaseRequest(
      "points_history?select=*&order=week_ending.desc",
    );
    return mapHistoryRows(rows);
  } catch {
    return [];
  }
}

async function fetchPointsAdjustmentsRich() {
  try {
    const rows = await supabaseRequest(
      "points_adjustments?select=*&order=created_at.desc",
    );
    return mapAdjustmentRows(rows);
  } catch (error) {
    if (isMissingTableError(error, "points_adjustments")) {
      console.warn(
        "points_adjustments missing — run supabase/points-adjustments.sql",
      );
      return [];
    }
    console.warn("points_adjustments fetch failed", error);
    return [];
  }
}

async function upsertPointsHistoryRich(historyRows) {
  if (!historyRows.length) return;
  const payload = historyRows.map((row) => ({
    id: row.id || newId("ph"),
    week_ending: row.weekEnding,
    period_label: row.periodLabel ?? null,
    person_id: row.personId,
    display_name: row.displayName,
    points: Math.max(0, Math.floor(Number(row.points) || 0)),
    created_at: row.createdAt || new Date().toISOString(),
  }));
  await supabaseRequest(
    "points_history?on_conflict=week_ending,person_id",
    {
      method: "POST",
      headers: { Prefer: "resolution=ignore-duplicates,return=minimal" },
      body: JSON.stringify(payload),
    },
  );
}

async function writeHouseholdMetaReset(nextLastResetAt, timezone) {
  const nowIso = new Date().toISOString();
  await supabaseRequest(
    `household_meta?id=eq.${encodeURIComponent(HOUSEHOLD_META_ID)}`,
    {
      method: "PATCH",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({
        last_points_reset_at: nextLastResetAt,
        timezone: timezone || DEFAULT_HOUSEHOLD_TIMEZONE,
        updated_at: nowIso,
      }),
    },
  ).catch(async () => {
    await supabaseRequest("household_meta", {
      method: "POST",
      headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
      body: JSON.stringify({
        id: HOUSEHOLD_META_ID,
        timezone: timezone || DEFAULT_HOUSEHOLD_TIMEZONE,
        last_points_reset_at: nextLastResetAt,
        updated_at: nowIso,
      }),
    });
  });
}

async function applyPocketMoneyCreditsRich(
  peopleList,
  closingPointsByPerson,
  weekEndingIso,
) {
  const credits = planPocketMoneyCredits(
    peopleList,
    closingPointsByPerson,
    weekEndingIso,
  );
  if (credits.length === 0) return peopleList;
  const updated = new Map();
  for (const credit of credits) {
    try {
      await supabaseRequest(
        `people?id=eq.${encodeURIComponent(credit.personId)}`,
        {
          method: "PATCH",
          headers: { Prefer: "return=minimal" },
          body: JSON.stringify({
            pocket_money_owed: credit.nextOwed,
            pocket_money_last_credited_week: weekEndingIso,
          }),
        },
      );
      updated.set(credit.personId, credit);
    } catch (error) {
      if (
        isMissingColumnError(error, "pocket_money_owed") ||
        isMissingColumnError(error, "pocket_money_amount") ||
        isMissingColumnError(error, "points_target") ||
        isMissingColumnError(error, "pocket_money_last_credited_week")
      ) {
        peoplePocketMoneyColumnsMissing = true;
        console.warn(
          "Pocket money columns missing — run supabase/pocket-money.sql",
          error,
        );
        return peopleList;
      }
      console.warn("Pocket money credit failed", credit.personId, error);
    }
  }
  if (updated.size === 0) return peopleList;
  return peopleList.map((person) => {
    const credit = updated.get(person.id);
    if (!credit) return person;
    return {
      ...person,
      pocketMoneyOwed: credit.nextOwed,
      pocketMoneyLastCreditedWeek: weekEndingIso,
    };
  });
}

/**
 * Idempotent Sunday-night rollover (client-side for Pages).
 * Snapshots current period totals into points_history, then advances
 * last_points_reset_at so the live board = awards since that cursor.
 * When a child meets their points target for the closed week, credits
 * their pocket_money_amount onto pocket_money_owed.
 */
async function maybeWeeklyPointsResetRich(
  peopleList,
  completionList,
  metaRow,
  adjustmentList = [],
) {
  if (!metaRow) {
    return { lastResetAt: null, history: pointsHistory, people: peopleList };
  }
  householdTimezone =
    (metaRow.timezone && String(metaRow.timezone).trim()) ||
    DEFAULT_HOUSEHOLD_TIMEZONE;
  const weekStartIso = currentWeekStartIso(householdTimezone);
  const lastReset = metaRow.last_points_reset_at ?? null;
  const periodLabel = periodLabelForWeekEnding(weekStartIso, householdTimezone);

  if (!canMaintainHousehold()) {
    // Child sessions cannot write history / pocket money: show this week's
    // board now and let the next parent load roll the week over.
    const lastMs = lastReset ? Date.parse(lastReset) : NaN;
    const behind = !lastReset || Number.isNaN(lastMs) || lastMs < Date.parse(weekStartIso);
    return {
      lastResetAt: behind ? weekStartIso : lastReset,
      history: await fetchPointsHistoryRich(),
      people: peopleList,
    };
  }

  if (!lastReset) {
    const thisWeek = new Map(
      computeScoreboard(
        peopleList,
        completionList,
        weekStartIso,
        adjustmentList,
      ).map((r) => [r.personId, r.points]),
    );
    const historyRows = computeScoreboard(
      peopleList,
      completionList,
      null,
      adjustmentList,
    )
      .map((row) => ({
        id: newId("ph"),
        weekEnding: weekStartIso,
        periodLabel: "Prior to weekly resets",
        personId: row.personId,
        displayName: row.displayName,
        points: Math.max(0, row.points - (thisWeek.get(row.personId) ?? 0)),
        createdAt: new Date().toISOString(),
      }))
      .filter((row) => row.points > 0);
    try {
      await upsertPointsHistoryRich(historyRows);
      await writeHouseholdMetaReset(weekStartIso, householdTimezone);
    } catch (error) {
      console.warn("Weekly points seed skipped", error);
      return {
        lastResetAt: null,
        history: await fetchPointsHistoryRich(),
        people: peopleList,
      };
    }
    return {
      lastResetAt: weekStartIso,
      history: await fetchPointsHistoryRich(),
      people: peopleList,
    };
  }

  const lastMs = Date.parse(lastReset);
  const weekMs = Date.parse(weekStartIso);
  if (Number.isNaN(lastMs) || Number.isNaN(weekMs) || lastMs >= weekMs) {
    return {
      lastResetAt: lastReset,
      history: await fetchPointsHistoryRich(),
      people: peopleList,
    };
  }

  const sinceWeek = new Map(
    computeScoreboard(
      peopleList,
      completionList,
      weekStartIso,
      adjustmentList,
    ).map((r) => [r.personId, r.points]),
  );
  const closingRows = computeScoreboard(
    peopleList,
    completionList,
    lastReset,
    adjustmentList,
  );
  const closingPoints = new Map(
    closingRows.map((row) => [
      row.personId,
      Math.max(0, row.points - (sinceWeek.get(row.personId) ?? 0)),
    ]),
  );
  const historyRows = closingRows
    .map((row) => ({
      id: newId("ph"),
      weekEnding: weekStartIso,
      periodLabel,
      personId: row.personId,
      displayName: row.displayName,
      points: closingPoints.get(row.personId) ?? 0,
      createdAt: new Date().toISOString(),
    }))
    .filter((row) => row.points > 0);

  let nextPeople = peopleList;
  try {
    nextPeople = await applyPocketMoneyCreditsRich(
      peopleList,
      closingPoints,
      weekStartIso,
    );
    await upsertPointsHistoryRich(historyRows);
    await writeHouseholdMetaReset(weekStartIso, householdTimezone);
  } catch (error) {
    console.warn("Weekly points reset skipped", error);
    return {
      lastResetAt: lastReset,
      history: await fetchPointsHistoryRich(),
      people: nextPeople,
    };
  }
  return {
    lastResetAt: weekStartIso,
    history: await fetchPointsHistoryRich(),
    people: nextPeople,
  };
}

/**
 * Heal rows where Mark done wrote completed_at but status stayed open/assigned
 * (leaves ghosts on the open list and confuses the scoreboard UX).
 */
async function healCompletedStillOpenRich(instanceRows) {
  const broken = (instanceRows ?? []).filter((row) => {
    const status = row.status;
    return (
      row.completed_at &&
      (status === "open" || status === "assigned" || status === "noticed")
    );
  });
  if (broken.length === 0) return false;
  await Promise.all(
    broken.map((row) =>
      supabaseRequest(`task_instances?id=eq.${encodeURIComponent(row.id)}`, {
        method: "PATCH",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify({ status: "done" }),
      }).catch((error) => {
        console.warn("Heal completed-still-open failed", row.id, error);
      }),
    ),
  );
  return true;
}

/**
 * Retire leftover Puppeteer/agent edit-persist demos so they leave the open list.
 * Safe: only matches known junk title pattern; never touches real household titles.
 */
async function retireAgentTestJunkRich(instanceRows) {
  if (!canMaintainHousehold()) return false;
  const junk = (instanceRows ?? []).filter((row) => {
    const status = row.status;
    return (
      isAgentTestJunkTitle(row.title) &&
      (status === "open" || status === "assigned" || status === "noticed")
    );
  });
  if (junk.length === 0) return false;
  await Promise.all(
    junk.map((row) =>
      supabaseRequest(`task_instances?id=eq.${encodeURIComponent(row.id)}`, {
        method: "PATCH",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify({ status: "retired" }),
      }).catch((error) => {
        console.warn("Retire agent-test junk failed", row.id, error);
      }),
    ),
  );
  return true;
}

function healCompletedStillOpenLocal(store) {
  let changed = false;
  const instances = store.instances.map((row) => {
    if (!(row.completedAt || row.completed_at)) return row;
    const status = row.status;
    if (status !== "open" && status !== "assigned" && status !== "noticed") {
      return row;
    }
    changed = true;
    return { ...row, status: "done" };
  });
  return { store: changed ? { ...store, instances } : store, changed };
}

function retireAgentTestJunkLocal(store) {
  let changed = false;
  const instances = store.instances.map((row) => {
    const status = row.status;
    if (
      !isAgentTestJunkTitle(row.title) ||
      (status !== "open" && status !== "assigned" && status !== "noticed")
    ) {
      return row;
    }
    changed = true;
    return { ...row, status: "retired" };
  });
  return { store: changed ? { ...store, instances } : store, changed };
}

/**
 * Fetch rich board without mutating globals — caller applies only if loadEpoch
 * still matches (drops in-flight poll results that would overwrite a newer save).
 */
async function fetchShareBoardRich() {
  try {
    const [negotiationRows, allocationRows] = await Promise.all([
      supabaseRequest("share_negotiations?select=*&order=updated_at.desc"),
      supabaseRequest("share_allocations?select=*&order=created_at.asc"),
    ]);
    shareTablesMissing = false;
    return {
      negotiations: (negotiationRows ?? [])
        .map((row) => toShareNegotiationView(row))
        .filter(Boolean),
      allocations: (allocationRows ?? [])
        .map((row) => toShareAllocationView(row))
        .filter(Boolean),
    };
  } catch (error) {
    if (
      isMissingTableError(error, "share_negotiations") ||
      isMissingTableError(error, "share_allocations")
    ) {
      shareTablesMissing = true;
      return { negotiations: [], allocations: [] };
    }
    throw error;
  }
}

async function fetchRichBoard(status) {
  const [
    instanceRows,
    templateRows,
    peopleRows,
    completionRows,
    metaRow,
    nextAdjustments,
    shareBoard,
  ] = await Promise.all([
    supabaseRequest("task_instances?select=*&order=created_at.desc"),
    supabaseRequest("task_templates?select=*&order=created_at.desc"),
    supabaseRequest("people?select=*&order=display_name.asc"),
    supabaseRequest("completion_events?select=*&order=completed_at.desc"),
    fetchHouseholdMetaRich(),
    fetchPointsAdjustmentsRich(),
    fetchShareBoardRich(),
  ]);
  // RLS returns no rows (not an error) once the session is gone; the signed-in
  // person is always in people, so an empty list means signed out.
  if (accountsEnabled && (peopleRows ?? []).length === 0) {
    if (await handleSessionLost()) throw new Error("Signed out — sign in again.");
  }
  shareNegotiations = shareBoard.negotiations;
  shareAllocations = shareBoard.allocations;
  let nextPeople = (peopleRows ?? [])
    .map((row) => toPersonView(row))
    .filter(Boolean);
  const nextTemplates = new Map(
    (templateRows ?? []).map((row) => [row.id, row]),
  );
  const skipSharedPendingIds = new Set(
    (shareNegotiations ?? [])
      .filter((n) => n.status === "pending_agreement")
      .map((n) => n.completionId)
      .filter(Boolean),
  );
  const pendingHeal = await healPendingApprovalsRich(
    completionRows ?? [],
    nextTemplates,
    skipSharedPendingIds,
  );
  const boardCompletions = pendingHeal.completions;

  const reset = await maybeWeeklyPointsResetRich(
    nextPeople,
    boardCompletions,
    metaRow,
    nextAdjustments,
  );
  nextPeople = reset.people ?? nextPeople;
  const nextScoreRows = computeScoreboard(
    nextPeople,
    boardCompletions,
    reset.lastResetAt,
    nextAdjustments,
  );

  let rows = instanceRows;
  const healedDone = await healCompletedStillOpenRich(instanceRows);
  const retiredJunk = await retireAgentTestJunkRich(instanceRows);
  const retiredDupes = await retireDuplicateTemplateInstancesRich(instanceRows);
  const afterDedupe =
    healedDone || retiredJunk || retiredDupes
      ? await supabaseRequest("task_instances?select=*&order=created_at.desc")
      : instanceRows;
  const ensured = await ensureMissingRecurringCyclesRich(
    afterDedupe,
    nextTemplates,
  );
  const afterEnsure = ensured
    ? await supabaseRequest("task_instances?select=*&order=created_at.desc")
    : afterDedupe;
  const promoted = await promoteDueWaitingRich(afterEnsure);
  const released = await releaseExpiredClaimsRich(afterEnsure);
  if (
    healedDone ||
    retiredJunk ||
    retiredDupes ||
    ensured ||
    promoted ||
    released
  ) {
    rows = await supabaseRequest(
      "task_instances?select=*&order=created_at.desc",
    );
  } else {
    rows = afterEnsure;
  }

  return {
    people: nextPeople,
    templatesById: nextTemplates,
    completions: boardCompletions,
    pointsAdjustments: nextAdjustments,
    scoreRows: nextScoreRows,
    pointsHistory: reset.history,
    lastPointsResetAt: reset.lastResetAt,
    chores: finalizeRichViews(
      rows,
      status,
      nextTemplates,
      boardCompletions,
    ),
  };
}

async function listRichSupabase(status) {
  const board = await fetchRichBoard(status);
  people = board.people;
  templatesById = board.templatesById;
  completions = board.completions;
  pointsAdjustments = board.pointsAdjustments;
  scoreRows = board.scoreRows;
  pointsHistory = board.pointsHistory;
  lastPointsResetAt = board.lastPointsResetAt;
  return board.chores;
}

function finalizeRichViews(
  instanceRows,
  status,
  templateMap = templatesById,
  completionList = completions,
) {
  const views = (instanceRows ?? []).map((row) =>
    instanceToView(
      row,
      row.template_id ? templateMap.get(row.template_id) : null,
      completionList,
    ),
  );
  if (status === "scores" || status === "all") return views;
  if (status === "done") {
    return views.filter(
      (c) => c.status === "done" || c.instanceStatus === "done",
    );
  }
  return views.filter(
    (c) =>
      !isAgentTestJunkTitle(c.title) &&
      !c.completedAt &&
      (c.instanceStatus === "noticed" ||
        c.instanceStatus === "open" ||
        c.instanceStatus === "assigned"),
  );
}

async function findOrCreatePerson(name, role = "child") {
  const trimmed = name.trim();
  if (!trimmed) return null;
  const existing = people.find(
    (p) => p.displayName.toLowerCase() === trimmed.toLowerCase(),
  );
  if (existing) return existing;
  if (backend === "supabase-rich") {
    const id = newId("person");
    const color = pickDefaultPersonColor(people);
    // Omit color when people.color not yet migrated (PR #20 SQL paste).
    const rows = await supabaseWriteOmittingUnknownColumns(
      "people",
      {
        method: "POST",
        headers: { Prefer: "return=representation" },
        body: JSON.stringify({
          id,
          display_name: trimmed,
          role: role || "child",
          color,
          active: true,
          created_at: new Date().toISOString(),
        }),
      },
      ["color"],
    );
    const person = toPersonView(rows[0] ?? { id, display_name: trimmed, role, color });
    people = [...people, person].sort((a, b) =>
      a.displayName.localeCompare(b.displayName),
    );
    return person;
  }
  const person = {
    id: newId("person"),
    displayName: trimmed,
    role: role || "child",
    color: pickDefaultPersonColor(people),
  };
  people = [...people, person];
  return person;
}

async function addRichSupabase(input) {
  const now = new Date().toISOString();
  const person = input.assignee
    ? await findOrCreatePerson(input.assignee)
    : null;
  let referencePath = null;
  if (input.referenceFile) {
    referencePath = await uploadPhoto(input.referenceFile, "reference");
  } else if (input.referencePhotoPath) {
    // Duplicate / copy: reuse the source template's reference object.
    referencePath = input.referencePhotoPath;
  }
  const kind = input.kind || "once";
  const recurrence = resolveRecurrence(
    kind,
    input.recurrenceInterval,
    input.recurrenceUnit,
  );
  const points =
    input.points !== undefined
      ? Math.max(0, Math.floor(Number(input.points)))
      : DEFAULT_TASK_POINTS;
  const description = input.description?.trim() || null;
  const templateId = newId("tmpl");
  const instanceId = newId("inst");
  const templateBody = omitNullish({
    id: templateId,
    title: input.title.trim(),
    description,
    kind,
    cooldown_days: recurrence.cooldownDays ?? null,
    recurrence_interval: recurrence.recurrenceInterval ?? null,
    recurrence_unit: recurrence.recurrenceUnit ?? null,
    points,
    estimated_minutes: 10,
    effort_weight: 1,
    steps: input.steps ?? [],
    reference_photo_path: referencePath,
    default_assignee_person_id: person?.id ?? null,
    created_from: "manual",
    active: true,
    created_at: now,
  });
  await supabaseRequest("task_templates", {
    method: "POST",
    headers: { Prefer: "return=minimal" },
    body: JSON.stringify(templateBody),
  });
  // Never send complete_by: null — live DBs that have not applied the
  // additive alter reject unknown columns (PGRST204) and Add appears broken.
  const instanceBody = omitNullish({
    id: instanceId,
    template_id: templateId,
    title: input.title.trim(),
    description,
    estimated_minutes: 10,
    status: person ? "assigned" : "open",
    assignee_person_id: person?.id ?? null,
    assignee: person?.displayName ?? null,
    opened_at: now,
    assigned_at: person ? now : null,
    due_date: input.dueDate || null,
    complete_by: person && input.completeBy ? input.completeBy : undefined,
    source: "manual",
    created_at: now,
  });
  let rows;
  try {
    rows = await supabaseWriteOmittingUnknownColumns(
      "task_instances",
      {
        method: "POST",
        headers: { Prefer: "return=representation" },
        body: JSON.stringify(instanceBody),
      },
      ["complete_by"],
    );
  } catch (error) {
    await supabaseRequest(
      `task_templates?id=eq.${encodeURIComponent(templateId)}`,
      { method: "DELETE", headers: { Prefer: "return=minimal" } },
    ).catch(() => null);
    throw error;
  }
  if (!rows?.length) {
    throw new Error("Task was not created — empty response from Supabase.");
  }
  try {
    await supabaseRequest("chores", {
      method: "POST",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify(
        omitNullish({
          id: instanceId,
          title: input.title.trim(),
          description,
          assignee: person?.displayName ?? null,
          status: "open",
          due_date: input.dueDate || null,
          created_at: now,
          completed_at: null,
        }),
      ),
    });
  } catch {
    /* legacy mirror optional */
  }
  templatesById.set(templateId, {
    id: templateId,
    title: input.title.trim(),
    description,
    kind,
    steps: input.steps ?? [],
    reference_photo_path: referencePath,
    recurrence_interval: recurrence.recurrenceInterval,
    recurrence_unit: recurrence.recurrenceUnit,
    points,
  });
  return instanceToView(rows[0], templatesById.get(templateId));
}

async function updateRichTask(chore, input) {
  if (chore.mode !== "instance") {
    throw new Error("Edit needs the rich task model.");
  }
  const now = new Date().toISOString();
  const kind = input.kind || "once";
  const recurrence = resolveRecurrence(
    kind,
    input.recurrenceInterval,
    input.recurrenceUnit,
  );
  const points = Math.max(
    0,
    Math.floor(Number(input.points ?? DEFAULT_TASK_POINTS)),
  );
  const title = input.title.trim();
  const description = input.description?.trim() || null;
  const steps = input.steps ?? [];
  let person = null;
  if (input.assignee?.trim()) {
    person = await findOrCreatePerson(input.assignee.trim());
  }
  let referencePath =
    chore.referencePhotoPath ||
    templatesById.get(chore.templateId)?.reference_photo_path ||
    null;
  if (input.referenceFile) {
    referencePath = await uploadPhoto(input.referenceFile, "reference");
  }

  if (chore.templateId) {
    await supabaseRequest(
      `task_templates?id=eq.${encodeURIComponent(chore.templateId)}`,
      {
        method: "PATCH",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify({
          title,
          description,
          kind,
          cooldown_days: recurrence.cooldownDays ?? null,
          recurrence_interval: recurrence.recurrenceInterval ?? null,
          recurrence_unit: recurrence.recurrenceUnit ?? null,
          points,
          steps,
          reference_photo_path: referencePath,
          default_assignee_person_id: person?.id ?? null,
        }),
      },
    );
    const prev = templatesById.get(chore.templateId) || { id: chore.templateId };
    templatesById.set(chore.templateId, {
      ...prev,
      title,
      description,
      kind,
      recurrence_interval: recurrence.recurrenceInterval,
      recurrence_unit: recurrence.recurrenceUnit,
      cooldown_days: recurrence.cooldownDays,
      points,
      steps,
      reference_photo_path: referencePath,
    });
  }

  const openLike =
    chore.instanceStatus === "noticed" ||
    chore.instanceStatus === "open" ||
    chore.instanceStatus === "assigned" ||
    chore.status === "open";
  const instancePatch = {
    title,
    description,
    due_date: input.dueDate || null,
  };
  if (openLike) {
    if (person) {
      instancePatch.status = "assigned";
      instancePatch.assignee_person_id = person.id;
      instancePatch.assignee = person.displayName;
      instancePatch.assigned_at = now;
      // Only send complete_by when set — avoids PGRST204 on unmigrated DBs.
      if (input.completeBy) instancePatch.complete_by = input.completeBy;
    } else {
      instancePatch.status =
        chore.instanceStatus === "noticed" ? "noticed" : "open";
      instancePatch.assignee_person_id = null;
      instancePatch.assignee = null;
      instancePatch.assigned_at = null;
      if (chore.completeBy || chore.complete_by) {
        instancePatch.complete_by = null;
      }
    }
  }

  const rows = await supabaseWriteOmittingUnknownColumns(
    `task_instances?id=eq.${encodeURIComponent(chore.id)}`,
    {
      method: "PATCH",
      headers: { Prefer: "return=representation" },
      body: JSON.stringify(instancePatch),
    },
    ["complete_by"],
  );
  if (!rows?.length) throw new Error(`No task with id ${chore.id}`);

  try {
    await supabaseRequest(`chores?id=eq.${encodeURIComponent(chore.id)}`, {
      method: "PATCH",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({
        title,
        description,
        assignee: person?.displayName ?? null,
        due_date: input.dueDate || null,
      }),
    });
  } catch {
    /* optional mirror */
  }

  return instanceToView(
    rows[0],
    chore.templateId ? templatesById.get(chore.templateId) : null,
  );
}

async function updatePersonRole(personId, role) {
  if (!["parent", "child", "other"].includes(role)) {
    throw new Error("Role must be parent, child, or other.");
  }
  if (backend === "supabase-rich") {
    await supabaseRequest(`people?id=eq.${encodeURIComponent(personId)}`, {
      method: "PATCH",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({ role }),
    });
    people = people
      .map((p) => (p.id === personId ? { ...p, role } : p))
      .sort((a, b) => a.displayName.localeCompare(b.displayName));
    scoreRows = computeScoreboard(
      people,
      completions,
      lastPointsResetAt,
      pointsAdjustments,
    );
    return;
  }
  if (backend === "local") {
    const store = loadLocalV2();
    const index = store.people.findIndex((p) => p.id === personId);
    if (index < 0) throw new Error("Person not found");
    store.people[index] = { ...store.people[index], role };
    saveLocalV2(store);
    people = store.people.map((p) => toPersonView(p)).filter(Boolean);
    const since =
      store.householdMeta?.lastPointsResetAt ?? lastPointsResetAt;
    pointsAdjustments = mapAdjustmentRows(store.pointsAdjustments ?? []);
    scoreRows = computeScoreboard(
      people,
      store.completions,
      since,
      pointsAdjustments,
    );
    return;
  }
  throw new Error("Managing people needs rich Supabase or local mode.");
}

/**
 * Save a child’s weekly points target and pocket-money reward amount (£).
 */
async function updateChildPocketSettings(personId, pointsTargetRaw, amountRaw) {
  if (!ADMIN_UI_MODE && !isAdmin()) {
    throw new Error("Admin mode required to set pocket money.");
  }
  const person = people.find((p) => p.id === personId);
  if (!person) throw new Error("Choose a child first.");
  if (person.role !== "child") {
    throw new Error("Points targets and pocket money are for children.");
  }
  const pointsTarget = parseNonNegInt(pointsTargetRaw);
  if (pointsTargetRaw !== "" && pointsTargetRaw != null && pointsTarget === null) {
    throw new Error("Points target must be zero or a positive whole number.");
  }
  const pocketMoneyAmount = parseMoneyAmount(amountRaw);
  if (
    amountRaw !== "" &&
    amountRaw != null &&
    (!Number.isFinite(Number(amountRaw)) || Number(amountRaw) < 0)
  ) {
    throw new Error("Pocket money must be £0 or more.");
  }
  if (pocketMoneyAmount > 9999.99) {
    throw new Error("Pocket money amount must be £9999.99 or less.");
  }

  const patch = {
    points_target: pointsTarget,
    pocket_money_amount: pocketMoneyAmount,
  };

  if (backend === "supabase-rich") {
    try {
      await supabaseRequest(`people?id=eq.${encodeURIComponent(personId)}`, {
        method: "PATCH",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify(patch),
      });
      peoplePocketMoneyColumnsMissing = false;
    } catch (error) {
      if (
        isMissingColumnError(error, "points_target") ||
        isMissingColumnError(error, "pocket_money_amount") ||
        isMissingColumnError(error, "pocket_money_owed")
      ) {
        peoplePocketMoneyColumnsMissing = true;
        throw new Error(
          "Pocket money needs Supabase columns — run supabase/pocket-money.sql.",
        );
      }
      throw error;
    }
    people = people
      .map((p) =>
        p.id === personId
          ? {
              ...p,
              pointsTarget,
              pocketMoneyAmount,
            }
          : p,
      )
      .sort((a, b) => a.displayName.localeCompare(b.displayName));
    return;
  }

  if (backend === "local") {
    const store = loadLocalV2();
    const index = store.people.findIndex((p) => p.id === personId);
    if (index < 0) throw new Error("Person not found");
    store.people[index] = {
      ...store.people[index],
      pointsTarget,
      pocketMoneyAmount,
      points_target: pointsTarget,
      pocket_money_amount: pocketMoneyAmount,
    };
    saveLocalV2(store);
    people = store.people.map((p) => toPersonView(p)).filter(Boolean);
    return;
  }

  throw new Error("Saving pocket money needs rich Supabase or local mode.");
}

/** Reset a child’s running pocket-money tally to £0 after paying them. */
async function markPocketMoneyPaid(personId) {
  if (!ADMIN_UI_MODE && !isAdmin()) {
    throw new Error("Admin mode required to mark pocket money paid.");
  }
  const person = people.find((p) => p.id === personId);
  if (!person) throw new Error("Choose a child first.");
  if (person.role !== "child") {
    throw new Error("Pocket money paid is for children.");
  }

  if (backend === "supabase-rich") {
    try {
      await supabaseRequest(`people?id=eq.${encodeURIComponent(personId)}`, {
        method: "PATCH",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify({ pocket_money_owed: 0 }),
      });
      peoplePocketMoneyColumnsMissing = false;
    } catch (error) {
      if (isMissingColumnError(error, "pocket_money_owed")) {
        peoplePocketMoneyColumnsMissing = true;
        throw new Error(
          "Pocket money needs Supabase columns — run supabase/pocket-money.sql.",
        );
      }
      throw error;
    }
    people = people
      .map((p) => (p.id === personId ? { ...p, pocketMoneyOwed: 0 } : p))
      .sort((a, b) => a.displayName.localeCompare(b.displayName));
    return;
  }

  if (backend === "local") {
    const store = loadLocalV2();
    const index = store.people.findIndex((p) => p.id === personId);
    if (index < 0) throw new Error("Person not found");
    store.people[index] = {
      ...store.people[index],
      pocketMoneyOwed: 0,
      pocket_money_owed: 0,
    };
    saveLocalV2(store);
    people = store.people.map((p) => toPersonView(p)).filter(Boolean);
    return;
  }

  throw new Error("Marking paid needs rich Supabase or local mode.");
}

/**
 * Admin correction: signed delta (positive add / negative remove).
 * Persists to points_adjustments so the weekly scoreboard includes it.
 */
async function addPointsAdjustment(personId, signedPoints, reasonRaw = "") {
  if (!ADMIN_UI_MODE && !isAdmin()) {
    throw new Error("Admin mode required to adjust points.");
  }
  const person = people.find((p) => p.id === personId);
  if (!person) throw new Error("Choose a person to adjust.");
  const delta = Math.trunc(Number(signedPoints));
  if (!Number.isFinite(delta) || delta === 0) {
    throw new Error("Enter a non-zero points amount.");
  }
  if (Math.abs(delta) > 9999) {
    throw new Error("Adjustment must be between −9999 and 9999.");
  }
  const reason =
    typeof reasonRaw === "string" && reasonRaw.trim()
      ? reasonRaw.trim().slice(0, 200)
      : undefined;
  const createdBy = currentPerson()?.id ?? null;
  const now = new Date().toISOString();
  const row = {
    id: newId("padj"),
    personId,
    points: delta,
    ...(reason ? { reason } : {}),
    createdAt: now,
    ...(createdBy ? { createdByPersonId: createdBy } : {}),
  };

  if (backend === "supabase-rich") {
    try {
      await supabaseRequest("points_adjustments", {
        method: "POST",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify({
          id: row.id,
          person_id: personId,
          points: delta,
          reason: reason ?? null,
          created_at: now,
          created_by_person_id: createdBy,
        }),
      });
    } catch (error) {
      if (isMissingTableError(error, "points_adjustments")) {
        throw new Error(
          "Points adjustments need the points_adjustments table — run supabase/points-adjustments.sql.",
        );
      }
      throw error;
    }
    pointsAdjustments = [row, ...pointsAdjustments.filter((a) => a.id !== row.id)];
    scoreRows = computeScoreboard(
      people,
      completions,
      lastPointsResetAt,
      pointsAdjustments,
    );
    return row;
  }

  if (backend === "local") {
    const store = loadLocalV2();
    const nextAdj = mapAdjustmentRows([
      row,
      ...(store.pointsAdjustments ?? []),
    ]);
    const next = { ...store, pointsAdjustments: nextAdj };
    saveLocalV2(next);
    pointsAdjustments = nextAdj;
    lastPointsResetAt = next.householdMeta?.lastPointsResetAt ?? lastPointsResetAt;
    scoreRows = computeScoreboard(
      people,
      next.completions,
      lastPointsResetAt,
      pointsAdjustments,
    );
    return row;
  }

  throw new Error("Adjusting points needs rich Supabase or local mode.");
}

/**
 * Persist a person colour. Always updates local people + I-am tint.
 * When people.color is missing, keeps a device override and returns needsSql.
 * @returns {Promise<{ persisted: boolean, needsSql?: boolean }>}
 */
async function updatePersonColor(personId, colorRaw) {
  const color = normalizePersonColor(colorRaw);
  if (!color) throw new Error("Colour must be a hex value like #3d8b6e.");

  const applyLocal = () => {
    people = people
      .map((p) => (p.id === personId ? { ...p, color } : p))
      .sort((a, b) => a.displayName.localeCompare(b.displayName));
    syncIdentityBackground();
  };

  if (backend === "supabase-rich") {
    if (peopleColorColumnMissing) {
      saveColorOverride(personId, color);
      applyLocal();
      return { persisted: false, needsSql: true };
    }
    try {
      await supabaseRequest(`people?id=eq.${encodeURIComponent(personId)}`, {
        method: "PATCH",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify({ color }),
      });
      peopleColorColumnMissing = false;
      clearColorOverride(personId);
      applyLocal();
      return { persisted: true };
    } catch (error) {
      if (isMissingColumnError(error, "color")) {
        peopleColorColumnMissing = true;
        saveColorOverride(personId, color);
        applyLocal();
        return { persisted: false, needsSql: true };
      }
      throw error;
    }
  }
  if (backend === "local") {
    const store = loadLocalV2();
    const index = store.people.findIndex((p) => p.id === personId);
    if (index < 0) throw new Error("Person not found");
    store.people[index] = { ...store.people[index], color };
    saveLocalV2(store);
    people = store.people.map((p) => toPersonView(p)).filter(Boolean);
    syncIdentityBackground();
    return { persisted: true };
  }
  throw new Error("Managing people needs rich Supabase or local mode.");
}

async function probePeopleColorColumn() {
  if (backend !== "supabase-rich") {
    peopleColorColumnMissing = false;
    return;
  }
  try {
    await supabaseRequest("people?select=color&limit=1");
    peopleColorColumnMissing = false;
  } catch (error) {
    if (isMissingColumnError(error, "color")) {
      peopleColorColumnMissing = true;
      return;
    }
    console.warn("people.color probe failed", error);
  }
}

async function addLegacySupabase(input) {
  const chore = {
    id: newId("chore"),
    title: input.title.trim(),
    ...(input.assignee ? { assignee: input.assignee } : {}),
    ...(input.dueDate ? { dueDate: input.dueDate } : {}),
    status: "open",
    createdAt: new Date().toISOString(),
    mode: "legacy",
  };
  const rows = await supabaseRequest("chores", {
    method: "POST",
    headers: { Prefer: "return=representation" },
    body: JSON.stringify({
      id: chore.id,
      title: chore.title,
      description: null,
      assignee: chore.assignee ?? null,
      status: chore.status,
      due_date: chore.dueDate ?? null,
      created_at: chore.createdAt,
      completed_at: null,
    }),
  });
  return rowToLegacyChore(rows[0]);
}

async function selfAssignRich(chore) {
  const meId = meSelect.value;
  if (!meId) throw new Error("Pick who you are first (I am…).");
  const person = people.find((p) => p.id === meId);
  if (!person) throw new Error("Unknown person — refresh and try again.");
  const now = new Date().toISOString();
  const rows = await supabaseWriteOmittingUnknownColumns(
    `task_instances?id=eq.${encodeURIComponent(chore.id)}`,
    {
      method: "PATCH",
      headers: { Prefer: "return=representation" },
      body: JSON.stringify({
        status: "assigned",
        assignee_person_id: person.id,
        assignee: person.displayName,
        assigned_at: now,
      }),
    },
    ["complete_by"],
  );
  if (!rows?.length) throw new Error(`No task with id ${chore.id}`);
  try {
    await supabaseRequest(`chores?id=eq.${encodeURIComponent(chore.id)}`, {
      method: "PATCH",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({ assignee: person.displayName }),
    });
  } catch {
    /* optional mirror */
  }
  return instanceToView(rows[0], templatesById.get(rows[0].template_id));
}

async function scheduleNextRich(chore, completedAt) {
  const template = chore.templateId
    ? templatesById.get(chore.templateId)
    : null;
  if (!template || template.kind === "once" || template.active === false) {
    return;
  }
  // Daily miss / no duplicate cycle: skip spawn when this template already
  // has an open, assigned, noticed, or waiting instance (excluding the one
  // just completed). Fail closed on check errors so we never stack a waiting
  // row beside a leftover assigned cycle (dedupe would then kill the waiting).
  let hasLiveCycle = false;
  try {
    const existing = await supabaseRequest(
      `task_instances?select=id,status&template_id=eq.${encodeURIComponent(template.id)}&status=in.(noticed,open,assigned,waiting)&id=neq.${encodeURIComponent(chore.id)}&limit=1`,
    );
    hasLiveCycle = Boolean(existing?.length);
  } catch (error) {
    console.warn("Duplicate-cycle check failed; skipping re-raise", error);
    return;
  }
  if (hasLiveCycle) return;
  const dueAt = nextDueAt(
    completedAt,
    template.kind,
    template.recurrence_interval ?? template.recurrenceInterval,
    template.recurrence_unit ?? template.recurrenceUnit,
  );
  const now = new Date().toISOString();
  await supabaseRequest("task_instances", {
    method: "POST",
    headers: { Prefer: "return=minimal" },
    body: JSON.stringify({
      id: newId("inst"),
      template_id: template.id,
      title: template.title || chore.title,
      estimated_minutes: template.estimated_minutes ?? 10,
      status: "waiting",
      assignee_person_id: null,
      assignee: null,
      opened_at: now,
      due_at: dueAt ?? null,
      source: "schedule",
      created_at: now,
    }),
  });
}

async function createShareNegotiationRich({
  negotiationId,
  instanceId,
  completionId,
  proposerPersonId,
  totalPoints,
  participants,
  now,
}) {
  const participantCount = participants.length;
  await supabaseRequest("share_negotiations", {
    method: "POST",
    headers: { Prefer: "return=minimal" },
    body: JSON.stringify({
      id: negotiationId,
      instance_id: instanceId,
      completion_id: completionId,
      proposer_person_id: proposerPersonId,
      status: "pending_agreement",
      total_points: totalPoints,
      participant_count: participantCount,
      disagree_count: 0,
      round: 1,
      created_at: now,
      updated_at: now,
    }),
  });
  await Promise.all(
    participants.map((part) =>
      supabaseRequest("share_allocations", {
        method: "POST",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify({
          id: newId("salloc"),
          negotiation_id: negotiationId,
          person_id: part.personId,
          share_percent: part.sharePercent,
          points: null,
          response: part.personId === proposerPersonId ? "agree" : null,
          responded_at: part.personId === proposerPersonId ? now : null,
          award_completion_id: null,
          created_at: now,
        }),
      }),
    ),
  );
}

async function completeRich(chore, options = {}) {
  const proofFile = options.proofFile ?? null;
  const personId =
    options.personId || meSelect.value || chore.assigneePersonId || null;
  const actualMinutes = options.actualMinutes;
  const feltDifficulty = options.feltDifficulty;
  const shareParticipants = options.shareParticipants ?? null;
  const sharing =
    Array.isArray(shareParticipants) && shareParticipants.length >= 2;
  if (sharing && shareTablesMissing) {
    throw new Error(shareSqlReminder());
  }
  const now = new Date().toISOString();
  let proofPath = null;
  if (proofFile) {
    proofPath = await uploadPhoto(proofFile, "proof");
  }
  const person = personId
    ? people.find((p) => p.id === personId) || null
    : null;
  const completionId = newId("comp");
  const awardNow = autoApproveOnComplete() && !sharing;
  const totalPoints = awardPointsForChore(chore);
  const award = awardNow ? totalPoints : null;
  await supabaseRequest(
    `task_instances?id=eq.${encodeURIComponent(chore.id)}`,
    {
      method: "PATCH",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({
        status: "done",
        completed_at: now,
        ...(person
          ? {
              assignee_person_id: person.id,
              assignee: person.displayName,
              assigned_at: chore.assigneePersonId ? undefined : now,
            }
          : {}),
      }),
    },
  );
  const completionBody = {
    id: completionId,
    instance_id: chore.id,
    template_id: chore.templateId ?? null,
    person_id: personId,
    completed_at: now,
    actual_minutes: actualMinutes ?? null,
    felt_difficulty: feltDifficulty ?? null,
    proof_photo_path: proofPath,
    proof_expires_at: proofPath ? proofExpiresAt(now) : null,
    // Shared splits stay pending until Agree consensus.
    // Admin UI mode otherwise awards on Mark done immediately.
    assessment_status: awardNow ? "approved" : "pending",
    points_awarded: award,
    assessed_by_person_id: awardNow ? personId : null,
    assessed_at: awardNow ? now : null,
    created_at: now,
  };
  try {
    await supabaseRequest("completion_events", {
      method: "POST",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({
        ...completionBody,
        share_of_completion_id: null,
      }),
    });
  } catch (error) {
    if (isMissingColumnError(error, "share_of_completion_id")) {
      await supabaseRequest("completion_events", {
        method: "POST",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify(completionBody),
      });
    } else {
      throw error;
    }
  }
  if (sharing) {
    await createShareNegotiationRich({
      negotiationId: newId("share"),
      instanceId: chore.id,
      completionId,
      proposerPersonId: personId,
      totalPoints,
      participants: shareParticipants,
      now,
    });
  }
  if (chore.templateId) {
    try {
      await supabaseRequest(
        `completion_events?template_id=eq.${encodeURIComponent(chore.templateId)}&id=neq.${encodeURIComponent(completionId)}&proof_photo_path=not.is.null`,
        {
          method: "PATCH",
          headers: { Prefer: "return=minimal" },
          body: JSON.stringify({ proof_expires_at: now }),
        },
      );
    } catch {
      /* best-effort */
    }
    // Collapse duplicate open cycles so scheduleNext can raise the next day.
    try {
      await supabaseRequest(
        `task_instances?template_id=eq.${encodeURIComponent(chore.templateId)}&id=neq.${encodeURIComponent(chore.id)}&status=in.(noticed,open,assigned)`,
        {
          method: "PATCH",
          headers: { Prefer: "return=minimal" },
          body: JSON.stringify({ status: "retired" }),
        },
      );
    } catch (error) {
      console.warn("Retire sibling open instances failed", error);
    }
  }
  try {
    await scheduleNextRich(chore, now);
  } catch (error) {
    console.warn("Re-raise schedule failed", error);
  }
  try {
    await supabaseRequest(`chores?id=eq.${encodeURIComponent(chore.id)}`, {
      method: "PATCH",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({ status: "done", completed_at: now }),
    });
  } catch {
    /* optional */
  }
}

async function awardAgreedShareRich(negotiation, allocations, now = new Date().toISOString()) {
  const awarded = allocateSharePoints(
    negotiation.totalPoints,
    allocations.map((a) => ({
      personId: a.personId,
      sharePercent: a.sharePercent,
    })),
  );
  const byPerson = new Map(awarded.map((a) => [a.personId, a.points]));
  const primaryPoints = byPerson.get(negotiation.proposerPersonId) ?? 0;

  await supabaseRequest(
    `completion_events?id=eq.${encodeURIComponent(negotiation.completionId)}`,
    {
      method: "PATCH",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({
        assessment_status: "approved",
        points_awarded: primaryPoints,
        assessed_by_person_id: negotiation.proposerPersonId,
        assessed_at: now,
      }),
    },
  );

  const primaryCompletion = (completions ?? []).find(
    (c) => c.id === negotiation.completionId,
  );
  const completedAt =
    primaryCompletion?.completed_at ??
    primaryCompletion?.completedAt ??
    now;
  const templateId =
    primaryCompletion?.template_id ??
    primaryCompletion?.templateId ??
    null;

  for (const alloc of allocations) {
    const points = byPerson.get(alloc.personId) ?? 0;
    if (alloc.personId === negotiation.proposerPersonId) {
      await supabaseRequest(
        `share_allocations?id=eq.${encodeURIComponent(alloc.id)}`,
        {
          method: "PATCH",
          headers: { Prefer: "return=minimal" },
          body: JSON.stringify({
            points,
            response: "agree",
            responded_at: alloc.respondedAt ?? now,
            award_completion_id: negotiation.completionId,
          }),
        },
      );
      continue;
    }
    const siblingId = newId("comp");
    const siblingBody = {
      id: siblingId,
      instance_id: negotiation.instanceId,
      template_id: templateId,
      person_id: alloc.personId,
      completed_at: completedAt,
      assessment_status: "approved",
      points_awarded: points,
      assessed_by_person_id: negotiation.proposerPersonId,
      assessed_at: now,
      created_at: now,
      share_of_completion_id: negotiation.completionId,
    };
    try {
      await supabaseRequest("completion_events", {
        method: "POST",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify(siblingBody),
      });
    } catch (error) {
      if (isMissingColumnError(error, "share_of_completion_id")) {
        const { share_of_completion_id: _drop, ...rest } = siblingBody;
        await supabaseRequest("completion_events", {
          method: "POST",
          headers: { Prefer: "return=minimal" },
          body: JSON.stringify(rest),
        });
      } else {
        throw error;
      }
    }
    await supabaseRequest(
      `share_allocations?id=eq.${encodeURIComponent(alloc.id)}`,
      {
        method: "PATCH",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify({
          points,
          response: "agree",
          responded_at: alloc.respondedAt ?? now,
          award_completion_id: siblingId,
        }),
      },
    );
  }

  await supabaseRequest(
    `share_negotiations?id=eq.${encodeURIComponent(negotiation.id)}`,
    {
      method: "PATCH",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({
        status: "agreed",
        updated_at: now,
      }),
    },
  );
}

async function voidShareRich(negotiation, now = new Date().toISOString()) {
  await supabaseRequest(
    `completion_events?id=eq.${encodeURIComponent(negotiation.completionId)}`,
    {
      method: "PATCH",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({
        assessment_status: "approved",
        points_awarded: 0,
        assessed_by_person_id: negotiation.proposerPersonId,
        assessed_at: now,
      }),
    },
  );
  await supabaseRequest(
    `share_negotiations?id=eq.${encodeURIComponent(negotiation.id)}`,
    {
      method: "PATCH",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({
        status: "voided",
        updated_at: now,
      }),
    },
  );
  const allocs = allocationsForNegotiation(negotiation.id);
  await Promise.all(
    allocs.map((alloc) =>
      supabaseRequest(
        `share_allocations?id=eq.${encodeURIComponent(alloc.id)}`,
        {
          method: "PATCH",
          headers: { Prefer: "return=minimal" },
          body: JSON.stringify({ points: 0 }),
        },
      ),
    ),
  );
}

async function agreeShareRich(negotiationId, personId) {
  const negotiation = toShareNegotiationView(
    (shareNegotiations ?? []).find((n) => n.id === negotiationId),
  );
  if (!negotiation || negotiation.status !== "pending_agreement") {
    throw new Error("No open share to agree on.");
  }
  const allocs = allocationsForNegotiation(negotiationId);
  const mine = allocs.find((a) => a.personId === personId);
  if (!mine) throw new Error("You are not on this share.");
  if (personId === negotiation.proposerPersonId) {
    throw new Error("You proposed this split — waiting on others.");
  }
  const now = new Date().toISOString();
  await supabaseRequest(
    `share_allocations?id=eq.${encodeURIComponent(mine.id)}`,
    {
      method: "PATCH",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({
        response: "agree",
        responded_at: now,
      }),
    },
  );
  const nextAllocs = allocs.map((a) =>
    a.id === mine.id ? { ...a, response: "agree", respondedAt: now } : a,
  );
  const nonProposers = nextAllocs.filter(
    (a) => a.personId !== negotiation.proposerPersonId,
  );
  const allAgreed = nonProposers.every((a) => a.response === "agree");
  if (allAgreed) {
    await awardAgreedShareRich(negotiation, nextAllocs, now);
  }
}

async function disagreeShareRich(negotiationId, personId) {
  const negotiation = toShareNegotiationView(
    (shareNegotiations ?? []).find((n) => n.id === negotiationId),
  );
  if (!negotiation || negotiation.status !== "pending_agreement") {
    throw new Error("No open share to disagree on.");
  }
  const allocs = allocationsForNegotiation(negotiationId);
  const mine = allocs.find((a) => a.personId === personId);
  if (!mine) throw new Error("You are not on this share.");
  if (personId === negotiation.proposerPersonId) {
    throw new Error("You proposed this split — wait for others, or propose a new one after a Disagree.");
  }
  if (mine.response === "disagree") {
    throw new Error("You already disagreed this round. Propose a new split instead.");
  }
  const now = new Date().toISOString();
  const nextDisagree = negotiation.disagreeCount + 1;
  await supabaseRequest(
    `share_allocations?id=eq.${encodeURIComponent(mine.id)}`,
    {
      method: "PATCH",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({
        response: "disagree",
        responded_at: now,
      }),
    },
  );
  await supabaseRequest(
    `share_negotiations?id=eq.${encodeURIComponent(negotiation.id)}`,
    {
      method: "PATCH",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({
        disagree_count: nextDisagree,
        updated_at: now,
      }),
    },
  );
  if (nextDisagree > negotiation.participantCount) {
    await voidShareRich(
      { ...negotiation, disagreeCount: nextDisagree },
      now,
    );
    return { voided: true, disagreeCount: nextDisagree };
  }
  return { voided: false, disagreeCount: nextDisagree };
}

function awardAgreedShareLocal(store, negotiation, allocations, now) {
  const awarded = allocateSharePoints(
    negotiation.totalPoints,
    allocations.map((a) => ({
      personId: a.personId,
      sharePercent: a.sharePercent,
    })),
  );
  const byPerson = new Map(awarded.map((a) => [a.personId, a.points]));
  const primaryPoints = byPerson.get(negotiation.proposerPersonId) ?? 0;
  const primaryIdx = store.completions.findIndex(
    (c) => c.id === negotiation.completionId,
  );
  if (primaryIdx >= 0) {
    store.completions[primaryIdx] = {
      ...store.completions[primaryIdx],
      assessmentStatus: "approved",
      pointsAwarded: primaryPoints,
      assessedByPersonId: negotiation.proposerPersonId,
      assessedAt: now,
    };
  }
  const primary = store.completions[primaryIdx] ?? {};
  const nextAllocs = [];
  for (const alloc of allocations) {
    const points = byPerson.get(alloc.personId) ?? 0;
    if (alloc.personId === negotiation.proposerPersonId) {
      nextAllocs.push({
        ...alloc,
        points,
        response: "agree",
        respondedAt: alloc.respondedAt ?? now,
        awardCompletionId: negotiation.completionId,
      });
      continue;
    }
    const siblingId = newId("comp");
    store.completions.push({
      id: siblingId,
      instanceId: negotiation.instanceId,
      templateId: primary.templateId ?? primary.template_id,
      personId: alloc.personId,
      completedAt: primary.completedAt ?? primary.completed_at ?? now,
      assessmentStatus: "approved",
      pointsAwarded: points,
      assessedByPersonId: negotiation.proposerPersonId,
      assessedAt: now,
      shareOfCompletionId: negotiation.completionId,
      createdAt: now,
    });
    nextAllocs.push({
      ...alloc,
      points,
      response: "agree",
      respondedAt: alloc.respondedAt ?? now,
      awardCompletionId: siblingId,
    });
  }
  store.shareAllocations = (store.shareAllocations ?? []).map((row) => {
    const next = nextAllocs.find((a) => a.id === row.id);
    return next ? { ...row, ...next } : row;
  });
  store.shareNegotiations = (store.shareNegotiations ?? []).map((row) =>
    row.id === negotiation.id
      ? { ...row, status: "agreed", updatedAt: now }
      : row,
  );
}

function voidShareLocal(store, negotiation, now) {
  store.completions = (store.completions ?? []).map((row) =>
    row.id === negotiation.completionId
      ? {
          ...row,
          assessmentStatus: "approved",
          pointsAwarded: 0,
          assessedByPersonId: negotiation.proposerPersonId,
          assessedAt: now,
        }
      : row,
  );
  store.shareNegotiations = (store.shareNegotiations ?? []).map((row) =>
    row.id === negotiation.id
      ? { ...row, status: "voided", updatedAt: now }
      : row,
  );
  store.shareAllocations = (store.shareAllocations ?? []).map((row) =>
    row.negotiationId === negotiation.id || row.negotiation_id === negotiation.id
      ? { ...row, points: 0 }
      : row,
  );
}

async function agreeShareLocal(negotiationId, personId) {
  const store = loadLocalV2();
  const negotiation = toShareNegotiationView(
    (store.shareNegotiations ?? []).find((n) => n.id === negotiationId),
  );
  if (!negotiation || negotiation.status !== "pending_agreement") {
    throw new Error("No open share to agree on.");
  }
  const allocs = (store.shareAllocations ?? [])
    .map(toShareAllocationView)
    .filter((a) => a && a.negotiationId === negotiationId);
  const mine = allocs.find((a) => a.personId === personId);
  if (!mine) throw new Error("You are not on this share.");
  if (personId === negotiation.proposerPersonId) {
    throw new Error("You proposed this split — waiting on others.");
  }
  const now = new Date().toISOString();
  const nextAllocs = allocs.map((a) =>
    a.id === mine.id ? { ...a, response: "agree", respondedAt: now } : a,
  );
  store.shareAllocations = (store.shareAllocations ?? []).map((row) => {
    const next = nextAllocs.find((a) => a.id === row.id);
    return next ? { ...row, ...next } : row;
  });
  const nonProposers = nextAllocs.filter(
    (a) => a.personId !== negotiation.proposerPersonId,
  );
  if (nonProposers.every((a) => a.response === "agree")) {
    awardAgreedShareLocal(store, negotiation, nextAllocs, now);
  }
  saveLocalV2(store);
}

async function disagreeShareLocal(negotiationId, personId) {
  const store = loadLocalV2();
  const negotiation = toShareNegotiationView(
    (store.shareNegotiations ?? []).find((n) => n.id === negotiationId),
  );
  if (!negotiation || negotiation.status !== "pending_agreement") {
    throw new Error("No open share to disagree on.");
  }
  const allocs = (store.shareAllocations ?? [])
    .map(toShareAllocationView)
    .filter((a) => a && a.negotiationId === negotiationId);
  const mine = allocs.find((a) => a.personId === personId);
  if (!mine) throw new Error("You are not on this share.");
  if (personId === negotiation.proposerPersonId) {
    throw new Error("You proposed this split — wait for others, or propose a new one after a Disagree.");
  }
  if (mine.response === "disagree") {
    throw new Error("You already disagreed this round. Propose a new split instead.");
  }
  const now = new Date().toISOString();
  const nextDisagree = negotiation.disagreeCount + 1;
  store.shareAllocations = (store.shareAllocations ?? []).map((row) =>
    row.id === mine.id
      ? { ...row, response: "disagree", respondedAt: now }
      : row,
  );
  store.shareNegotiations = (store.shareNegotiations ?? []).map((row) =>
    row.id === negotiation.id
      ? { ...row, disagreeCount: nextDisagree, updatedAt: now }
      : row,
  );
  if (nextDisagree > negotiation.participantCount) {
    voidShareLocal(store, { ...negotiation, disagreeCount: nextDisagree }, now);
    saveLocalV2(store);
    return { voided: true, disagreeCount: nextDisagree };
  }
  saveLocalV2(store);
  return { voided: false, disagreeCount: nextDisagree };
}

async function renegotiateShareLocal(negotiationId, participants) {
  const store = loadLocalV2();
  const negotiation = toShareNegotiationView(
    (store.shareNegotiations ?? []).find((n) => n.id === negotiationId),
  );
  if (!negotiation || negotiation.status !== "pending_agreement") {
    throw new Error("No open share to renegotiate.");
  }
  if (participants.length !== negotiation.participantCount) {
    throw new Error("Keep the same participants; only change percentages.");
  }
  const existing = (store.shareAllocations ?? [])
    .map(toShareAllocationView)
    .filter((a) => a && a.negotiationId === negotiationId);
  const existingIds = new Set(existing.map((a) => a.personId));
  for (const part of participants) {
    if (!existingIds.has(part.personId)) {
      throw new Error("Participants must stay the same for a renegotiation.");
    }
  }
  const now = new Date().toISOString();
  const me = currentPerson();
  const proposerId = me?.id || negotiation.proposerPersonId;
  store.shareAllocations = (store.shareAllocations ?? []).map((row) => {
    if ((row.negotiationId ?? row.negotiation_id) !== negotiationId) return row;
    const next = participants.find(
      (p) => p.personId === (row.personId ?? row.person_id),
    );
    if (!next) return row;
    const personId = row.personId ?? row.person_id;
    return {
      ...row,
      sharePercent: next.sharePercent,
      points: null,
      response: personId === proposerId ? "agree" : null,
      respondedAt: personId === proposerId ? now : null,
      awardCompletionId: null,
    };
  });
  store.shareNegotiations = (store.shareNegotiations ?? []).map((row) =>
    row.id === negotiation.id
      ? {
          ...row,
          proposerPersonId: proposerId,
          round: negotiation.round + 1,
          updatedAt: now,
        }
      : row,
  );
  saveLocalV2(store);
}

async function renegotiateShareRich(negotiationId, participants) {
  const negotiation = toShareNegotiationView(
    (shareNegotiations ?? []).find((n) => n.id === negotiationId),
  );
  if (!negotiation || negotiation.status !== "pending_agreement") {
    throw new Error("No open share to renegotiate.");
  }
  if (participants.length !== negotiation.participantCount) {
    throw new Error("Keep the same participants; only change percentages.");
  }
  const existing = allocationsForNegotiation(negotiationId);
  const existingIds = new Set(existing.map((a) => a.personId));
  for (const part of participants) {
    if (!existingIds.has(part.personId)) {
      throw new Error("Participants must stay the same for a renegotiation.");
    }
  }
  const now = new Date().toISOString();
  const me = currentPerson();
  const proposerId = me?.id || negotiation.proposerPersonId;
  await Promise.all(
    existing.map((alloc) => {
      const next = participants.find((p) => p.personId === alloc.personId);
      return supabaseRequest(
        `share_allocations?id=eq.${encodeURIComponent(alloc.id)}`,
        {
          method: "PATCH",
          headers: { Prefer: "return=minimal" },
          body: JSON.stringify({
            share_percent: next.sharePercent,
            points: null,
            response: alloc.personId === proposerId ? "agree" : null,
            responded_at: alloc.personId === proposerId ? now : null,
            award_completion_id: null,
          }),
        },
      );
    }),
  );
  await supabaseRequest(
    `share_negotiations?id=eq.${encodeURIComponent(negotiation.id)}`,
    {
      method: "PATCH",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({
        proposer_person_id: proposerId,
        round: negotiation.round + 1,
        updated_at: now,
      }),
    },
  );
}

async function assessRich(chore, decision) {
  if (!isAdmin()) {
    throw new Error("Admin mode required to assess completions.");
  }
  if (!chore.completionId) {
    throw new Error("No completion to assess for this task.");
  }
  const assessor = currentPerson();
  const template = chore.templateId
    ? templatesById.get(chore.templateId)
    : null;
  const award =
    decision === "approved"
      ? Number(template?.points ?? chore.points ?? DEFAULT_TASK_POINTS)
      : 0;
  const now = new Date().toISOString();
  await supabaseRequest(
    `completion_events?id=eq.${encodeURIComponent(chore.completionId)}`,
    {
      method: "PATCH",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({
        assessment_status: decision,
        points_awarded: award,
        assessed_by_person_id: assessor?.id ?? null,
        assessed_at: now,
      }),
    },
  );
}

async function reopenRich(chore) {
  const rows = await supabaseRequest(
    `task_instances?id=eq.${encodeURIComponent(chore.id)}`,
    {
      method: "PATCH",
      headers: { Prefer: "return=representation" },
      body: JSON.stringify({
        status: chore.assigneePersonId ? "assigned" : "open",
        completed_at: null,
      }),
    },
  );
  try {
    await supabaseRequest(`chores?id=eq.${encodeURIComponent(chore.id)}`, {
      method: "PATCH",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({ status: "open", completed_at: null }),
    });
  } catch {
    /* optional */
  }
  return instanceToView(rows[0], templatesById.get(rows[0].template_id));
}

async function updateLegacySupabase(id, patch) {
  const body = {};
  if (patch.status !== undefined) {
    body.status = patch.status;
    body.completed_at =
      patch.status === "done" ? new Date().toISOString() : null;
  }
  if (patch.title !== undefined) body.title = patch.title;
  if (patch.assignee !== undefined) body.assignee = patch.assignee || null;
  if (patch.dueDate !== undefined) body.due_date = patch.dueDate || null;

  const rows = await supabaseRequest(
    `chores?id=eq.${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      headers: { Prefer: "return=representation" },
      body: JSON.stringify(body),
    },
  );
  if (!rows?.length) throw new Error(`No chore with id ${id}`);
  return rowToLegacyChore(rows[0]);
}

function emptyLocalV2() {
  return {
    people: [],
    templates: [],
    instances: [],
    completions: [],
    shareNegotiations: [],
    shareAllocations: [],
    pointsHistory: [],
    pointsAdjustments: [],
    householdMeta: {
      id: HOUSEHOLD_META_ID,
      timezone: DEFAULT_HOUSEHOLD_TIMEZONE,
      lastPointsResetAt: null,
      updatedAt: new Date(0).toISOString(),
    },
  };
}

function loadLocalV2() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_V2);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        people: Array.isArray(parsed.people) ? parsed.people : [],
        templates: Array.isArray(parsed.templates) ? parsed.templates : [],
        instances: Array.isArray(parsed.instances) ? parsed.instances : [],
        completions: Array.isArray(parsed.completions) ? parsed.completions : [],
        shareNegotiations: Array.isArray(parsed.shareNegotiations)
          ? parsed.shareNegotiations.map(toShareNegotiationView).filter(Boolean)
          : [],
        shareAllocations: Array.isArray(parsed.shareAllocations)
          ? parsed.shareAllocations.map(toShareAllocationView).filter(Boolean)
          : [],
        pointsHistory: Array.isArray(parsed.pointsHistory)
          ? mapHistoryRows(parsed.pointsHistory)
          : [],
        pointsAdjustments: Array.isArray(parsed.pointsAdjustments)
          ? mapAdjustmentRows(parsed.pointsAdjustments)
          : [],
        householdMeta: parsed.householdMeta ?? {
          id: HOUSEHOLD_META_ID,
          timezone: DEFAULT_HOUSEHOLD_TIMEZONE,
          lastPointsResetAt: parsed.lastPointsResetAt ?? null,
          updatedAt: new Date(0).toISOString(),
        },
      };
    }
  } catch {
    /* fall through */
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY_V1);
    if (!raw) {
      return emptyLocalV2();
    }
    const parsed = JSON.parse(raw);
    const legacy = Array.isArray(parsed?.chores) ? parsed.chores : [];
    const instances = legacy.map((c) => ({
      id: c.id,
      title: c.title,
      description: c.description,
      status: c.status === "done" ? "done" : c.assignee ? "assigned" : "open",
      assignee: c.assignee,
      due_date: c.dueDate,
      created_at: c.createdAt,
      completed_at: c.completedAt,
      template_id: null,
      source: "manual",
    }));
    return {
      ...emptyLocalV2(),
      instances,
    };
  } catch {
    return emptyLocalV2();
  }
}

function saveLocalV2(store) {
  localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(store));
}

function clearLocalHold(row) {
  const next = { ...row, status: "open" };
  delete next.assigneePersonId;
  delete next.assignee_person_id;
  delete next.assignee;
  delete next.assignedAt;
  delete next.assigned_at;
  delete next.completeBy;
  delete next.complete_by;
  return next;
}

function releaseLocalClaims(store) {
  const now = Date.now();
  let changed = false;
  const instances = store.instances.map((row) => {
    const status = row.status;
    const until = row.completeBy ?? row.complete_by;
    if (!until) return row;
    if (status === "done" || status === "waiting" || status === "retired") {
      return row;
    }
    const ms = Date.parse(until);
    if (Number.isNaN(ms) || ms > now) return row;
    if (status !== "assigned" && !row.assignee && !row.assigneePersonId && !row.assignee_person_id) {
      return row;
    }
    changed = true;
    return clearLocalHold(row);
  });
  if (!changed) return store;
  const nextStore = { ...store, instances };
  saveLocalV2(nextStore);
  return nextStore;
}

function promoteLocalWaiting(store) {
  const now = Date.now();
  let changed = false;
  const openTemplateIds = new Set(
    (store.instances ?? [])
      .filter(
        (row) =>
          isOpenLikeInstanceStatus(row.status) &&
          (row.templateId || row.template_id),
      )
      .map((row) => row.templateId || row.template_id),
  );
  const promotedTemplates = new Set();
  const instances = store.instances.map((row) => {
    const status = row.status;
    const dueAt = row.dueAt ?? row.due_at;
    const templateId = row.templateId || row.template_id;
    if (status !== "waiting" || !dueAt) return row;
    if (templateId && openTemplateIds.has(templateId)) return row;
    if (templateId && promotedTemplates.has(templateId)) return row;
    const ms = Date.parse(dueAt);
    if (Number.isNaN(ms) || ms > now) return row;
    changed = true;
    if (templateId) promotedTemplates.add(templateId);
    const next = clearLocalHold(row);
    next.openedAt = new Date().toISOString();
    return next;
  });
  if (!changed) return store;
  const nextStore = { ...store, instances };
  saveLocalV2(nextStore);
  return nextStore;
}

function applyLocalWeeklyPointsReset(store) {
  const meta = store.householdMeta ?? {
    id: HOUSEHOLD_META_ID,
    timezone: DEFAULT_HOUSEHOLD_TIMEZONE,
    lastPointsResetAt: null,
    updatedAt: new Date(0).toISOString(),
  };
  householdTimezone =
    (meta.timezone && String(meta.timezone).trim()) ||
    DEFAULT_HOUSEHOLD_TIMEZONE;
  const weekStartIso = currentWeekStartIso(householdTimezone);
  const lastReset = meta.lastPointsResetAt ?? null;
  const nowIso = new Date().toISOString();
  const peopleList = (store.people ?? [])
    .map((p) => toPersonView(p))
    .filter(Boolean);
  const adjustmentList = mapAdjustmentRows(store.pointsAdjustments ?? []);
  const history = [...(store.pointsHistory ?? [])];

  const pushHistory = (rows) => {
    for (const row of rows) {
      if (
        history.some(
          (h) => h.weekEnding === row.weekEnding && h.personId === row.personId,
        )
      ) {
        continue;
      }
      history.push(row);
    }
  };

  if (!lastReset) {
    const thisWeek = new Map(
      computeScoreboard(
        peopleList,
        store.completions,
        weekStartIso,
        adjustmentList,
      ).map((r) => [r.personId, r.points]),
    );
    pushHistory(
      computeScoreboard(peopleList, store.completions, null, adjustmentList)
        .map((row) => ({
          id: newId("ph"),
          weekEnding: weekStartIso,
          periodLabel: "Prior to weekly resets",
          personId: row.personId,
          displayName: row.displayName,
          points: Math.max(0, row.points - (thisWeek.get(row.personId) ?? 0)),
          createdAt: nowIso,
        }))
        .filter((row) => row.points > 0),
    );
    const next = {
      ...store,
      pointsHistory: history,
      pointsAdjustments: adjustmentList,
      householdMeta: {
        ...meta,
        timezone: householdTimezone,
        lastPointsResetAt: weekStartIso,
        updatedAt: nowIso,
      },
    };
    saveLocalV2(next);
    return next;
  }

  const lastMs = Date.parse(lastReset);
  const weekMs = Date.parse(weekStartIso);
  if (Number.isNaN(lastMs) || Number.isNaN(weekMs) || lastMs >= weekMs) {
    return store;
  }

  const sinceWeek = new Map(
    computeScoreboard(
      peopleList,
      store.completions,
      weekStartIso,
      adjustmentList,
    ).map((r) => [r.personId, r.points]),
  );
  const periodLabel = periodLabelForWeekEnding(weekStartIso, householdTimezone);
  const closingRows = computeScoreboard(
    peopleList,
    store.completions,
    lastReset,
    adjustmentList,
  );
  const closingPoints = new Map(
    closingRows.map((row) => [
      row.personId,
      Math.max(0, row.points - (sinceWeek.get(row.personId) ?? 0)),
    ]),
  );
  pushHistory(
    closingRows
      .map((row) => ({
        id: newId("ph"),
        weekEnding: weekStartIso,
        periodLabel,
        personId: row.personId,
        displayName: row.displayName,
        points: closingPoints.get(row.personId) ?? 0,
        createdAt: nowIso,
      }))
      .filter((row) => row.points > 0),
  );

  const credits = planPocketMoneyCredits(
    peopleList,
    closingPoints,
    weekStartIso,
  );
  const creditById = new Map(credits.map((c) => [c.personId, c]));
  const nextPeople = (store.people ?? []).map((raw) => {
    const view = toPersonView(raw);
    const credit = view ? creditById.get(view.id) : null;
    if (!credit) return raw;
    return {
      ...raw,
      pointsTarget: view.pointsTarget,
      pocketMoneyAmount: view.pocketMoneyAmount,
      pocketMoneyOwed: credit.nextOwed,
      pocketMoneyLastCreditedWeek: weekStartIso,
      points_target: view.pointsTarget,
      pocket_money_amount: view.pocketMoneyAmount,
      pocket_money_owed: credit.nextOwed,
      pocket_money_last_credited_week: weekStartIso,
    };
  });

  const next = {
    ...store,
    people: nextPeople,
    pointsHistory: history,
    pointsAdjustments: adjustmentList,
    householdMeta: {
      ...meta,
      timezone: householdTimezone,
      lastPointsResetAt: weekStartIso,
      updatedAt: nowIso,
    },
  };
  saveLocalV2(next);
  return next;
}

function listLocal(status) {
  let store = loadLocalV2();
  shareNegotiations = (store.shareNegotiations ?? [])
    .map((row) => toShareNegotiationView(row))
    .filter(Boolean);
  shareAllocations = (store.shareAllocations ?? [])
    .map((row) => toShareAllocationView(row))
    .filter(Boolean);
  shareTablesMissing = false;
  const skipSharedPendingIds = new Set(
    shareNegotiations
      .filter((n) => n.status === "pending_agreement")
      .map((n) => n.completionId)
      .filter(Boolean),
  );
  const templateMapForHeal = new Map(
    (store.templates ?? []).map((t) => [t.id, t]),
  );
  const pendingPass = healPendingApprovalsInCompletions(
    store.completions ?? [],
    templateMapForHeal,
    skipSharedPendingIds,
  );
  if (pendingPass.changed) {
    store = { ...store, completions: pendingPass.completions };
  }
  const dupePass = retireDuplicateTemplateInstancesLocal(store);
  store = dupePass.store;
  const ensurePass = ensureMissingRecurringCyclesLocal(store);
  store = ensurePass.store;
  store = applyLocalWeeklyPointsReset(
    releaseLocalClaims(promoteLocalWaiting(store)),
  );
  const healPass = healCompletedStillOpenLocal(store);
  store = healPass.store;
  const junkPass = retireAgentTestJunkLocal(store);
  store = junkPass.store;
  if (
    dupePass.changed ||
    ensurePass.changed ||
    healPass.changed ||
    junkPass.changed ||
    pendingPass.changed
  ) {
    saveLocalV2(store);
  }
  people = store.people.map((p) => toPersonView(p)).filter(Boolean);
  templatesById = new Map(
    store.templates.map((t) => [
      t.id,
      {
        ...t,
        steps: t.steps ?? [],
        reference_photo_path: t.referencePhotoPath ?? t.reference_photo_path,
        kind: t.kind ?? "once",
        recurrence_interval: t.recurrenceInterval ?? t.recurrence_interval,
        recurrence_unit: t.recurrenceUnit ?? t.recurrence_unit,
        points: t.points ?? DEFAULT_TASK_POINTS,
      },
    ]),
  );
  completions = store.completions;
  shareNegotiations = (store.shareNegotiations ?? [])
    .map((row) => toShareNegotiationView(row))
    .filter(Boolean);
  shareAllocations = (store.shareAllocations ?? [])
    .map((row) => toShareAllocationView(row))
    .filter(Boolean);
  pointsAdjustments = mapAdjustmentRows(store.pointsAdjustments ?? []);
  pointsHistory = mapHistoryRows(store.pointsHistory ?? []);
  lastPointsResetAt = store.householdMeta?.lastPointsResetAt ?? null;
  householdTimezone =
    store.householdMeta?.timezone?.trim() || DEFAULT_HOUSEHOLD_TIMEZONE;
  scoreRows = computeScoreboard(
    people,
    completions,
    lastPointsResetAt,
    pointsAdjustments,
  );
  const views = store.instances.map((row) => {
    const normalized = {
      id: row.id,
      title: row.title,
      description: row.description,
      status: row.status,
      assignee: row.assignee,
      assignee_person_id: row.assigneePersonId ?? row.assignee_person_id,
      due_date: row.dueDate ?? row.due_date,
      due_at: row.dueAt ?? row.due_at,
      complete_by: row.completeBy ?? row.complete_by,
      created_at: row.createdAt ?? row.created_at,
      completed_at: row.completedAt ?? row.completed_at,
      template_id: row.templateId ?? row.template_id,
    };
    return instanceToView(
      normalized,
      normalized.template_id ? templatesById.get(normalized.template_id) : null,
    );
  });
  if (
    status === "scores" ||
    status === "all" ||
    status === "people" ||
    status === "manage"
  ) {
    return views;
  }
  if (status === "done") {
    return views.filter((c) => c.instanceStatus === "done");
  }
  return views.filter(
    (c) =>
      !isAgentTestJunkTitle(c.title) &&
      !c.completedAt &&
      (c.instanceStatus === "noticed" ||
        c.instanceStatus === "open" ||
        c.instanceStatus === "assigned"),
  );
}

async function api(path, options = {}) {
  const url = new URL(path.replace(/^\//, ""), BASE);
  const response = await fetch(url, {
    headers: {
      "content-type": "application/json",
      ...(options.headers ?? {}),
    },
    ...options,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || `Request failed (${response.status})`);
  }
  return data;
}

async function detectBackend() {
  // Escape hatch for demos / offline rich UI: ?local=1 or localStorage flag.
  const forceLocal =
    new URLSearchParams(location.search).get("local") === "1" ||
    localStorage.getItem("chores.forceLocal") === "1";
  if (forceLocal) return "local";

  if (supabaseConfigured()) {
    try {
      await supabaseRequest("people?select=id&limit=1");
      await supabaseRequest("task_instances?select=id&limit=1");
      return "supabase-rich";
    } catch (error) {
      console.warn("Rich schema unavailable", error);
    }
    try {
      await listLegacySupabase("open");
      return "supabase";
    } catch (error) {
      const message = String(error?.message || error);
      if (/PGRST205|Could not find the table/i.test(message)) {
        console.warn("Legacy chores missing", error);
      } else {
        console.warn("Supabase legacy unavailable", error);
      }
    }
  }
  try {
    await api("api/chores?status=open");
    return "api";
  } catch {
    /* static host */
  }
  return "local";
}

function fillMeSelect() {
  const previous = localStorage.getItem(ME_KEY) || meSelect.value || "";
  meSelect.innerHTML = `<option value="">Someone…</option>`;
  for (const person of people) {
    const opt = document.createElement("option");
    opt.value = person.id;
    const admin = isAdminRole(person.role) ? " · parent" : "";
    opt.textContent = `${person.displayName}${admin}`;
    meSelect.append(opt);
  }
  if (previous && people.some((p) => p.id === previous)) {
    meSelect.value = previous;
  }
  if (accountsEnabled && session) {
    // Children act only as themselves; parents may still act for anyone.
    const restricted = isRestrictedSession();
    if (restricted || !meSelect.value) {
      if (people.some((p) => p.id === session.personId)) {
        meSelect.value = session.personId;
      }
    }
    meSelect.disabled = restricted;
  } else {
    meSelect.disabled = false;
  }
  syncComposerAdminUi();
  syncIdentityBackground();
}

function roleLabel(role) {
  if (role === "parent") return "Parent (admin)";
  if (role === "other") return "Other";
  return "Child";
}

function formatAdjustmentWhen(iso) {
  const ms = Date.parse(iso);
  if (Number.isNaN(ms)) return "";
  try {
    return new Intl.DateTimeFormat(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(ms));
  } catch {
    return new Date(ms).toLocaleString();
  }
}

function adjustmentsThisWeek(list = pointsAdjustments, sinceIso = lastPointsResetAt) {
  const sinceMs =
    sinceIso && !Number.isNaN(Date.parse(sinceIso))
      ? Date.parse(sinceIso)
      : null;
  return (list ?? []).filter((row) => {
    if (sinceMs == null) return true;
    const createdMs = Date.parse(row.createdAt);
    return !Number.isNaN(createdMs) && createdMs >= sinceMs;
  });
}

function buildPocketMoneySqlBanner() {
  const banner = document.createElement("div");
  banner.className = "people-sql-banner";
  const title = document.createElement("p");
  title.className = "people-sql-title";
  title.textContent =
    "Pocket money columns missing on Supabase. Paste SQL → Run, then reload.";
  const actions = document.createElement("div");
  actions.className = "people-sql-actions";
  const copyBtn = document.createElement("button");
  copyBtn.type = "button";
  copyBtn.className = "ghost";
  copyBtn.textContent = "Copy SQL";
  copyBtn.addEventListener("click", () => {
    void (async () => {
      try {
        await navigator.clipboard.writeText(POCKET_MONEY_SQL);
        setStatus("SQL copied — paste in Supabase → SQL → Run.", {
          tone: "ok",
        });
      } catch {
        setStatus("Could not copy — select the SQL below and copy manually.", {
          tone: "error",
        });
      }
    })();
  });
  const details = document.createElement("details");
  details.className = "people-sql-details";
  const summary = document.createElement("summary");
  summary.textContent = "Show pasteable SQL";
  const pre = document.createElement("pre");
  pre.className = "people-sql-pre";
  pre.textContent = POCKET_MONEY_SQL;
  details.append(summary, pre);
  actions.append(copyBtn);
  banner.append(title, actions, details);
  return banner;
}

function renderChildPocketSettings() {
  const children = childPeople();
  const block = document.createElement("div");
  block.className = "manage-block";
  const title = document.createElement("p");
  title.className = "field-label";
  title.textContent = "Points targets & pocket money";
  const intro = document.createElement("p");
  intro.className = "field-hint";
  intro.textContent =
    "Set each child’s weekly points target and the £ amount credited when they hit it. Owed tally persists until you mark Paid.";
  block.append(title, intro);

  if (peoplePocketMoneyColumnsMissing && backend === "supabase-rich") {
    block.append(buildPocketMoneySqlBanner());
  }

  if (children.length === 0) {
    const none = document.createElement("p");
    none.className = "field-hint";
    none.textContent = "Add a child under People to set targets.";
    block.append(none);
    return block;
  }

  const list = document.createElement("ul");
  list.className = "manage-child-list";
  for (const child of children) {
    const li = document.createElement("li");
    li.className = "manage-child-row";

    const head = document.createElement("div");
    head.className = "manage-child-head";
    const name = document.createElement("p");
    name.className = "manage-adjust-name";
    name.textContent = child.displayName;
    const owed = document.createElement("p");
    owed.className = "manage-child-owed";
    owed.textContent = `Owed ${formatPounds(child.pocketMoneyOwed)}`;
    head.append(name, owed);

    const fields = document.createElement("div");
    fields.className = "manage-child-fields";

    const targetLabel = document.createElement("label");
    targetLabel.className = "manage-child-field";
    const targetCaption = document.createElement("span");
    targetCaption.textContent = "Points target";
    const targetInput = document.createElement("input");
    targetInput.type = "number";
    targetInput.min = "0";
    targetInput.max = "9999";
    targetInput.step = "1";
    targetInput.inputMode = "numeric";
    targetInput.setAttribute(
      "aria-label",
      `${child.displayName} points target`,
    );
    targetInput.value =
      child.pointsTarget == null ? "" : String(child.pointsTarget);
    targetInput.placeholder = "e.g. 20";
    targetLabel.append(targetCaption, targetInput);

    const moneyLabel = document.createElement("label");
    moneyLabel.className = "manage-child-field";
    const moneyCaption = document.createElement("span");
    moneyCaption.textContent = "Pocket money £";
    const moneyInput = document.createElement("input");
    moneyInput.type = "number";
    moneyInput.min = "0";
    moneyInput.max = "9999.99";
    moneyInput.step = "0.01";
    moneyInput.inputMode = "decimal";
    moneyInput.setAttribute(
      "aria-label",
      `${child.displayName} pocket money amount`,
    );
    moneyInput.value = String(child.pocketMoneyAmount ?? 0);
    moneyLabel.append(moneyCaption, moneyInput);

    fields.append(targetLabel, moneyLabel);

    const actions = document.createElement("div");
    actions.className = "manage-actions";
    const saveBtn = document.createElement("button");
    saveBtn.type = "button";
    saveBtn.className = "primary";
    saveBtn.textContent = "Save";
    const paidBtn = document.createElement("button");
    paidBtn.type = "button";
    paidBtn.className = "ghost";
    paidBtn.textContent = "Pocket Money Paid";
    paidBtn.disabled = parseMoneyAmount(child.pocketMoneyOwed) <= 0;

    saveBtn.addEventListener("click", () => {
      void (async () => {
        saveBtn.disabled = true;
        paidBtn.disabled = true;
        try {
          await updateChildPocketSettings(
            child.id,
            targetInput.value,
            moneyInput.value,
          );
          setStatus(`Saved ${child.displayName}’s target and pocket money.`, {
            tone: "ok",
          });
          writeSwrCache();
          lastBoardFingerprint = boardFingerprint();
          renderManagePanel();
        } catch (error) {
          setStatus(error.message, { tone: "error" });
          saveBtn.disabled = false;
          paidBtn.disabled = parseMoneyAmount(child.pocketMoneyOwed) <= 0;
        }
      })();
    });

    paidBtn.addEventListener("click", () => {
      void (async () => {
        saveBtn.disabled = true;
        paidBtn.disabled = true;
        try {
          await markPocketMoneyPaid(child.id);
          setStatus(
            `Marked ${child.displayName}’s pocket money as paid (tally £0).`,
            { tone: "ok" },
          );
          writeSwrCache();
          lastBoardFingerprint = boardFingerprint();
          renderManagePanel();
        } catch (error) {
          setStatus(error.message, { tone: "error" });
          saveBtn.disabled = false;
          paidBtn.disabled = parseMoneyAmount(child.pocketMoneyOwed) <= 0;
        }
      })();
    });

    actions.append(saveBtn, paidBtn);
    li.append(head, fields, actions);
    list.append(li);
  }
  block.append(list);
  return block;
}

function renderManagePanel() {
  listEl.innerHTML = "";
  listEl.classList.add("hidden");
  if (homeProgressEl) {
    homeProgressEl.classList.add("hidden");
    homeProgressEl.innerHTML = "";
  }
  peoplePanelEl.classList.add("hidden");
  peoplePanelEl.innerHTML = "";
  scoreboardEl.classList.add("hidden");
  scoreboardEl.innerHTML = "";
  managePanelEl.classList.remove("hidden");
  managePanelEl.innerHTML = "";
  emptyEl.classList.add("hidden");
  fillMeSelect();

  summaryEl.textContent =
    people.length === 0
      ? "Add people first, then set targets and correct weekly points here."
      : "Set child targets & pocket money, or correct this week’s points.";

  if (people.length === 0) {
    emptyEl.textContent = "No people yet. Add someone under People.";
    emptyEl.classList.remove("hidden");
    return;
  }

  managePanelEl.append(renderChildPocketSettings());

  const formBlock = document.createElement("div");
  formBlock.className = "manage-block";
  const formTitle = document.createElement("p");
  formTitle.className = "field-label";
  formTitle.textContent = "Adjust points";
  const form = document.createElement("div");
  form.className = "manage-form";
  const row = document.createElement("div");
  row.className = "manage-form-row";

  const personSelect = document.createElement("select");
  personSelect.setAttribute("aria-label", "Person to adjust");
  personSelect.id = "manage-person";
  const blank = document.createElement("option");
  blank.value = "";
  blank.textContent = "Choose a person…";
  personSelect.append(blank);
  for (const person of people) {
    const opt = document.createElement("option");
    opt.value = person.id;
    const weekPts =
      scoreRows.find((r) => r.personId === person.id)?.points ?? 0;
    opt.textContent = `${person.displayName} (${weekPts} this week)`;
    personSelect.append(opt);
  }

  const amountInput = document.createElement("input");
  amountInput.type = "number";
  amountInput.min = "1";
  amountInput.max = "9999";
  amountInput.step = "1";
  amountInput.value = "1";
  amountInput.id = "manage-amount";
  amountInput.setAttribute("aria-label", "Points amount");
  amountInput.placeholder = "Pts";

  const reasonInput = document.createElement("input");
  reasonInput.type = "text";
  reasonInput.maxLength = 200;
  reasonInput.id = "manage-reason";
  reasonInput.setAttribute("aria-label", "Reason");
  reasonInput.placeholder = "Reason (optional)";

  row.append(personSelect, amountInput, reasonInput);

  const actions = document.createElement("div");
  actions.className = "manage-actions";
  const addBtn = document.createElement("button");
  addBtn.type = "button";
  addBtn.className = "primary";
  addBtn.textContent = "Add points";
  const removeBtn = document.createElement("button");
  removeBtn.type = "button";
  removeBtn.className = "danger";
  removeBtn.textContent = "Remove points";

  const runAdjust = (sign) => {
    void (async () => {
      const personId = personSelect.value;
      const amount = Math.floor(Number(amountInput.value));
      if (!personId) {
        setStatus("Choose a person first.", { tone: "error" });
        return;
      }
      if (!Number.isFinite(amount) || amount < 1) {
        setStatus("Enter a positive points amount.", { tone: "error" });
        amountInput.focus();
        return;
      }
      addBtn.disabled = true;
      removeBtn.disabled = true;
      try {
        const rowAdj = await addPointsAdjustment(
          personId,
          sign * amount,
          reasonInput.value,
        );
        const who =
          people.find((p) => p.id === personId)?.displayName || "Person";
        setStatus(
          sign > 0
            ? `Added ${amount} pt${amount === 1 ? "" : "s"} for ${who}.`
            : `Removed ${amount} pt${amount === 1 ? "" : "s"} from ${who}.`,
          { tone: "ok" },
        );
        reasonInput.value = "";
        writeSwrCache();
        lastBoardFingerprint = boardFingerprint();
        renderManagePanel();
        void rowAdj;
      } catch (error) {
        setStatus(error.message, { tone: "error" });
      } finally {
        addBtn.disabled = false;
        removeBtn.disabled = false;
      }
    })();
  };

  addBtn.addEventListener("click", () => runAdjust(1));
  removeBtn.addEventListener("click", () => runAdjust(-1));
  actions.append(addBtn, removeBtn);

  const hint = document.createElement("p");
  hint.className = "field-hint";
  hint.textContent =
    "Corrections count toward this week’s Scores tab. Pasted SQL creates points_adjustments on Supabase.";

  form.append(row, actions, hint);
  formBlock.append(formTitle, form);
  managePanelEl.append(formBlock);

  const weekAdj = adjustmentsThisWeek();
  const listHeading = document.createElement("p");
  listHeading.className = "score-section-label";
  listHeading.textContent = "This week’s adjustments";
  managePanelEl.append(listHeading);

  if (weekAdj.length === 0) {
    const none = document.createElement("p");
    none.className = "field-hint";
    none.textContent = "No manual adjustments yet this week.";
    managePanelEl.append(none);
    return;
  }

  const list = document.createElement("ul");
  list.className = "manage-adjust-list";
  for (const adj of weekAdj) {
    const li = document.createElement("li");
    li.className = "manage-adjust-row";
    const meta = document.createElement("div");
    meta.className = "manage-adjust-meta";
    const name = document.createElement("p");
    name.className = "manage-adjust-name";
    name.textContent =
      people.find((p) => p.id === adj.personId)?.displayName || adj.personId;
    meta.append(name);
    if (adj.reason) {
      const reason = document.createElement("p");
      reason.className = "manage-adjust-reason";
      reason.textContent = adj.reason;
      meta.append(reason);
    }
    const when = document.createElement("p");
    when.className = "manage-adjust-when";
    when.textContent = formatAdjustmentWhen(adj.createdAt);
    meta.append(when);
    const pts = document.createElement("div");
    pts.className = "manage-adjust-points";
    if (adj.points < 0) pts.classList.add("is-remove");
    pts.textContent = adj.points > 0 ? `+${adj.points}` : String(adj.points);
    pts.setAttribute("aria-label", `${adj.points} points`);
    li.append(meta, pts);
    list.append(li);
  }
  managePanelEl.append(list);
}

function renderHomeProgress() {
  if (!homeProgressEl) return;
  homeProgressEl.innerHTML = "";
  if (filter !== "open") {
    homeProgressEl.classList.add("hidden");
    return;
  }
  const tracked = childPeople().filter((p) => (Number(p.pointsTarget) || 0) > 0);
  if (tracked.length === 0) {
    homeProgressEl.classList.add("hidden");
    return;
  }
  homeProgressEl.classList.remove("hidden");
  const heading = document.createElement("p");
  heading.className = "home-progress-label";
  heading.textContent = "This week’s targets";
  homeProgressEl.append(heading);

  const list = document.createElement("ul");
  list.className = "home-progress-list";
  for (const child of tracked) {
    const target = Number(child.pointsTarget) || 0;
    const pts = weekPointsFor(child.id);
    const ratio = target > 0 ? Math.min(1, Math.max(0, pts / target)) : 0;
    const met = pts >= target;

    const li = document.createElement("li");
    li.className = `home-progress-row${met ? " is-met" : ""}`;

    const top = document.createElement("div");
    top.className = "home-progress-top";
    const name = document.createElement("p");
    name.className = "home-progress-name";
    name.textContent = child.displayName;
    const meta = document.createElement("p");
    meta.className = "home-progress-meta";
    meta.textContent = met
      ? `${pts} / ${target} pts — target met`
      : `${pts} / ${target} pts`;
    top.append(name, meta);

    const track = document.createElement("div");
    track.className = "home-progress-track";
    track.setAttribute("role", "progressbar");
    track.setAttribute("aria-valuemin", "0");
    track.setAttribute("aria-valuemax", String(target));
    track.setAttribute("aria-valuenow", String(pts));
    track.setAttribute(
      "aria-label",
      `${child.displayName} ${pts} of ${target} points`,
    );
    const fill = document.createElement("div");
    fill.className = "home-progress-fill";
    fill.style.width = `${Math.round(ratio * 100)}%`;
    track.append(fill);

    li.append(top, track);
    list.append(li);
  }
  homeProgressEl.append(list);
}

function renderScoreboard() {
  listEl.innerHTML = "";
  listEl.classList.add("hidden");
  if (homeProgressEl) {
    homeProgressEl.classList.add("hidden");
    homeProgressEl.innerHTML = "";
  }
  peoplePanelEl.classList.add("hidden");
  peoplePanelEl.innerHTML = "";
  if (managePanelEl) {
    managePanelEl.classList.add("hidden");
    managePanelEl.innerHTML = "";
  }
  scoreboardEl.classList.remove("hidden");
  emptyEl.classList.add("hidden");
  scoreboardEl.innerHTML = "";
  fillMeSelect();
  const weekHint = lastPointsResetAt
    ? " This week’s points (resets Sunday night)."
    : "";
  summaryEl.textContent =
    scoreRows.length === 0
      ? "Add household people to start the scoreboard."
      : `Approved points this week (includes Manage adjustments).${weekHint}`;

  if (scoreRows.length === 0) {
    emptyEl.textContent = "No people yet. Add someone under People.";
    emptyEl.classList.remove("hidden");
    return;
  }

  const currentHeading = document.createElement("p");
  currentHeading.className = "score-section-label";
  currentHeading.textContent = "This week";
  scoreboardEl.append(currentHeading);

  for (const row of scoreRows) {
    const item = document.createElement("div");
    item.className = "score-row";
    const left = document.createElement("div");
    const name = document.createElement("p");
    name.className = "score-name";
    name.textContent = row.displayName;
    const role = document.createElement("p");
    role.className = "score-role";
    role.textContent = roleLabel(row.role);
    left.append(name, role);
    const pts = document.createElement("div");
    pts.className = "score-points";
    pts.textContent = String(row.points);
    pts.setAttribute("aria-label", `${row.points} points`);
    item.append(left, pts);
    scoreboardEl.append(item);
  }

  const groups = groupHistoryByWeek(pointsHistory);
  if (groups.length === 0) return;

  const historyHeading = document.createElement("p");
  historyHeading.className = "score-section-label score-history-heading";
  historyHeading.textContent = "Past weeks";
  scoreboardEl.append(historyHeading);

  for (const group of groups) {
    const block = document.createElement("div");
    block.className = "score-history-week";
    const label = document.createElement("p");
    label.className = "score-history-label";
    label.textContent = group.periodLabel;
    block.append(label);
    for (const row of group.rows) {
      const item = document.createElement("div");
      item.className = "score-row score-row-history";
      const name = document.createElement("p");
      name.className = "score-name";
      name.textContent = row.displayName;
      const pts = document.createElement("div");
      pts.className = "score-points";
      pts.textContent = String(row.points);
      pts.setAttribute(
        "aria-label",
        `${row.displayName} ${row.points} points`,
      );
      item.append(name, pts);
      block.append(item);
    }
    scoreboardEl.append(block);
  }
}

function renderPeoplePanel() {
  listEl.innerHTML = "";
  listEl.classList.add("hidden");
  if (homeProgressEl) {
    homeProgressEl.classList.add("hidden");
    homeProgressEl.innerHTML = "";
  }
  scoreboardEl.classList.add("hidden");
  scoreboardEl.innerHTML = "";
  if (managePanelEl) {
    managePanelEl.classList.add("hidden");
    managePanelEl.innerHTML = "";
  }
  peoplePanelEl.classList.remove("hidden");
  peoplePanelEl.innerHTML = "";
  emptyEl.classList.add("hidden");
  fillMeSelect();
  summaryEl.textContent =
    people.length === 0
      ? "Add household members to assign and score work."
      : `${people.length} household ${people.length === 1 ? "person" : "people"}.`;

  const addBlock = document.createElement("div");
  addBlock.className = "people-manage";
  const addTitle = document.createElement("p");
  addTitle.className = "field-label";
  addTitle.textContent = "Add person";
  const row = document.createElement("div");
  row.className = "people-add-row";
  const nameInput = document.createElement("input");
  nameInput.type = "text";
  nameInput.maxLength = 40;
  nameInput.placeholder = "Name";
  nameInput.setAttribute("aria-label", "Person name");
  nameInput.id = "personName";
  const roleSelect = document.createElement("select");
  roleSelect.setAttribute("aria-label", "Person role");
  roleSelect.id = "personRole";
  for (const [value, label] of [
    ["child", "Child"],
    ["parent", "Parent (admin)"],
    ["other", "Other"],
  ]) {
    const opt = document.createElement("option");
    opt.value = value;
    opt.textContent = label;
    roleSelect.append(opt);
  }
  const addBtn = document.createElement("button");
  addBtn.type = "button";
  addBtn.className = "primary";
  addBtn.textContent = "Add";
  addBtn.addEventListener("click", () => {
    void addHouseholdPerson(nameInput, roleSelect);
  });
  row.append(nameInput, roleSelect, addBtn);
  const hint = document.createElement("p");
  hint.className = "field-hint";
  hint.textContent = accountsEnabled
    ? "Parents are admins. Children can only mark tasks done. New people start with password 1234."
    : "Parents are marked for future Auth. This UI is admin mode for now — anyone on the device can manage people.";
  addBlock.append(addTitle, row, hint);
  peoplePanelEl.append(addBlock);
  if (accountsEnabled && isAdmin()) void refreshAccountStatus();

  if (peopleColorColumnMissing) {
    peoplePanelEl.append(buildPeopleColorSqlBanner());
  }

  if (people.length === 0) {
    emptyEl.textContent = "No people yet. Add a parent or child above.";
    emptyEl.classList.remove("hidden");
    return;
  }

  const list = document.createElement("ul");
  list.className = "people-list";
  for (const person of people) {
    list.append(buildPeopleRow(person));
  }
  peoplePanelEl.append(list);
}

function buildPeopleColorSqlBanner() {
  const banner = document.createElement("div");
  banner.className = "people-sql-banner";
  banner.setAttribute("role", "status");
  const title = document.createElement("p");
  title.className = "people-sql-title";
  title.textContent = peopleColorSqlReminder();
  const actions = document.createElement("div");
  actions.className = "people-sql-actions";
  const copyBtn = document.createElement("button");
  copyBtn.type = "button";
  copyBtn.className = "primary";
  copyBtn.textContent = "Copy SQL";
  copyBtn.addEventListener("click", () => {
    void (async () => {
      try {
        await navigator.clipboard.writeText(PEOPLE_COLOR_SQL);
        setStatus("SQL copied — paste in Supabase → SQL → Run.", {
          tone: "ok",
        });
      } catch {
        setStatus("Could not copy — select the SQL below and copy manually.", {
          tone: "error",
        });
      }
    })();
  });
  const details = document.createElement("details");
  details.className = "people-sql-details";
  const summary = document.createElement("summary");
  summary.textContent = "Show pasteable SQL";
  const pre = document.createElement("pre");
  pre.className = "people-sql-pre";
  pre.textContent = PEOPLE_COLOR_SQL;
  details.append(summary, pre);
  actions.append(copyBtn);
  banner.append(title, actions, details);
  return banner;
}

/**
 * Apply a colour choice: persist (or local override), refresh I-am tint.
 * @param {{id: string, displayName: string, color: string}} person
 * @param {string} nextColor
 */
async function commitPersonColor(person, nextColor) {
  const result = await updatePersonColor(person.id, nextColor);
  writeSwrCache();
  fillMeSelect();
  if (result.needsSql) {
    setStatus(peopleColorSqlReminder(), { tone: "error" });
    if (filter === "people") renderPeoplePanel();
    return;
  }
  setStatus(`Updated colour for ${person.displayName}.`, { tone: "ok" });
  if (filter === "people") renderPeoplePanel();
}

function buildPeopleRow(person) {
  const li = document.createElement("li");
  li.className = "people-row";
  const current =
    normalizePersonColor(person.color) || defaultColorForId(person.id);
  const editorOpen = openColorEditorPersonId === person.id;

  const top = document.createElement("div");
  top.className = "people-row-top";

  const left = document.createElement("div");
  left.className = "people-name-line";

  const swatchBtn = document.createElement("button");
  swatchBtn.type = "button";
  swatchBtn.className = "people-color-swatch";
  swatchBtn.style.setProperty("--swatch-color", current);
  swatchBtn.setAttribute(
    "aria-label",
    `Choose colour for ${person.displayName}`,
  );
  swatchBtn.setAttribute("aria-expanded", editorOpen ? "true" : "false");
  swatchBtn.title = "Page colour when this person is selected in I am";
  swatchBtn.addEventListener("click", () => {
    openColorEditorPersonId = editorOpen ? null : person.id;
    renderPeoplePanel();
  });

  const name = document.createElement("p");
  name.className = "people-name";
  name.textContent = person.displayName;
  left.append(swatchBtn, name);

  const role = document.createElement("select");
  role.setAttribute("aria-label", `Role for ${person.displayName}`);
  for (const [value, label] of [
    ["child", "Child"],
    ["parent", "Parent (admin)"],
    ["other", "Other"],
  ]) {
    const opt = document.createElement("option");
    opt.value = value;
    opt.textContent = label;
    if (person.role === value) opt.selected = true;
    role.append(opt);
  }
  role.addEventListener("change", () => {
    void (async () => {
      try {
        await updatePersonRole(person.id, role.value);
        fillMeSelect();
        setStatus(`Updated ${person.displayName}.`);
        writeSwrCache();
        renderPeoplePanel();
      } catch (error) {
        setStatus(error.message, { tone: "error" });
        role.value = person.role;
      }
    })();
  });
  top.append(left, role);
  li.append(top);

  if (accountsEnabled && isAdmin()) {
    li.append(buildPeopleAccountLine(person));
  }

  if (editorOpen) {
    li.append(buildPersonColorEditor(person, current));
  }
  return li;
}

function buildPersonColorEditor(person, currentColor) {
  const editor = document.createElement("div");
  editor.className = "people-color-editor";
  editor.setAttribute("role", "group");
  editor.setAttribute(
    "aria-label",
    `Colour picker for ${person.displayName}`,
  );

  const hint = document.createElement("p");
  hint.className = "field-hint";
  hint.textContent =
    "Tap a colour to save it, or pick a custom colour and tap Save.";

  const palette = document.createElement("div");
  palette.className = "people-color-palette";
  for (const preset of DEFAULT_PERSON_COLORS) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "people-color-chip";
    chip.style.setProperty("--swatch-color", preset);
    chip.setAttribute("aria-label", `Use ${preset}`);
    if (preset.toLowerCase() === currentColor.toLowerCase()) {
      chip.classList.add("is-selected");
      chip.setAttribute("aria-current", "true");
    }
    chip.addEventListener("click", () => {
      void (async () => {
        try {
          await commitPersonColor(person, preset);
          openColorEditorPersonId = null;
          renderPeoplePanel();
        } catch (error) {
          setStatus(error.message, { tone: "error" });
        }
      })();
    });
    palette.append(chip);
  }

  const customRow = document.createElement("div");
  customRow.className = "people-color-custom";
  const color = document.createElement("input");
  color.type = "color";
  color.className = "people-color";
  color.value = currentColor;
  color.setAttribute("aria-label", `Custom colour for ${person.displayName}`);
  const saveBtn = document.createElement("button");
  saveBtn.type = "button";
  saveBtn.className = "primary people-color-save";
  saveBtn.textContent = "Save colour";
  saveBtn.disabled = true;

  const syncSaveEnabled = () => {
    const next = normalizePersonColor(color.value);
    saveBtn.disabled = !next || next === currentColor.toLowerCase();
  };

  const persistCustom = () => {
    void (async () => {
      const previous = currentColor;
      try {
        await commitPersonColor(person, color.value);
        openColorEditorPersonId = null;
        renderPeoplePanel();
      } catch (error) {
        setStatus(error.message, { tone: "error" });
        color.value = previous;
        syncSaveEnabled();
      }
    })();
  };

  // iOS/Safari often fire input while dragging; change when the picker closes.
  color.addEventListener("input", syncSaveEnabled);
  color.addEventListener("change", () => {
    syncSaveEnabled();
    if (!saveBtn.disabled) persistCustom();
  });
  saveBtn.addEventListener("click", persistCustom);

  customRow.append(color, saveBtn);
  editor.append(hint, palette, customRow);
  return editor;
}

function render() {
  enforceRoleTabs();
  const releasedNow = absorbExpiredClaims();
  scheduleNextReleaseTick();
  if (releasedNow > 0) {
    setStatus("Complete-by passed — open for anyone to mark done.");
    writeSwrCache();
  }
  if (filter === "scores") {
    renderScoreboard();
    return;
  }
  if (filter === "people") {
    renderPeoplePanel();
    return;
  }
  if (filter === "manage") {
    renderManagePanel();
    return;
  }

  scoreboardEl.classList.add("hidden");
  scoreboardEl.innerHTML = "";
  peoplePanelEl.classList.add("hidden");
  peoplePanelEl.innerHTML = "";
  if (managePanelEl) {
    managePanelEl.classList.add("hidden");
    managePanelEl.innerHTML = "";
  }
  listEl.classList.remove("hidden");
  listEl.innerHTML = "";
  emptyEl.classList.toggle("hidden", chores.length > 0);
  emptyEl.textContent = isAdmin()
    ? "Nothing here yet. Tap New task to add one."
    : "Nothing to do right now.";
  fillMeSelect();
  renderHomeProgress();

  const openCount = chores.filter(
    (chore) =>
      !isAgentTestJunkTitle(chore.title) &&
      !chore.completedAt &&
      (chore.instanceStatus === "open" ||
        chore.instanceStatus === "assigned" ||
        chore.instanceStatus === "noticed" ||
        (chore.status === "open" && !chore.instanceStatus)),
  ).length;
  if (filter === "open") {
    summaryEl.textContent =
      openCount === 0
        ? "All clear for now."
        : `${openCount} open ${openCount === 1 ? "task" : "tasks"} for the household.`;
  } else if (filter === "done") {
    summaryEl.textContent = accountsEnabled
      ? "Recently finished work. Mark done adds points right away."
      : "Recently finished work. Admin mode already awards points on Mark done; Approve remains for any leftover pending rows.";
  } else {
    summaryEl.textContent = "Everything on the household board.";
  }

  for (const chore of chores) {
    if (chore.instanceStatus === "waiting" && filter !== "all") continue;

    const li = document.createElement("li");
    const done =
      chore.status === "done" || chore.instanceStatus === "done";
    li.className = `chore${done ? " is-done" : ""}`;
    li.dataset.id = chore.id;

    const titleBtn = document.createElement("button");
    titleBtn.type = "button";
    titleBtn.className = "chore-title-btn";
    titleBtn.setAttribute(
      "aria-label",
      `Open ${chore.title}`,
    );
    const title = document.createElement("span");
    title.className = "chore-title";
    title.textContent = chore.title;
    const chevron = document.createElement("span");
    chevron.className = "chore-title-chevron";
    chevron.setAttribute("aria-hidden", "true");
    chevron.textContent = "›";
    titleBtn.append(title, chevron);
    titleBtn.addEventListener("click", () => {
      openTaskCard(chore);
    });

    li.append(titleBtn);
    listEl.append(li);
  }
}

function formatShareSplitSummary(negotiation, allocations) {
  const parts = allocations.map((alloc) => {
    const person = people.find((p) => p.id === alloc.personId);
    const name = person?.displayName || "Someone";
    const response =
      alloc.response === "agree"
        ? "✓"
        : alloc.response === "disagree"
          ? "✗"
          : "…";
    return `${name} ${alloc.sharePercent}% ${response}`;
  });
  return parts.join(" · ");
}

function openShareRenegotiateDialog(negotiationId) {
  const negotiation = toShareNegotiationView(
    (shareNegotiations ?? []).find((n) => n.id === negotiationId),
  );
  if (!negotiation) return;
  const allocs = allocationsForNegotiation(negotiationId);
  const me = currentPerson();
  const proposerId = me?.id || negotiation.proposerPersonId;
  pendingRenegotiateNegotiationId = negotiationId;
  const percentsByPerson = new Map(
    allocs.map((a) => [a.personId, a.sharePercent]),
  );
  renderSharePeoplePicker(shareRenegotiatePeople, {
    proposerPersonId: proposerId,
    selectedIds: new Set(allocs.map((a) => a.personId)),
    percentsByPerson,
    lockProposer: false,
    statusEl: shareRenegotiateStatus,
    proposerLabel: "proposing",
  });
  // Keep the same participants; only percentages may change.
  for (const row of [
    ...(shareRenegotiatePeople?.querySelectorAll(".share-person-row") ?? []),
  ]) {
    const checkbox = row.querySelector('input[type="checkbox"]');
    const personId = checkbox?.value || row.dataset.personId;
    if (!allocs.some((a) => a.personId === personId)) {
      row.remove();
      continue;
    }
    if (checkbox) {
      checkbox.checked = true;
      checkbox.disabled = true;
    }
    const percent = row.querySelector('input[type="number"]');
    if (percent) percent.disabled = false;
  }
  if (shareRenegotiateStatus) {
    shareRenegotiateStatus.textContent = `Round ${negotiation.round + 1} · disagrees ${negotiation.disagreeCount}/${negotiation.participantCount}`;
  }
  if (typeof shareRenegotiateDialog?.showModal === "function") {
    shareRenegotiateDialog.showModal();
  }
}

function openShareDisagreeDialog(negotiationId) {
  const negotiation = toShareNegotiationView(
    (shareNegotiations ?? []).find((n) => n.id === negotiationId),
  );
  if (!negotiation) return;
  pendingDisagreeNegotiationId = negotiationId;
  const next = negotiation.disagreeCount + 1;
  if (shareDisagreeWarning) {
    shareDisagreeWarning.textContent =
      next > negotiation.participantCount
        ? `This Disagree would be #${next} with ${negotiation.participantCount} participants — more Disagrees than participants voids the share (0 points for everyone).`
        : `Disagree clicks so far: ${negotiation.disagreeCount}. Participants: ${negotiation.participantCount}. If Disagrees go above ${negotiation.participantCount}, nobody gets points.`;
  }
  if (typeof shareDisagreeDialog?.showModal === "function") {
    shareDisagreeDialog.showModal();
  }
}

function appendShareBanner(container, chore) {
  const negotiation =
    negotiationForInstance(chore.id) ||
    (chore.shareNegotiationId
      ? toShareNegotiationView(
          (shareNegotiations ?? []).find((n) => n.id === chore.shareNegotiationId),
        )
      : null);
  if (!negotiation) return;
  const allocs = allocationsForNegotiation(negotiation.id);
  const me = currentPerson();
  const banner = document.createElement("div");
  banner.className = "share-banner";
  if (negotiation.status === "voided") banner.classList.add("is-void");
  if (negotiation.status === "pending_agreement") banner.classList.add("is-warning");

  const title = document.createElement("p");
  title.className = "share-banner-title";
  title.textContent =
    negotiation.status === "agreed"
      ? "Shared points agreed"
      : negotiation.status === "voided"
        ? "Shared points voided"
        : "Shared points — waiting for Agree";

  const body = document.createElement("p");
  body.className = "share-banner-body";
  const proposer = people.find((p) => p.id === negotiation.proposerPersonId);
  body.textContent = [
    `${negotiation.totalPoints} pt${negotiation.totalPoints === 1 ? "" : "s"} · ${formatShareSplitSummary(negotiation, allocs)}`,
    `Proposed by ${proposer?.displayName || "someone"} · round ${negotiation.round}`,
    negotiation.status === "pending_agreement"
      ? `Disagrees ${negotiation.disagreeCount} / void above ${negotiation.participantCount}`
      : null,
  ]
    .filter(Boolean)
    .join(". ");

  banner.append(title, body);

  if (negotiation.status === "pending_agreement" && isRestrictedSession()) {
    const note = document.createElement("p");
    note.className = "share-banner-note";
    note.textContent = "A parent settles shared points.";
    banner.append(note);
  } else if (negotiation.status === "pending_agreement" && me?.id) {
    const mine = allocs.find((a) => a.personId === me.id);
    const actions = document.createElement("div");
    actions.className = "share-banner-actions";
    const isProposer = me.id === negotiation.proposerPersonId;
    const needsResponse =
      mine && !isProposer && mine.response !== "agree" && mine.response !== "disagree";
    const anyDisagree = allocs.some((a) => a.response === "disagree");

    if (needsResponse) {
      const agreeBtn = document.createElement("button");
      agreeBtn.type = "button";
      agreeBtn.className = "primary";
      agreeBtn.textContent = "Agree";
      agreeBtn.addEventListener("click", () => {
        void (async () => {
          try {
            if (backend === "supabase-rich") {
              await agreeShareRich(negotiation.id, me.id);
            } else if (backend === "local") {
              await agreeShareLocal(negotiation.id, me.id);
            } else {
              throw new Error("Share Agree needs rich schema or local mode.");
            }
            closeTaskCard();
            setStatus("Agreed.");
            await loadChores({ quiet: true });
          } catch (error) {
            setStatus(error.message);
          }
        })();
      });
      const disagreeBtn = document.createElement("button");
      disagreeBtn.type = "button";
      disagreeBtn.className = "ghost";
      disagreeBtn.textContent = "Disagree";
      disagreeBtn.addEventListener("click", () => {
        openShareDisagreeDialog(negotiation.id);
      });
      actions.append(agreeBtn, disagreeBtn);
    }

    if (mine && (isProposer || anyDisagree || mine.response === "disagree")) {
      const redo = document.createElement("button");
      redo.type = "button";
      redo.className = "ghost";
      redo.textContent = "Propose new split";
      redo.addEventListener("click", () => {
        openShareRenegotiateDialog(negotiation.id);
      });
      actions.append(redo);
    }

    if (actions.childNodes.length > 0) banner.append(actions);
  }

  container.append(banner);
}

function buildTaskMeta(chore) {
  const meta = document.createElement("div");
  meta.className = "chore-meta";
  const done =
    chore.status === "done" || chore.instanceStatus === "done";
  if (chore.assignee) {
    const assignee = document.createElement("span");
    assignee.className = "meta-pill";
    assignee.textContent = chore.assignee;
    meta.append(assignee);
  }
  if (
    chore.assignee &&
    chore.completeBy &&
    (chore.instanceStatus === "assigned" || chore.status === "assigned")
  ) {
    const hold = document.createElement("span");
    hold.className = "meta-pill";
    hold.textContent = `Complete by ${formatCompleteBy(chore.completeBy)}`;
    meta.append(hold);
  }
  const recur = formatRecurrenceLabel(
    chore.kind,
    chore.recurrenceInterval,
    chore.recurrenceUnit,
  );
  if (recur) {
    const kind = document.createElement("span");
    kind.className = "meta-pill";
    kind.textContent = recur;
    meta.append(kind);
  }
  if (chore.points !== undefined && chore.mode === "instance") {
    const pts = document.createElement("span");
    pts.className = "meta-pill";
    pts.textContent = `${chore.points} pt${chore.points === 1 ? "" : "s"}`;
    meta.append(pts);
  }
  if (chore.instanceStatus === "waiting") {
    const waiting = document.createElement("span");
    waiting.className = "meta-pill";
    const when = formatDue(chore.dueAt);
    waiting.textContent = when ? `Resting until ${when}` : "Resting";
    meta.append(waiting);
  }
  if (done && chore.shareStatus === "pending_agreement") {
    const sharePending = document.createElement("span");
    sharePending.className = "meta-pill is-pending";
    sharePending.textContent = "Share pending";
    meta.append(sharePending);
  } else if (done && chore.shareStatus === "agreed") {
    const shareOk = document.createElement("span");
    shareOk.className = "meta-pill is-approved";
    shareOk.textContent = "Share agreed";
    meta.append(shareOk);
  } else if (done && chore.shareStatus === "voided") {
    const shareVoid = document.createElement("span");
    shareVoid.className = "meta-pill is-pending";
    shareVoid.textContent = "Share voided";
    meta.append(shareVoid);
  } else if (done && chore.assessmentStatus === "pending") {
    const pending = document.createElement("span");
    pending.className = "meta-pill is-pending";
    pending.textContent = "Pending assessment";
    meta.append(pending);
  } else if (done && chore.assessmentStatus === "approved") {
    const ok = document.createElement("span");
    ok.className = "meta-pill is-approved";
    ok.textContent = "Approved";
    meta.append(ok);
  } else if (done && chore.assessmentStatus === "rejected") {
    const no = document.createElement("span");
    no.className = "meta-pill is-pending";
    no.textContent = "Not approved";
    meta.append(no);
  }
  const dueLabel = formatDue(chore.dueDate || chore.dueAt);
  if (dueLabel && chore.instanceStatus !== "waiting") {
    const due = document.createElement("span");
    due.className = "meta-pill";
    due.textContent = `Due ${dueLabel}`;
    meta.append(due);
  }
  return meta;
}

function openTaskCard(chore) {
  pendingTaskCard = chore;
  const done =
    chore.status === "done" || chore.instanceStatus === "done";
  taskCardTitle.textContent = chore.title;
  taskCardBody.innerHTML = "";
  taskCardActions.innerHTML = "";
  const actionsLeft = document.createElement("div");
  actionsLeft.className = "task-card-actions-left";
  const actionsRight = document.createElement("div");
  actionsRight.className = "task-card-actions-right";
  taskCardActions.append(actionsLeft, actionsRight);

  const meta = buildTaskMeta(chore);
  if (meta.childNodes.length > 0) taskCardBody.append(meta);

  appendShareBanner(taskCardBody, chore);

  if (chore.description) {
    const desc = document.createElement("p");
    desc.className = "chore-description";
    desc.textContent = chore.description;
    taskCardBody.append(desc);
  }

  if (Array.isArray(chore.steps) && chore.steps.length > 0) {
    const ol = document.createElement("ol");
    ol.className = "chore-steps";
    for (const step of [...chore.steps].sort(
      (a, b) => (a.ordinal ?? 0) - (b.ordinal ?? 0),
    )) {
      const liStep = document.createElement("li");
      liStep.textContent = step.text;
      ol.append(liStep);
    }
    taskCardBody.append(ol);
  }

  if (chore.referencePhotoPath) {
    const figure = document.createElement("figure");
    figure.className = "chore-ref";
    const img = document.createElement("img");
    img.src =
      storagePublicUrl(chore.referencePhotoPath) || chore.referencePhotoPath;
    img.alt = "What good looks like";
    img.loading = "lazy";
    const caption = document.createElement("figcaption");
    caption.textContent = "What good looks like";
    figure.append(img, caption);
    taskCardBody.append(figure);
  }

  // Footer: secondary on the left (Edit / Reject / Share), primary on the right (Mark done / Reopen / Approve).
  // "I'll do it" was removed — open tasks use Mark done only.
  if (
    isAdmin() &&
    (backend === "supabase-rich" || backend === "local" || backend === "supabase")
  ) {
    const edit = document.createElement("button");
    edit.type = "button";
    edit.className = "ghost";
    edit.textContent = "Edit";
    edit.addEventListener("click", () => {
      closeTaskCard();
      openEditDialog(chore);
    });
    actionsLeft.append(edit);
  }

  if (
    !done &&
    isAdmin() &&
    chore.instanceStatus !== "waiting" &&
    (backend === "supabase-rich" || backend === "local")
  ) {
    const shareBtn = document.createElement("button");
    shareBtn.type = "button";
    shareBtn.className = "ghost";
    shareBtn.textContent = "Share";
    shareBtn.disabled = shareTablesMissing && backend === "supabase-rich";
    shareBtn.title = shareTablesMissing ? shareSqlReminder() : "Share points on Mark done";
    shareBtn.addEventListener("click", () => {
      closeTaskCard();
      openMarkDoneDialog(chore, { share: true });
    });
    actionsLeft.append(shareBtn);
  }

  if (
    done &&
    chore.assessmentStatus === "pending" &&
    !chore.shareStatus &&
    chore.completionId &&
    isAdmin() &&
    (backend === "supabase-rich" || backend === "local")
  ) {
    const reject = document.createElement("button");
    reject.type = "button";
    reject.className = "ghost";
    reject.textContent = "Reject";
    reject.addEventListener("click", () => {
      closeTaskCard();
      void assessChore(chore, "rejected");
    });
    actionsLeft.append(reject);

    const approve = document.createElement("button");
    approve.type = "button";
    approve.className = "primary";
    approve.textContent = `Approve (+${chore.points ?? DEFAULT_TASK_POINTS} pts)`;
    approve.addEventListener("click", () => {
      closeTaskCard();
      void assessChore(chore, "approved");
    });
    actionsRight.append(approve);
  } else if (!done && chore.instanceStatus !== "waiting") {
    const markDone = document.createElement("button");
    markDone.type = "button";
    markDone.className = "primary";
    markDone.textContent = "Mark done";
    markDone.addEventListener("click", () => {
      closeTaskCard();
      onCheckClick(chore);
    });
    actionsRight.append(markDone);
  } else if (done && isAdmin()) {
    const reopen = document.createElement("button");
    reopen.type = "button";
    reopen.className = "ghost";
    reopen.textContent = "Reopen";
    reopen.addEventListener("click", () => {
      closeTaskCard();
      void reopenChore(chore);
    });
    actionsRight.append(reopen);
  }

  const hasActions =
    actionsLeft.childNodes.length > 0 || actionsRight.childNodes.length > 0;
  taskCardActions.hidden = !hasActions;

  if (typeof taskDialog.showModal === "function") {
    taskDialog.showModal();
  }
}

function closeTaskCard() {
  pendingTaskCard = null;
  if (taskDialog?.open) taskDialog.close();
}

function setComposerOpen(open) {
  composerOpen = Boolean(open);
  composerDock?.classList.toggle("is-open", composerOpen);
  if (newTaskToggle) {
    newTaskToggle.setAttribute("aria-expanded", composerOpen ? "true" : "false");
  }
  if (!composerDialog) return;
  if (composerOpen) {
    if (!composerDialog.open && typeof composerDialog.showModal === "function") {
      composerDialog.showModal();
    }
    // Defer focus so iPad Safari doesn't fight the dialog open animation.
    requestAnimationFrame(() => titleInput?.focus());
  } else if (composerDialog.open) {
    composerDialog.close();
  }
}

function rememberCreatedChore(chore) {
  if (!chore?.id) return;
  recentCreates.set(String(chore.id), {
    chore,
    until: Date.now() + 20000,
  });
}

function mergeRecentCreatesIntoList() {
  const now = Date.now();
  for (const [id, entry] of [...recentCreates.entries()]) {
    if (!entry || entry.until < now) {
      recentCreates.delete(id);
      continue;
    }
    if (chores.some((c) => String(c.id) === id)) {
      recentCreates.delete(id);
      continue;
    }
    // Never re-pin a row that is already done/waiting/retired in memory.
    const status = entry.chore.instanceStatus || entry.chore.status;
    if (
      status === "done" ||
      status === "waiting" ||
      status === "retired" ||
      entry.chore.completedAt
    ) {
      recentCreates.delete(id);
      continue;
    }
    if (filter === "open" || filter === "all") {
      const openLike =
        status === "noticed" ||
        status === "open" ||
        status === "assigned" ||
        (entry.chore.status === "open" && !entry.chore.instanceStatus);
      if (filter === "all" || openLike) {
        chores = [entry.chore, ...chores];
      }
    }
  }
}

async function loadChores({ quiet = false } = {}) {
  const epoch = ++loadEpoch;
  const statusKey =
    filter === "people" || filter === "manage" ? "all" : filter;

  if (backend === "supabase-rich") {
    const board = await fetchRichBoard(statusKey);
    if (epoch !== loadEpoch) return;
    people = board.people;
    templatesById = board.templatesById;
    completions = board.completions;
    pointsAdjustments = board.pointsAdjustments;
    scoreRows = board.scoreRows;
    pointsHistory = board.pointsHistory;
    lastPointsResetAt = board.lastPointsResetAt;
    chores = board.chores;
    mergeRecentCreatesIntoList();
    paintedFromCache = false;
    const fp = boardFingerprint();
    if (quiet && fp === lastBoardFingerprint) return;
    lastBoardFingerprint = fp;
    writeSwrCache();
    render();
  } else if (backend === "supabase") {
    const nextChores = await listLegacySupabase(statusKey);
    if (epoch !== loadEpoch) return;
    chores = nextChores;
    scoreRows = [];
    pointsAdjustments = [];
    mergeRecentCreatesIntoList();
    paintedFromCache = false;
    const fp = boardFingerprint();
    if (quiet && fp === lastBoardFingerprint) return;
    lastBoardFingerprint = fp;
    writeSwrCache();
    render();
  } else if (backend === "api") {
    const statusParam =
      filter === "scores" ||
      filter === "people" ||
      filter === "manage"
        ? "all"
        : filter;
    const data = await api(
      `api/chores?status=${encodeURIComponent(statusParam)}`,
    );
    if (epoch !== loadEpoch) return;
    chores = (data.chores ?? []).map((c) => ({ ...c, mode: "legacy" }));
    scoreRows = [];
    pointsAdjustments = [];
    mergeRecentCreatesIntoList();
    paintedFromCache = false;
    const fp = boardFingerprint();
    if (quiet && fp === lastBoardFingerprint) return;
    lastBoardFingerprint = fp;
    writeSwrCache();
    render();
  } else {
    chores = listLocal(statusKey);
    mergeRecentCreatesIntoList();
    paintedFromCache = false;
    const fp = boardFingerprint();
    if (quiet && fp === lastBoardFingerprint) return;
    lastBoardFingerprint = fp;
    writeSwrCache();
    render();
  }

  if (!quiet && (backend === "supabase" || backend === "supabase-rich")) {
    setStatus(
      backend === "supabase-rich"
        ? "Synced (points + weekly reset + assessment)."
        : "Synced with Supabase.",
    );
  }
}

/** Paint an edited chore immediately so a slow/stale poll cannot flash the old row. */
function applyEditedChoreLocally(updated) {
  if (!updated?.id) return;
  const openLike =
    updated.instanceStatus === "noticed" ||
    updated.instanceStatus === "open" ||
    updated.instanceStatus === "assigned" ||
    (updated.status === "open" && !updated.instanceStatus);
  const showInFilter =
    filter === "all" ||
    filter === "people" ||
    filter === "manage" ||
    filter === "scores" ||
    (filter === "open" && openLike) ||
    (filter === "done" &&
      (updated.status === "done" || updated.instanceStatus === "done"));
  const index = chores.findIndex((c) => c.id === updated.id);
  if (index >= 0) {
    if (showInFilter) {
      chores = [
        ...chores.slice(0, index),
        updated,
        ...chores.slice(index + 1),
      ];
    } else {
      chores = chores.filter((c) => c.id !== updated.id);
    }
  } else if (showInFilter) {
    chores = [updated, ...chores];
  }
  lastBoardFingerprint = boardFingerprint();
  writeSwrCache();
  render();
}

async function ensureMePerson() {
  let meId = meSelect.value;
  if (meId) {
    const person = people.find((p) => p.id === meId);
    if (person) return person;
  }
  const name = prompt("Your name (for self-assign)?")?.trim();
  if (!name) throw new Error("Pick who you are first (I am…).");

  if (backend === "supabase-rich") {
    const person = await findOrCreatePerson(name);
    fillMeSelect();
    meSelect.value = person.id;
    localStorage.setItem(ME_KEY, person.id);
    syncComposerAdminUi();
    return person;
  }

  if (backend === "local") {
    const store = loadLocalV2();
    let person = store.people.find(
      (p) =>
        (p.displayName || p.display_name || "").toLowerCase() ===
        name.toLowerCase(),
    );
    if (!person) {
      person = {
        id: newId("person"),
        displayName: name,
        role: "child",
        color: pickDefaultPersonColor(
          store.people.map((p) => toPersonView(p)).filter(Boolean),
        ),
        active: true,
        createdAt: new Date().toISOString(),
      };
      store.people.push(person);
      saveLocalV2(store);
    }
    people = store.people.map((p) => toPersonView(p)).filter(Boolean);
    fillMeSelect();
    meSelect.value = person.id;
    localStorage.setItem(ME_KEY, person.id);
    syncComposerAdminUi();
    syncIdentityBackground();
    return toPersonView(person);
  }

  const person = {
    id: newId("person"),
    displayName: name,
    role: "child",
    color: pickDefaultPersonColor(people),
  };
  people = [...people.filter((p) => p.displayName !== name), person];
  fillMeSelect();
  meSelect.value = person.id;
  localStorage.setItem(ME_KEY, person.id);
  syncComposerAdminUi();
  syncIdentityBackground();
  return person;
}

async function addHouseholdPerson(nameEl, roleEl) {
  const nameInput =
    nameEl || document.querySelector("#personName");
  const roleInput =
    roleEl || document.querySelector("#personRole");
  const name = nameInput?.value?.trim() || "";
  if (!name) {
    setStatus("Enter a name to add a household person.");
    return;
  }
  const role = roleInput?.value || "child";
  try {
    if (backend === "supabase-rich") {
      const existing = people.find(
        (p) => p.displayName.toLowerCase() === name.toLowerCase(),
      );
      if (existing) {
        await updatePersonRole(existing.id, role);
      } else {
        await findOrCreatePerson(name, role);
      }
    } else if (backend === "local") {
      const store = loadLocalV2();
      const existing = store.people.find(
        (p) =>
          (p.displayName || p.display_name || "").toLowerCase() ===
          name.toLowerCase(),
      );
      if (existing) {
        existing.role = role;
      } else {
        store.people.push({
          id: newId("person"),
          displayName: name,
          role,
          color: pickDefaultPersonColor(
            store.people.map((p) => toPersonView(p)).filter(Boolean),
          ),
          active: true,
          createdAt: new Date().toISOString(),
        });
      }
      saveLocalV2(store);
      people = store.people.map((p) => toPersonView(p)).filter(Boolean);
      lastPointsResetAt =
        store.householdMeta?.lastPointsResetAt ?? lastPointsResetAt;
      pointsHistory = mapHistoryRows(store.pointsHistory ?? []);
      pointsAdjustments = mapAdjustmentRows(store.pointsAdjustments ?? []);
      scoreRows = computeScoreboard(
        people,
        store.completions,
        lastPointsResetAt,
        pointsAdjustments,
      );
    } else {
      setStatus("Adding people needs rich Supabase schema or local mode.");
      return;
    }
    if (nameInput) nameInput.value = "";
    fillMeSelect();
    writeSwrCache();
    setStatus(
      role === "parent"
        ? `Added ${name} as parent (admin). Select them under “I am”.`
        : `Added ${name}.`,
    );
    if (filter === "scores" || filter === "people" || filter === "manage") {
      render();
    }
  } catch (error) {
    setStatus(error.message);
  }
}

function syncEditDialogMode() {
  const duplicating = editMode === "duplicate";
  if (editSheetTitle) {
    editSheetTitle.textContent = duplicating
      ? "Duplicate task"
      : "Edit task";
  }
  if (editSheetSubtitle) {
    editSheetSubtitle.textContent = duplicating
      ? "Edit fields, then Save to create a new chore. The original stays as it is."
      : "Change anything about this chore.";
  }
  if (editDeleteBtn) {
    editDeleteBtn.hidden = duplicating;
    editDeleteBtn.disabled = duplicating;
  }
  if (editDuplicateBtn) {
    editDuplicateBtn.hidden = duplicating;
    editDuplicateBtn.disabled = duplicating;
  }
  if (editRefHint) {
    if (duplicating) {
      editRefHint.textContent = duplicateSourceRefPath
        ? "Reference photo will be copied — choose a file only to replace it."
        : "Optional: add a “what good looks like” photo.";
    } else if (pendingEdit?.referencePhotoPath) {
      editRefHint.textContent =
        "A reference photo is already set — choose a file only to replace it.";
    } else {
      editRefHint.textContent =
        "Optional: add a “what good looks like” photo.";
    }
  }
}

function resetEditDialogMode() {
  editMode = "edit";
  duplicateSourceRefPath = null;
  syncEditDialogMode();
}

function enterDuplicateEditMode() {
  if (!pendingEdit) return;
  if (backend === "api") {
    setStatus("Duplicate needs Supabase or local mode.");
    return;
  }
  editMode = "duplicate";
  duplicateSourceRefPath =
    pendingEdit.referencePhotoPath ||
    (pendingEdit.templateId
      ? templatesById.get(pendingEdit.templateId)?.reference_photo_path
      : null) ||
    null;
  editReferencePhotoInput.value = "";
  syncEditDialogMode();
  setStatus("Duplicating — edit fields, then Save to add a new task.");
  editTitleInput?.focus();
}

function openEditDialog(chore) {
  if (backend === "api") {
    setStatus("Edit needs Supabase or local mode.");
    return;
  }
  pendingEdit = chore;
  editMode = "edit";
  duplicateSourceRefPath = null;
  editTitleInput.value = chore.title || "";
  editDescriptionInput.value = chore.description || "";
  editAssigneeInput.value = chore.assignee || "";
  if (editCompleteByInput) {
    editCompleteByInput.value = completeByToLocalInput(chore.completeBy);
  }
  const uiKind = uiKindFromStored(
    chore.kind,
    chore.recurrenceInterval,
    chore.recurrenceUnit,
  );
  editKindInput.value = uiKind;
  const fallbackInterval =
    uiKind === "days_after"
      ? DEFAULT_DAYS_AFTER_INTERVAL
      : DEFAULT_PERIODIC_INTERVAL;
  editRecurrenceIntervalInput.value = String(
    chore.recurrenceInterval || fallbackInterval,
  );
  editRecurrenceUnitInput.value =
    uiKind === "days_after"
      ? "day"
      : chore.recurrenceUnit || DEFAULT_PERIODIC_UNIT;
  editPointsInput.value = String(
    chore.points ?? DEFAULT_TASK_POINTS,
  );
  editDueDateInput.value = chore.dueDate || "";
  editStepsInput.value = stepsToTextarea(chore.steps);
  editReferencePhotoInput.value = "";
  syncEditDialogMode();
  syncComposerAdminUi();
  if (typeof editDialog.showModal === "function") {
    editDialog.showModal();
  } else {
    void saveEditTask(chore, collectEditPayload());
  }
}

function collectEditPayload() {
  const selected = resolveKindSelection(
    editKindInput.value || "once",
    Number(editRecurrenceIntervalInput.value) || undefined,
    editRecurrenceUnitInput.value || DEFAULT_PERIODIC_UNIT,
  );
  const referenceFile = editReferencePhotoInput.files?.[0] ?? null;
  return {
    title: editTitleInput.value.trim(),
    description: editDescriptionInput.value.trim() || undefined,
    assignee: editAssigneeInput.value.trim() || undefined,
    completeBy: completeByFromLocalInput(editCompleteByInput?.value),
    kind: selected.kind,
    recurrenceInterval: selected.recurrenceInterval,
    recurrenceUnit: selected.recurrenceUnit,
    cooldownDays: selected.cooldownDays,
    points: Math.max(
      0,
      Math.floor(Number(editPointsInput.value) || DEFAULT_TASK_POINTS),
    ),
    dueDate: editDueDateInput.value || undefined,
    steps: parseSteps(editStepsInput.value),
    referenceFile,
    // Duplicate create: carry source reference when no replacement file.
    referencePhotoPath:
      !referenceFile && editMode === "duplicate" && duplicateSourceRefPath
        ? duplicateSourceRefPath
        : undefined,
  };
}

/** Same create path as New task — used by composer Add and Duplicate Save. */
async function createTaskFromPayload(payload) {
  if (backend === "supabase-rich") {
    const created = await addRichSupabase(payload);
    if (payload.assignee) await findOrCreatePerson(payload.assignee);
    return created;
  }
  if (backend === "supabase") {
    return addLegacySupabase(payload);
  }
  if (backend === "api") {
    const data = await api("api/chores", {
      method: "POST",
      body: JSON.stringify({
        title: payload.title,
        assignee: payload.assignee,
        dueDate: payload.dueDate,
      }),
    });
    return data.chore ? { ...data.chore, mode: "legacy" } : null;
  }
  if (backend !== "local") {
    throw new Error("Create needs Supabase or local mode.");
  }
  const store = loadLocalV2();
  const now = new Date().toISOString();
  let person = null;
  if (payload.assignee) {
    person = store.people.find(
      (p) =>
        (p.displayName || p.display_name || "").toLowerCase() ===
        payload.assignee.toLowerCase(),
    );
    if (!person) {
      person = {
        id: newId("person"),
        displayName: payload.assignee,
        role: "child",
        active: true,
        createdAt: now,
      };
      store.people.push(person);
    }
  }
  const templateId = newId("tmpl");
  let referencePath = null;
  if (payload.referenceFile) {
    referencePath = await fileToDataUrl(payload.referenceFile);
  } else if (payload.referencePhotoPath) {
    referencePath = payload.referencePhotoPath;
  }
  const recurrence = resolveRecurrence(
    payload.kind || "once",
    payload.recurrenceInterval,
    payload.recurrenceUnit,
  );
  store.templates.push({
    id: templateId,
    title: payload.title,
    description: payload.description,
    kind: payload.kind,
    recurrenceInterval: payload.recurrenceInterval,
    recurrenceUnit: payload.recurrenceUnit,
    cooldownDays: payload.cooldownDays ?? recurrence.cooldownDays,
    points: payload.points,
    steps: payload.steps,
    referencePhotoPath: referencePath,
    estimatedMinutes: 10,
    effortWeight: 1,
    createdFrom: "manual",
    active: true,
    createdAt: now,
  });
  const instanceId = newId("inst");
  store.instances.push({
    id: instanceId,
    templateId,
    title: payload.title,
    description: payload.description,
    status: person ? "assigned" : "open",
    assigneePersonId: person?.id,
    assignee: person?.displayName,
    dueDate: payload.dueDate,
    ...(person && payload.completeBy
      ? { completeBy: payload.completeBy }
      : {}),
    createdAt: now,
    source: "manual",
  });
  saveLocalV2(store);
  return instanceToView(
    {
      id: instanceId,
      template_id: templateId,
      title: payload.title,
      description: payload.description,
      status: person ? "assigned" : "open",
      assignee: person?.displayName,
      due_date: payload.dueDate,
      complete_by:
        person && payload.completeBy ? payload.completeBy : undefined,
      created_at: now,
    },
    {
      id: templateId,
      title: payload.title,
      kind: payload.kind,
      recurrence_interval: payload.recurrenceInterval,
      recurrence_unit: payload.recurrenceUnit,
      points: payload.points,
      steps: payload.steps,
      reference_photo_path: referencePath,
    },
  );
}

async function updateLocalTask(chore, input) {
  const store = loadLocalV2();
  const index = store.instances.findIndex((i) => i.id === chore.id);
  if (index < 0) throw new Error("Task not found");
  const kind = input.kind || "once";
  const recurrence = resolveRecurrence(
    kind,
    input.recurrenceInterval,
    input.recurrenceUnit,
  );
  const points = Math.max(
    0,
    Math.floor(Number(input.points ?? DEFAULT_TASK_POINTS)),
  );
  const title = input.title.trim();
  const description = input.description?.trim() || undefined;
  let person = null;
  if (input.assignee?.trim()) {
    person = store.people.find(
      (p) =>
        (p.displayName || p.display_name || "").toLowerCase() ===
        input.assignee.toLowerCase(),
    );
    if (!person) {
      person = {
        id: newId("person"),
        displayName: input.assignee.trim(),
        role: "child",
        active: true,
        createdAt: new Date().toISOString(),
      };
      store.people.push(person);
    }
  }
  let referencePath =
    chore.referencePhotoPath ||
    store.templates.find((t) => t.id === chore.templateId)?.referencePhotoPath;
  if (input.referenceFile) {
    referencePath = await fileToDataUrl(input.referenceFile);
  }
  if (chore.templateId) {
    const tIndex = store.templates.findIndex((t) => t.id === chore.templateId);
    if (tIndex >= 0) {
      store.templates[tIndex] = {
        ...store.templates[tIndex],
        title,
        description,
        kind,
        recurrenceInterval: recurrence.recurrenceInterval,
        recurrenceUnit: recurrence.recurrenceUnit,
        cooldownDays: recurrence.cooldownDays,
        points,
        steps: input.steps ?? [],
        referencePhotoPath: referencePath,
      };
    }
  }
  const current = store.instances[index];
  const openLike =
    current.status === "noticed" ||
    current.status === "open" ||
    current.status === "assigned";
  const next = {
    ...current,
    title,
    description,
    dueDate: input.dueDate,
  };
  if (openLike) {
    if (person) {
      next.status = "assigned";
      next.assigneePersonId = person.id;
      next.assignee = person.displayName;
      next.assignedAt = new Date().toISOString();
      next.completeBy = input.completeBy;
    } else {
      next.status = current.status === "noticed" ? "noticed" : "open";
      delete next.assigneePersonId;
      delete next.assignee;
      delete next.assignedAt;
      delete next.completeBy;
      delete next.complete_by;
    }
  }
  store.instances[index] = next;
  saveLocalV2(store);
  const template = store.templates.find((t) => t.id === next.templateId) || null;
  const templateRow = template
    ? {
        id: template.id,
        title: template.title,
        description: template.description,
        kind: template.kind,
        recurrence_interval: template.recurrenceInterval,
        recurrence_unit: template.recurrenceUnit,
        points: template.points,
        steps: template.steps ?? [],
        reference_photo_path: template.referencePhotoPath,
      }
    : null;
  return instanceToView(
    {
      id: next.id,
      title: next.title,
      description: next.description,
      status: next.status,
      assignee: next.assignee,
      assignee_person_id: next.assigneePersonId ?? next.assignee_person_id,
      due_date: next.dueDate ?? next.due_date,
      due_at: next.dueAt ?? next.due_at,
      complete_by: next.completeBy ?? next.complete_by,
      created_at: next.createdAt ?? next.created_at,
      completed_at: next.completedAt ?? next.completed_at,
      template_id: next.templateId ?? next.template_id,
    },
    templateRow,
    store.completions,
  );
}

async function updateLegacyTask(chore, input) {
  return updateLegacySupabase(chore.id, {
    title: input.title.trim(),
    assignee: input.assignee?.trim() || "",
    dueDate: input.dueDate || "",
  });
}

async function saveDuplicateTask(input) {
  if (!input.title) {
    setStatus("Title is required.", { tone: "error" });
    if (typeof editDialog.showModal === "function") editDialog.showModal();
    return;
  }
  const holdError = assignmentHoldError(input.assignee, input.completeBy);
  if (holdError) {
    setStatus(holdError, { tone: "error" });
    if (typeof editDialog.showModal === "function") editDialog.showModal();
    return;
  }
  const source = pendingEdit;
  pendingEdit = null;
  editMode = "edit";
  duplicateSourceRefPath = null;
  try {
    setStatus("Creating copy…");
    const created = await createTaskFromPayload(input);
    if (!created?.id) {
      throw new Error("Save returned no task — nothing was added.");
    }
    showCreatedTaskOnList(created);
    setStatus(`Duplicated “${created.title}”.`, { tone: "ok" });
    // Bump epoch so a stale poll cannot drop the new row / flash ghosts.
    loadEpoch += 1;
    try {
      await loadChores({ quiet: true });
      showCreatedTaskOnList(created);
    } catch (refreshError) {
      console.warn("Refresh after duplicate failed", refreshError);
      showCreatedTaskOnList(created);
    }
  } catch (error) {
    pendingEdit = source;
    editMode = "duplicate";
    duplicateSourceRefPath =
      input.referencePhotoPath ||
      source?.referencePhotoPath ||
      null;
    syncEditDialogMode();
    setStatus(error.message, { tone: "error" });
    if (typeof editDialog.showModal === "function") editDialog.showModal();
  }
}

async function saveEditTask(chore, input) {
  if (editMode === "duplicate") {
    await saveDuplicateTask(input);
    return;
  }
  if (!input.title) {
    pendingEdit = chore;
    setStatus("Title is required.", { tone: "error" });
    if (typeof editDialog.showModal === "function") editDialog.showModal();
    return;
  }
  const holdError = assignmentHoldError(input.assignee, input.completeBy);
  if (holdError) {
    pendingEdit = chore;
    setStatus(holdError, { tone: "error" });
    if (typeof editDialog.showModal === "function") editDialog.showModal();
    return;
  }
  pendingEdit = null;
  try {
    setStatus("Saving changes…");
    let updated = null;
    if (backend === "supabase-rich") {
      updated = await updateRichTask(chore, input);
    } else if (backend === "local") {
      updated = await updateLocalTask(chore, input);
    } else if (backend === "supabase") {
      updated = await updateLegacyTask(chore, input);
    } else {
      throw new Error("Edit needs Supabase or local mode.");
    }
    if (updated) applyEditedChoreLocally(updated);
    setStatus("Task updated.", { tone: "ok" });
    // Bump epoch so any in-flight poll cannot overwrite this paint with pre-edit rows.
    loadEpoch += 1;
    await loadChores({ quiet: true });
  } catch (error) {
    pendingEdit = chore;
    setStatus(error.message, { tone: "error" });
    if (typeof editDialog.showModal === "function") editDialog.showModal();
  }
}

/** Soft-delete: deactivate template (if any) and retire live instances. */
async function deleteRichTask(chore) {
  const now = new Date().toISOString();
  if (chore.templateId) {
    await supabaseRequest(
      `task_templates?id=eq.${encodeURIComponent(chore.templateId)}`,
      {
        method: "PATCH",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify({ active: false }),
      },
    );
    const prev = templatesById.get(chore.templateId);
    if (prev) templatesById.set(chore.templateId, { ...prev, active: false });
    await supabaseRequest(
      `task_instances?template_id=eq.${encodeURIComponent(chore.templateId)}&status=in.(noticed,open,assigned,waiting)`,
      {
        method: "PATCH",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify({ status: "retired" }),
      },
    );
  } else {
    await supabaseRequest(
      `task_instances?id=eq.${encodeURIComponent(chore.id)}`,
      {
        method: "PATCH",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify({ status: "retired" }),
      },
    );
  }
  try {
    await supabaseRequest(`chores?id=eq.${encodeURIComponent(chore.id)}`, {
      method: "PATCH",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({ status: "done", completed_at: now }),
    });
  } catch {
    /* optional legacy mirror */
  }
}

function deleteLocalTask(chore) {
  const store = loadLocalV2();
  if (chore.templateId) {
    store.templates = store.templates.map((row) =>
      row.id === chore.templateId ? { ...row, active: false } : row,
    );
    store.instances = store.instances.map((row) => {
      const templateId = row.templateId ?? row.template_id;
      if (
        templateId === chore.templateId &&
        isLiveInstanceStatus(row.status)
      ) {
        return { ...row, status: "retired" };
      }
      return row;
    });
  } else {
    store.instances = store.instances.map((row) =>
      row.id === chore.id ? { ...row, status: "retired" } : row,
    );
  }
  saveLocalV2(store);
}

function applyDeletedChoreLocally(chore) {
  if (!chore?.id) return;
  const templateId = chore.templateId;
  chores = chores.filter((row) => {
    if (templateId && row.templateId === templateId) return false;
    return row.id !== chore.id;
  });
  recentCreates.delete(String(chore.id));
  lastBoardFingerprint = boardFingerprint();
  writeSwrCache();
  render();
}

async function deleteEditTask(chore) {
  if (!chore) return;
  if (editMode === "duplicate") return;
  const label = chore.title ? `"${chore.title}"` : "this task";
  const ok = window.confirm(
    `Delete ${label}? It will leave the Open list. Completion history is kept.`,
  );
  if (!ok) return;
  pendingEdit = null;
  resetEditDialogMode();
  editDialog?.close();
  try {
    setStatus("Deleting…");
    if (backend === "supabase-rich") {
      await deleteRichTask(chore);
    } else if (backend === "local") {
      deleteLocalTask(chore);
    } else if (backend === "supabase") {
      await supabaseRequest(`chores?id=eq.${encodeURIComponent(chore.id)}`, {
        method: "DELETE",
        headers: { Prefer: "return=minimal" },
      });
    } else {
      throw new Error("Delete needs Supabase or local mode.");
    }
    applyDeletedChoreLocally(chore);
    setStatus("Task deleted.", { tone: "ok" });
    loadEpoch += 1;
    await loadChores({ quiet: true });
  } catch (error) {
    pendingEdit = chore;
    setStatus(error.message, { tone: "error" });
    if (typeof editDialog.showModal === "function") editDialog.showModal();
  }
}

async function claimChore(chore) {
  try {
    if (backend === "supabase-rich") {
      await ensureMePerson();
      await selfAssignRich(chore);
    } else if (backend === "local") {
      const person = await ensureMePerson();
      const store = loadLocalV2();
      const index = store.instances.findIndex((i) => i.id === chore.id);
      if (index < 0) throw new Error("Task not found");
      store.instances[index] = {
        ...store.instances[index],
        status: "assigned",
        assigneePersonId: person.id,
        assignee: person.displayName,
        assignedAt: new Date().toISOString(),
      };
      delete store.instances[index].completeBy;
      delete store.instances[index].complete_by;
      saveLocalV2(store);
    } else if (backend === "supabase") {
      const name =
        (await ensureMePerson().catch(() => null))?.displayName ||
        prompt("Your name for this claim?")?.trim();
      if (!name) throw new Error("Need a name to claim.");
      await updateLegacySupabase(chore.id, { assignee: name });
    } else {
      setStatus("Self-assign needs Supabase rich schema or local mode.");
      return;
    }
    setStatus("Claimed.");
    await loadChores({ quiet: true });
  } catch (error) {
    setStatus(error.message);
  }
}

async function assessChore(chore, decision) {
  try {
    if (!isAdmin()) {
      throw new Error("Admin mode required to assess completions.");
    }
    if (backend === "supabase-rich") {
      await assessRich(chore, decision);
    } else if (backend === "local") {
      const store = loadLocalV2();
      const assessor = currentPerson();
      const index = store.completions.findIndex((c) => c.id === chore.completionId);
      if (index < 0) throw new Error("No completion to assess.");
      const template = store.templates.find(
        (t) => t.id === (chore.templateId || store.completions[index].templateId),
      );
      const award =
        decision === "approved"
          ? Number(template?.points ?? chore.points ?? DEFAULT_TASK_POINTS)
          : 0;
      store.completions[index] = {
        ...store.completions[index],
        assessmentStatus: decision,
        pointsAwarded: award,
        assessedByPersonId: assessor?.id,
        assessedAt: new Date().toISOString(),
      };
      saveLocalV2(store);
    } else {
      throw new Error("Assessment needs rich schema or local mode.");
    }
    setStatus(
      decision === "approved"
        ? "Approved — points added to the scoreboard."
        : "Rejected — no points awarded.",
    );
    await loadChores({ quiet: true });
  } catch (error) {
    setStatus(error.message);
  }
}

function onCheckClick(chore) {
  if (chore.status === "done" || chore.instanceStatus === "done") {
    if (isAdmin()) void reopenChore(chore);
    return;
  }
  if (chore.instanceStatus === "waiting") {
    setStatus("This task is resting until its next due date.");
    return;
  }
  openMarkDoneDialog(chore);
}

function openMarkDoneDialog(chore, { share = false } = {}) {
  pendingComplete = chore;
  completeTitleEl.textContent = chore.title;
  fillCompletePersonSelect();
  const restricted = isRestrictedSession();
  if (restricted) {
    completePersonSelect.value = session.personId;
    share = false;
  } else if (chore.assigneePersonId && people.some((p) => p.id === chore.assigneePersonId)) {
    completePersonSelect.value = chore.assigneePersonId;
  } else if (meSelect?.value) {
    completePersonSelect.value = meSelect.value;
  }
  completePersonSelect.disabled = restricted;
  document
    .querySelector("#share-complete-block")
    ?.classList.toggle("hidden", restricted);
  completeMinutesInput.value = "";
  completeDifficultyInput.value = "";
  resetProofCameraUi();
  if (shareEnabledInput) {
    shareEnabledInput.checked = Boolean(share);
    shareEnabledInput.disabled = shareTablesMissing;
  }
  syncShareCompleteFields();
  if (shareTablesMissing && shareSplitStatus) {
    shareSplitStatus.textContent = shareSqlReminder();
  }
  if (typeof completeDialog.showModal === "function") {
    completeDialog.showModal();
  } else {
    void finishComplete(chore, {
      personId: completePersonSelect.value || meSelect.value || null,
    });
  }
}

async function reopenChore(chore) {
  try {
    if (backend === "supabase-rich") {
      await reopenRich(chore);
    } else if (backend === "supabase") {
      await updateLegacySupabase(chore.id, { status: "open" });
    } else if (backend === "api") {
      await api(`api/chores/${encodeURIComponent(chore.id)}`, {
        method: "PATCH",
        body: JSON.stringify({ status: "open" }),
      });
    } else {
      const store = loadLocalV2();
      const index = store.instances.findIndex((i) => i.id === chore.id);
      if (index < 0) throw new Error("Task not found");
      const next = { ...store.instances[index], status: "open" };
      delete next.completedAt;
      delete next.completed_at;
      store.instances[index] = next;
      saveLocalV2(store);
    }
    setStatus("Reopened.");
    await loadChores({ quiet: true });
  } catch (error) {
    setStatus(error.message);
  }
}

async function finishComplete(chore, options = {}) {
  const proofFile = options.proofFile ?? null;
  const personId = options.personId || null;
  const actualMinutes = options.actualMinutes;
  const feltDifficulty = options.feltDifficulty;
  const shareParticipants = options.shareParticipants ?? null;
  const sharing =
    Array.isArray(shareParticipants) && shareParticipants.length >= 2;
  try {
    if (personId) {
      meSelect.value = personId;
      localStorage.setItem(ME_KEY, personId);
      syncComposerAdminUi();
    }
    if (backend === "supabase-rich") {
      await completeRich(chore, {
        proofFile,
        personId,
        actualMinutes,
        feltDifficulty,
        shareParticipants,
      });
    } else if (backend === "supabase") {
      const person = people.find((p) => p.id === personId);
      await updateLegacySupabase(chore.id, {
        status: "done",
        ...(person ? { assignee: person.displayName } : {}),
      });
    } else if (backend === "api") {
      await api(`api/chores/${encodeURIComponent(chore.id)}`, {
        method: "PATCH",
        body: JSON.stringify({ status: "done" }),
      });
    } else {
      const store = loadLocalV2();
      const index = store.instances.findIndex((i) => i.id === chore.id);
      if (index < 0) throw new Error("Task not found");
      const now = new Date().toISOString();
      const current = store.instances[index];
      const person = personId
        ? store.people.find((p) => p.id === personId)
        : null;
      store.instances[index] = {
        ...current,
        status: "done",
        completedAt: now,
        ...(person
          ? {
              assigneePersonId: person.id,
              assignee: person.displayName ?? person.display_name,
            }
          : {}),
      };
      let proofPath = null;
      if (proofFile) {
        proofPath = await fileToDataUrl(proofFile);
      }
      const awardNow = autoApproveOnComplete() && !sharing;
      const template = store.templates.find((t) => t.id === chore.templateId);
      const totalPoints = Math.max(
        0,
        Math.floor(
          Number(template?.points ?? chore.points ?? DEFAULT_TASK_POINTS),
        ),
      );
      const award = awardNow ? totalPoints : undefined;
      const completionId = newId("comp");
      store.completions.push({
        id: completionId,
        instanceId: chore.id,
        templateId: chore.templateId,
        personId: personId || undefined,
        completedAt: now,
        actualMinutes: actualMinutes ?? undefined,
        feltDifficulty: feltDifficulty ?? undefined,
        proofPhotoPath: proofPath || undefined,
        proofExpiresAt: proofPath ? proofExpiresAt(now) : undefined,
        assessmentStatus: awardNow ? "approved" : "pending",
        ...(awardNow
          ? {
              pointsAwarded: award,
              assessedByPersonId: personId || undefined,
              assessedAt: now,
            }
          : {}),
        createdAt: now,
      });
      if (sharing) {
        const negotiationId = newId("share");
        store.shareNegotiations = [
          ...(store.shareNegotiations ?? []),
          {
            id: negotiationId,
            instanceId: chore.id,
            completionId,
            proposerPersonId: personId,
            status: "pending_agreement",
            totalPoints,
            participantCount: shareParticipants.length,
            disagreeCount: 0,
            round: 1,
            createdAt: now,
            updatedAt: now,
          },
        ];
        store.shareAllocations = [
          ...(store.shareAllocations ?? []),
          ...shareParticipants.map((part) => ({
            id: newId("salloc"),
            negotiationId,
            personId: part.personId,
            sharePercent: part.sharePercent,
            points: null,
            response: part.personId === personId ? "agree" : null,
            respondedAt: part.personId === personId ? now : null,
            awardCompletionId: null,
            createdAt: now,
          })),
        ];
      }
      if (chore.templateId) {
        store.instances = store.instances.map((row) => {
          const templateId = row.templateId ?? row.template_id;
          if (
            templateId === chore.templateId &&
            row.id !== chore.id &&
            isOpenLikeInstanceStatus(row.status)
          ) {
            return { ...row, status: "retired" };
          }
          return row;
        });
      }
      if (template && template.kind !== "once" && template.active !== false) {
        const hasLive = store.instances.some((row) => {
          const templateId = row.templateId ?? row.template_id;
          return (
            templateId === template.id &&
            row.id !== chore.id &&
            isLiveInstanceStatus(row.status)
          );
        });
        if (!hasLive) {
          const dueAt = nextDueAt(
            now,
            template.kind,
            template.recurrenceInterval ?? template.recurrence_interval,
            template.recurrenceUnit ?? template.recurrence_unit,
          );
          store.instances.push({
            id: newId("inst"),
            templateId: template.id,
            title: template.title,
            status: "waiting",
            dueAt,
            openedAt: now,
            createdAt: now,
            source: "schedule",
            estimatedMinutes: template.estimatedMinutes ?? 10,
          });
        }
      }
      saveLocalV2(store);
    }
    // Drop optimistic create pin so quiet reload cannot re-inject the
    // pre-complete open row (fingerprint would match and skip re-render).
    recentCreates.delete(String(chore.id));
    const awarded = autoApproveOnComplete() && !sharing;
    const pts = awarded ? awardPointsForChore(chore) : 0;
    setStatus(
      sharing
        ? "Marked done — shared points wait until everyone Agrees."
        : awarded
          ? proofFile
            ? `Marked done (+${pts} pts, proof ~${PROOF_TTL_DAYS} days).`
            : `Marked done — +${pts} pts on this week’s scoreboard.`
          : proofFile
            ? `Marked done (proof kept ~${PROOF_TTL_DAYS} days). Pending assessment.`
            : "Marked done. Pending assessment.",
    );
    await loadChores({ quiet: true });
  } catch (error) {
    setStatus(error.message);
  } finally {
    stopProofCamera();
  }
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Could not read photo"));
    reader.readAsDataURL(file);
  });
}

document.querySelector("#complete-confirm")?.addEventListener("click", () => {
  if (!pendingComplete) return;
  const personId = completePersonSelect.value;
  if (!personId) {
    setStatus("Choose who did it before marking done.");
    if (proofCameraStatus) {
      proofCameraStatus.textContent = "Pick a name under “Who did it?”.";
    }
    completePersonSelect.focus();
    return;
  }
  if (people.length === 0) {
    setStatus("Add a person under People first.");
    return;
  }
  let shareParticipants = null;
  if (shareEnabledInput?.checked && !isRestrictedSession()) {
    if (shareTablesMissing && backend === "supabase-rich") {
      setStatus(shareSqlReminder());
      return;
    }
    const draft = normalizeShareDraft(
      readSharePeopleDraft(sharePeopleList, personId),
      personId,
    );
    if (!draft.ok) {
      setStatus(draft.error);
      if (shareSplitStatus) shareSplitStatus.textContent = draft.error;
      return;
    }
    shareParticipants = draft.participants;
  }
  const chore = pendingComplete;
  const file = proofCapturedFile || proofPhotoInput.files?.[0] || null;
  const minutesRaw = completeMinutesInput.value.trim();
  const actualMinutes = minutesRaw
    ? Math.max(1, Math.floor(Number(minutesRaw)))
    : undefined;
  const feltDifficulty = completeDifficultyInput.value || undefined;
  pendingComplete = null;
  completeDialog.close();
  void finishComplete(chore, {
    proofFile: file,
    personId,
    actualMinutes,
    feltDifficulty,
    shareParticipants,
  });
});

document.querySelector("#complete-cancel")?.addEventListener("click", () => {
  pendingComplete = null;
  if (shareEnabledInput) shareEnabledInput.checked = false;
  stopProofCamera();
  completeDialog.close();
});

shareEnabledInput?.addEventListener("change", () => {
  syncShareCompleteFields();
});

completePersonSelect?.addEventListener("change", () => {
  if (shareEnabledInput?.checked) syncShareCompleteFields();
});

document.querySelector("#share-renegotiate-cancel")?.addEventListener("click", () => {
  pendingRenegotiateNegotiationId = null;
  shareRenegotiateDialog?.close();
});

document.querySelector("#share-renegotiate-save")?.addEventListener("click", () => {
  void (async () => {
    const negotiationId = pendingRenegotiateNegotiationId;
    if (!negotiationId) return;
    const negotiation = toShareNegotiationView(
      (shareNegotiations ?? []).find((n) => n.id === negotiationId),
    );
    const me = currentPerson();
    const proposerId = me?.id || negotiation?.proposerPersonId;
    const draft = normalizeShareDraft(
      readSharePeopleDraft(shareRenegotiatePeople, proposerId),
      proposerId,
    );
    if (!draft.ok) {
      if (shareRenegotiateStatus) shareRenegotiateStatus.textContent = draft.error;
      setStatus(draft.error);
      return;
    }
    try {
      if (backend === "supabase-rich") {
        await renegotiateShareRich(negotiationId, draft.participants);
      } else if (backend === "local") {
        await renegotiateShareLocal(negotiationId, draft.participants);
      } else {
        throw new Error("Share renegotiation needs rich schema or local mode.");
      }
      pendingRenegotiateNegotiationId = null;
      shareRenegotiateDialog?.close();
      closeTaskCard();
      setStatus("New split proposed — waiting for Agree.");
      await loadChores({ quiet: true });
    } catch (error) {
      setStatus(error.message);
      if (shareRenegotiateStatus) {
        shareRenegotiateStatus.textContent = error.message;
      }
    }
  })();
});

document.querySelector("#share-disagree-cancel")?.addEventListener("click", () => {
  pendingDisagreeNegotiationId = null;
  shareDisagreeDialog?.close();
});

document.querySelector("#share-disagree-confirm")?.addEventListener("click", () => {
  void (async () => {
    const negotiationId = pendingDisagreeNegotiationId;
    const me = currentPerson();
    if (!negotiationId || !me?.id) {
      setStatus("Set “I am” before Disagree.");
      return;
    }
    try {
      let result;
      if (backend === "supabase-rich") {
        result = await disagreeShareRich(negotiationId, me.id);
      } else if (backend === "local") {
        result = await disagreeShareLocal(negotiationId, me.id);
      } else {
        throw new Error("Share Disagree needs rich schema or local mode.");
      }
      pendingDisagreeNegotiationId = null;
      shareDisagreeDialog?.close();
      closeTaskCard();
      setStatus(
        result.voided
          ? "Too many Disagrees — shared points voided (0 for everyone)."
          : `Disagreed (${result.disagreeCount}). Propose a new split.`,
      );
      await loadChores({ quiet: true });
    } catch (error) {
      setStatus(error.message);
    }
  })();
});

completeDialog.addEventListener("close", () => {
  stopProofCamera();
});

// Prevent accidental Enter submits from closing without validation.
completeForm.addEventListener("submit", (event) => {
  event.preventDefault();
});

proofOpenCameraBtn?.addEventListener("click", () => {
  void startProofCamera();
});

proofShutterBtn?.addEventListener("click", () => {
  void shutterProofCamera().catch((error) => {
    if (proofCameraStatus) proofCameraStatus.textContent = error.message;
  });
});

proofRetakeBtn?.addEventListener("click", () => {
  resetProofCameraUi();
  void startProofCamera();
});

proofPickFileBtn?.addEventListener("click", () => {
  stopProofCamera();
  proofPhotoInput?.click();
});

proofPhotoInput?.addEventListener("change", () => {
  const file = proofPhotoInput.files?.[0] ?? null;
  proofCapturedFile = file;
  if (file && proofPreview) {
    proofPreview.src = URL.createObjectURL(file);
    proofPreview.classList.remove("hidden");
    proofVideo?.classList.add("hidden");
    proofCameraStage?.classList.add("is-live");
    proofOpenCameraBtn?.classList.add("hidden");
    proofShutterBtn?.classList.add("hidden");
    proofRetakeBtn?.classList.remove("hidden");
    if (proofCameraStatus) {
      proofCameraStatus.textContent = "Photo ready from library.";
    }
  }
});

referenceOpenCameraBtn?.addEventListener("click", () => {
  void (async () => {
    if (!canUseGetUserMedia()) {
      referencePhotoInput?.click();
      if (referenceCameraStatus) {
        referenceCameraStatus.textContent =
          "In-page camera unavailable — use the file picker.";
      }
      return;
    }
    const file = await openSharedCamera();
    if (file) {
      assignFileToInput(referencePhotoInput, file);
      if (referenceCameraStatus) {
        referenceCameraStatus.textContent = "Reference photo captured.";
      }
    }
  })();
});

editReferenceOpenCameraBtn?.addEventListener("click", () => {
  void (async () => {
    if (!canUseGetUserMedia()) {
      editReferencePhotoInput?.click();
      return;
    }
    const file = await openSharedCamera();
    if (file) {
      assignFileToInput(editReferencePhotoInput, file);
      editRefHint.textContent = "New reference photo captured — save to keep it.";
    }
  })();
});

sharedShutterBtn?.addEventListener("click", () => {
  void (async () => {
    if (!sharedVideo || !sharedCanvas || !sharedStream) return;
    const width = sharedVideo.videoWidth || 1280;
    const height = sharedVideo.videoHeight || 960;
    sharedCanvas.width = width;
    sharedCanvas.height = height;
    const ctx = sharedCanvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(sharedVideo, 0, 0, width, height);
    const file = await canvasToImageFile(
      sharedCanvas,
      `reference_${Date.now()}.jpg`,
    );
    sharedCapturedFile = file;
    sharedPreview.src = URL.createObjectURL(file);
    sharedPreview.classList.remove("hidden");
    sharedVideo.classList.add("hidden");
    stopSharedCamera();
    sharedShutterBtn.classList.add("hidden");
    sharedRetakeBtn.classList.remove("hidden");
    sharedKeepBtn.classList.remove("hidden");
    if (sharedCameraStatus) {
      sharedCameraStatus.textContent = "Keep this photo or retake.";
    }
  })();
});

sharedRetakeBtn?.addEventListener("click", () => {
  sharedCapturedFile = null;
  sharedPreview?.classList.add("hidden");
  sharedKeepBtn?.classList.add("hidden");
  sharedRetakeBtn?.classList.add("hidden");
  sharedShutterBtn?.classList.remove("hidden");
  void (async () => {
    try {
      sharedStream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: { facingMode: { ideal: "environment" } },
      });
      sharedVideo.srcObject = sharedStream;
      sharedVideo.classList.remove("hidden");
      await sharedVideo.play().catch(() => {});
    } catch (error) {
      if (sharedCameraStatus) {
        sharedCameraStatus.textContent = error.message;
      }
    }
  })();
});

sharedKeepBtn?.addEventListener("click", () => {
  const file = sharedCapturedFile;
  sharedCapturedFile = null;
  closeSharedCamera(file);
});

sharedCancelBtn?.addEventListener("click", () => {
  sharedCapturedFile = null;
  closeSharedCamera(null);
});

cameraDialog?.addEventListener("close", () => {
  if (sharedCameraResolve) {
    sharedCapturedFile = null;
    closeSharedCamera(null);
  } else {
    stopSharedCamera();
  }
});

// ---------------------------------------------------------------------------
// Accounts: login screen, session, password change / reset
// ---------------------------------------------------------------------------

function isLocked() {
  return document.body.classList.contains("is-locked");
}

function setLocked(locked) {
  document.body.classList.toggle("is-locked", locked);
  loginScreen?.classList.toggle("hidden", !locked);
}

function syncAccountUi() {
  const signedIn = accountsEnabled && Boolean(session);
  adminHint?.classList.toggle("hidden", accountsEnabled || (!ADMIN_UI_MODE && !isAdmin()));
  accountBar?.classList.toggle("hidden", !signedIn);
  if (signedIn && accountNameEl) {
    accountNameEl.textContent = `Signed in as ${session.displayName} · ${roleLabel(session.role)}`;
  }
  passwordNudge?.classList.toggle("hidden", !(signedIn && session.mustChangePassword));
  newTaskToggle?.classList.toggle("hidden", !isAdmin());
  for (const button of filterButtons) {
    const adminOnly =
      button.dataset.filter === "people" || button.dataset.filter === "manage";
    button.classList.toggle("hidden", adminOnly && !isAdmin());
  }
}

function enforceRoleTabs() {
  if (isAdmin() || (filter !== "people" && filter !== "manage")) return;
  filter = "open";
  filterButtons.forEach((item) => {
    const active = item.dataset.filter === "open";
    item.classList.toggle("is-active", active);
    item.setAttribute("aria-selected", active ? "true" : "false");
  });
}

function isMissingRpcError(error) {
  return (
    String(error?.code || "") === "PGRST202" ||
    error?.status === 404 ||
    /Could not find the function/i.test(String(error?.message || ""))
  );
}

function accountErrorMessage(result) {
  const error = result?.error;
  if (error === "locked") {
    const mins = Math.max(1, Math.ceil(Number(result.retry_after_seconds || 60) / 60));
    return `Too many wrong tries. Try again in ${mins} minute${mins === 1 ? "" : "s"}.`;
  }
  if (error === "invalid") {
    const left = result.attempts_left;
    return typeof left === "number" && left <= 3
      ? `Wrong password. ${left} ${left === 1 ? "try" : "tries"} left before a short lock.`
      : "Wrong password.";
  }
  if (error === "wrong_current") return "Current password is wrong.";
  if (error === "weak") return result.message || "Pick a different password.";
  if (error === "forbidden") return "Only parents can do that.";
  if (error === "expired") return "Signed out — sign in again.";
  return "Something went wrong — try again.";
}

function renderLoginPeople() {
  if (!loginPeopleEl) return;
  loginPeopleEl.innerHTML = "";
  for (const person of loginPeople) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "login-person";
    btn.setAttribute("role", "listitem");
    const dot = document.createElement("span");
    dot.className = "login-dot";
    dot.setAttribute("aria-hidden", "true");
    dot.style.setProperty(
      "--dot-color",
      normalizePersonColor(person.color) || defaultColorForId(person.id),
    );
    const name = document.createElement("span");
    name.className = "login-person-name";
    name.textContent = person.display_name;
    const role = document.createElement("span");
    role.className = "login-person-role";
    role.textContent = roleLabel(person.role);
    btn.append(dot, name, role);
    btn.addEventListener("click", () => selectLoginPerson(person));
    loginPeopleEl.append(btn);
  }
}

function showLoginPicker() {
  loginSelectedId = null;
  loginForm?.classList.add("hidden");
  loginPeopleEl?.classList.remove("hidden");
  if (loginIntroEl) {
    loginIntroEl.textContent =
      loginPeople.length > 0
        ? "Tap your name, then enter your password."
        : "Can’t reach the household list — check your connection, then reload.";
  }
  if (loginStatusEl) loginStatusEl.textContent = "";
}

function selectLoginPerson(person) {
  loginSelectedId = person.id;
  if (loginSelectedName) loginSelectedName.textContent = person.display_name;
  loginSelectedDot?.style.setProperty(
    "--dot-color",
    normalizePersonColor(person.color) || defaultColorForId(person.id),
  );
  if (loginUsernameInput) loginUsernameInput.value = person.display_name;
  loginPeopleEl?.classList.add("hidden");
  loginForm?.classList.remove("hidden");
  if (loginIntroEl) loginIntroEl.textContent = "Enter your password.";
  if (loginStatusEl) {
    loginStatusEl.textContent = "";
    loginStatusEl.classList.remove("is-ok");
  }
  if (loginPasswordInput) {
    loginPasswordInput.value = "";
    requestAnimationFrame(() => loginPasswordInput.focus());
  }
}

function waitForLogin() {
  setLocked(true);
  renderLoginPeople();
  showLoginPicker();
  return new Promise((resolve) => {
    loginResolve = resolve;
  });
}

async function submitLogin(event) {
  event.preventDefault();
  if (!loginSelectedId) return;
  const password = loginPasswordInput?.value ?? "";
  if (!password) {
    if (loginStatusEl) loginStatusEl.textContent = "Enter your password.";
    loginPasswordInput?.focus();
    return;
  }
  if (loginSubmitBtn) loginSubmitBtn.disabled = true;
  if (loginStatusEl) {
    loginStatusEl.textContent = "Signing in…";
    loginStatusEl.classList.add("is-ok");
  }
  try {
    const result = await supabaseRpc("chores_login", {
      p_person_id: loginSelectedId,
      p_password: password,
      p_user_agent: navigator.userAgent.slice(0, 300),
    });
    if (!result?.ok) {
      if (loginStatusEl) {
        loginStatusEl.classList.remove("is-ok");
        loginStatusEl.textContent = accountErrorMessage(result);
      }
      loginPasswordInput?.select();
      return;
    }
    saveSession(sessionFromRpc(result.token, result));
    localStorage.setItem(ME_KEY, session.personId);
    if (loginPasswordInput) loginPasswordInput.value = "";
    setLocked(false);
    const resolve = loginResolve;
    loginResolve = null;
    resolve?.();
  } catch (error) {
    if (loginStatusEl) {
      loginStatusEl.classList.remove("is-ok");
      loginStatusEl.textContent = `Could not sign in: ${error.message}`;
    }
  } finally {
    if (loginSubmitBtn) loginSubmitBtn.disabled = false;
  }
}

/**
 * Decide whether this deploy has accounts (accounts.sql pasted) and make sure
 * a valid session exists before any board read.
 */
async function initAccounts() {
  const forceLocal =
    new URLSearchParams(location.search).get("local") === "1" ||
    localStorage.getItem("chores.forceLocal") === "1";
  if (forceLocal || !supabaseConfigured()) {
    accountsEnabled = false;
    return;
  }
  let list;
  try {
    list = await supabaseRpc("chores_login_people", {});
  } catch (error) {
    if (isMissingRpcError(error)) {
      accountsEnabled = false;
      localStorage.removeItem(ACCOUNTS_SEEN_KEY);
      return;
    }
    console.warn("Accounts check failed", error);
    accountsEnabled = localStorage.getItem(ACCOUNTS_SEEN_KEY) === "1";
    if (accountsEnabled && !session) {
      loginPeople = [];
      await waitForLogin();
    }
    return;
  }
  accountsEnabled = true;
  localStorage.setItem(ACCOUNTS_SEEN_KEY, "1");
  loginPeople = Array.isArray(list) ? list : [];
  if (session) {
    try {
      const result = await supabaseRpc("chores_session", { p_token: session.token });
      if (result?.ok) {
        saveSession(sessionFromRpc(session.token, result));
        return;
      }
    } catch (error) {
      console.warn("Session check failed; keeping this device signed in", error);
      return;
    }
    saveSession(null);
    localStorage.removeItem(SWR_CACHE_KEY);
  }
  await waitForLogin();
}

function signOutLocally() {
  saveSession(null);
  localStorage.removeItem(SWR_CACHE_KEY);
  localStorage.removeItem(ME_KEY);
  if (pollTimer) clearInterval(pollTimer);
  pollTimer = null;
}

/** @returns {Promise<boolean>} true when the session is gone (page reloads to login). */
async function handleSessionLost() {
  if (!accountsEnabled) return false;
  if (sessionLostHandling) return true;
  sessionLostHandling = true;
  try {
    if (session) {
      try {
        const result = await supabaseRpc("chores_session", { p_token: session.token });
        if (result?.ok) return false;
      } catch {
        return false;
      }
    }
    signOutLocally();
    location.reload();
    return true;
  } finally {
    sessionLostHandling = false;
  }
}

async function logout() {
  const token = session?.token;
  try {
    if (token) await supabaseRpc("chores_logout", { p_token: token });
  } catch (error) {
    console.warn("Logout RPC failed; clearing this device anyway", error);
  }
  signOutLocally();
  location.reload();
}

function openAccountDialog() {
  if (!session || !accountDialog) return;
  if (accountSubtitle) {
    accountSubtitle.textContent = `Signed in as ${session.displayName} · ${roleLabel(session.role)}`;
  }
  if (accountUsernameInput) accountUsernameInput.value = session.displayName;
  for (const input of [accountCurrentInput, accountNewInput, accountConfirmInput]) {
    if (input) input.value = "";
  }
  if (accountStatusEl) {
    accountStatusEl.textContent = session.mustChangePassword
      ? "You’re on the default password 1234."
      : "";
    accountStatusEl.classList.remove("is-ok");
  }
  if (typeof accountDialog.showModal === "function") accountDialog.showModal();
  requestAnimationFrame(() => accountCurrentInput?.focus());
}

async function submitPasswordChange(event) {
  event.preventDefault();
  if (!session) return;
  const current = accountCurrentInput?.value ?? "";
  const next = accountNewInput?.value ?? "";
  const confirm = accountConfirmInput?.value ?? "";
  const say = (message, ok = false) => {
    if (!accountStatusEl) return;
    accountStatusEl.textContent = message;
    accountStatusEl.classList.toggle("is-ok", ok);
  };
  if (!current || !next) {
    say("Enter your current and new password.");
    return;
  }
  if (next !== confirm) {
    say("New passwords don’t match.");
    accountConfirmInput?.focus();
    return;
  }
  const saveBtn = document.querySelector("#account-save");
  if (saveBtn) saveBtn.disabled = true;
  try {
    const result = await supabaseRpc("chores_change_password", {
      p_token: session.token,
      p_current_password: current,
      p_new_password: next,
    });
    if (!result?.ok) {
      if (result?.error === "expired") {
        await handleSessionLost();
        return;
      }
      say(accountErrorMessage(result));
      return;
    }
    saveSession({ ...session, mustChangePassword: false });
    syncAccountUi();
    for (const input of [accountCurrentInput, accountNewInput, accountConfirmInput]) {
      if (input) input.value = "";
    }
    say("Password changed.", true);
    setStatus("Password changed. Other devices were signed out.", { tone: "ok" });
  } catch (error) {
    say(`Could not change password: ${error.message}`);
  } finally {
    if (saveBtn) saveBtn.disabled = false;
  }
}

let accountStatusFetching = false;

async function refreshAccountStatus() {
  if (accountStatusFetching || !session || !isAdmin()) return;
  accountStatusFetching = true;
  try {
    const result = await supabaseRpc("chores_account_status", { p_token: session.token });
    if (!result?.ok) return;
    const next = new Map(
      (result.accounts ?? []).map((a) => [
        String(a.person_id),
        {
          mustChangePassword: Boolean(a.must_change_password),
          lockedUntil: a.locked_until ?? null,
          lastLoginAt: a.last_login_at ?? null,
        },
      ]),
    );
    const changed =
      JSON.stringify([...next.entries()]) !==
      JSON.stringify([...accountStatusById.entries()]);
    accountStatusById = next;
    if (changed && filter === "people") renderPeoplePanel();
  } catch (error) {
    console.warn("Account status fetch failed", error);
  } finally {
    accountStatusFetching = false;
  }
}

function buildPeopleAccountLine(person) {
  const line = document.createElement("div");
  line.className = "people-account-line";
  const label = document.createElement("span");
  const status = accountStatusById.get(person.id);
  const lockedMs = status?.lockedUntil ? Date.parse(status.lockedUntil) : NaN;
  if (!status) {
    label.textContent = "Password: checking…";
  } else if (!Number.isNaN(lockedMs) && lockedMs > Date.now()) {
    label.textContent = "Locked after wrong tries — reset to unlock";
    label.className = "is-default";
  } else if (status.mustChangePassword) {
    label.textContent = "Still on default password 1234";
    label.className = "is-default";
  } else {
    label.textContent = "Password set";
  }
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "ghost";
  btn.textContent = "Reset password";
  btn.addEventListener("click", () => openResetPasswordDialog(person));
  line.append(label, btn);
  return line;
}

function openResetPasswordDialog(person) {
  if (!resetPasswordDialog) return;
  resetPasswordPersonId = person.id;
  if (resetPasswordTitle) {
    resetPasswordTitle.textContent = `Reset password for ${person.displayName}`;
  }
  if (resetPasswordValue) resetPasswordValue.value = "";
  if (resetPasswordStatus) {
    resetPasswordStatus.textContent = "";
    resetPasswordStatus.classList.remove("is-ok");
  }
  if (typeof resetPasswordDialog.showModal === "function") {
    resetPasswordDialog.showModal();
  }
  requestAnimationFrame(() => resetPasswordValue?.focus());
}

async function submitPasswordReset(event) {
  event.preventDefault();
  const personId = resetPasswordPersonId;
  if (!personId || !session) return;
  const raw = resetPasswordValue?.value ?? "";
  const value = raw.trim() ? raw : null;
  const person = people.find((p) => p.id === personId);
  const saveBtn = document.querySelector("#reset-password-save");
  if (saveBtn) saveBtn.disabled = true;
  try {
    const result = await supabaseRpc("chores_reset_password", {
      p_token: session.token,
      p_person_id: personId,
      p_new_password: value,
    });
    if (!result?.ok) {
      if (resetPasswordStatus) resetPasswordStatus.textContent = accountErrorMessage(result);
      return;
    }
    if (personId === session.personId) {
      saveSession({ ...session, mustChangePassword: Boolean(result.default_password) });
      syncAccountUi();
    }
    resetPasswordPersonId = null;
    resetPasswordDialog?.close();
    setStatus(
      result.default_password
        ? `${person?.displayName || "Password"} reset to 1234.`
        : `New password set for ${person?.displayName || "them"}.`,
      { tone: "ok" },
    );
    await refreshAccountStatus();
  } catch (error) {
    if (resetPasswordStatus) {
      resetPasswordStatus.textContent = `Could not reset: ${error.message}`;
    }
  } finally {
    if (saveBtn) saveBtn.disabled = false;
  }
}

loginForm?.addEventListener("submit", (event) => {
  void submitLogin(event);
});
document.querySelector("#login-back")?.addEventListener("click", () => {
  showLoginPicker();
});
document.querySelector("#account-open")?.addEventListener("click", () => {
  openAccountDialog();
});
document.querySelector("#password-nudge-change")?.addEventListener("click", () => {
  openAccountDialog();
});
document.querySelector("#account-close")?.addEventListener("click", () => {
  accountDialog?.close();
});
document.querySelector("#account-logout")?.addEventListener("click", () => {
  void logout();
});
accountForm?.addEventListener("submit", (event) => {
  void submitPasswordChange(event);
});
resetPasswordForm?.addEventListener("submit", (event) => {
  void submitPasswordReset(event);
});
document.querySelector("#reset-password-cancel")?.addEventListener("click", () => {
  resetPasswordPersonId = null;
  resetPasswordDialog?.close();
});

function startPolling() {
  if (pollTimer) clearInterval(pollTimer);
  const ms = Number(CONFIG.pollIntervalMs) || 10000;
  if (
    (backend !== "supabase" && backend !== "supabase-rich") ||
    ms < 2000
  ) {
    return;
  }

  pollTimer = setInterval(() => {
    if (document.visibilityState === "hidden" || isLocked()) return;
    void loadChores({ quiet: true }).catch((error) => {
      console.warn("Poll failed", error);
    });
  }, ms);
}

newTaskToggle?.addEventListener("click", () => {
  setComposerOpen(true);
});

composerCloseBtn?.addEventListener("click", () => {
  setComposerOpen(false);
});

composerDialog?.addEventListener("close", () => {
  composerOpen = false;
  composerDock?.classList.remove("is-open");
  newTaskToggle?.setAttribute("aria-expanded", "false");
});

composerDialog?.addEventListener("cancel", () => {
  composerOpen = false;
});

taskCardClose?.addEventListener("click", () => {
  closeTaskCard();
});

taskDialog?.addEventListener("close", () => {
  pendingTaskCard = null;
});

assigneeInput.addEventListener("input", () => {
  syncCompleteByFields();
});

editAssigneeInput?.addEventListener("input", () => {
  syncCompleteByFields();
});

meSelect.addEventListener("change", () => {
  localStorage.setItem(ME_KEY, meSelect.value);
  syncComposerAdminUi();
  syncIdentityBackground();
  render();
});

kindInput.addEventListener("change", () => {
  syncComposerAdminUi({ applyDefaultInterval: true });
});

editKindInput.addEventListener("change", () => {
  syncComposerAdminUi({ applyDefaultInterval: true });
});

// Edit sheet: explicit buttons (like Mark done). Do not rely on method=dialog
// + event.submitter — missing submitter defaults to cancel and drops the save
// (Enter key / older WebKit). Collect payload before close so fields stay readable.
editForm.addEventListener("submit", (event) => {
  event.preventDefault();
});

document.querySelector("#edit-cancel")?.addEventListener("click", () => {
  pendingEdit = null;
  resetEditDialogMode();
  editDialog?.close();
});

editDialog?.addEventListener("close", () => {
  // Leaving the sheet abandons duplicate mode without writing.
  if (!pendingEdit) resetEditDialogMode();
});

document.querySelector("#edit-delete")?.addEventListener("click", () => {
  if (editMode === "duplicate") return;
  if (!pendingEdit) {
    editDialog?.close();
    return;
  }
  void deleteEditTask(pendingEdit);
});

editDuplicateBtn?.addEventListener("click", () => {
  if (!pendingEdit || editMode === "duplicate") return;
  enterDuplicateEditMode();
});

document.querySelector("#edit-save")?.addEventListener("click", () => {
  if (!pendingEdit && editMode !== "duplicate") {
    editDialog?.close();
    return;
  }
  const chore = pendingEdit;
  const payload = collectEditPayload();
  editDialog?.close();
  void saveEditTask(chore, payload);
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filter = button.dataset.filter || "open";
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-selected", active ? "true" : "false");
    });
    // Paint cached list immediately when switching tabs, then revalidate.
    if (backend === "supabase" || backend === "supabase-rich") {
      paintFromSwrCache();
    }
    void loadChores({ quiet: true }).catch((error) => setStatus(error.message));
  });
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const title = titleInput.value.trim();
  if (!title) {
    setStatus("Enter a task title, then tap Add.", { tone: "error" });
    titleInput?.focus();
    return;
  }

  const submit = form.querySelector('button[type="submit"]');
  submit.disabled = true;
  setStatus("Saving…");
  try {
    const selected = resolveKindSelection(
      kindInput.value || "once",
      Number(recurrenceIntervalInput.value) || undefined,
      recurrenceUnitInput.value || DEFAULT_PERIODIC_UNIT,
    );
    const payload = {
      title,
      description: descriptionInput.value.trim() || undefined,
      assignee: assigneeInput.value.trim() || undefined,
      dueDate: dueDateInput.value || undefined,
      completeBy: completeByFromLocalInput(completeByInput?.value),
      kind: selected.kind,
      recurrenceInterval: selected.recurrenceInterval,
      recurrenceUnit: selected.recurrenceUnit,
      points: Math.max(
        0,
        Math.floor(Number(pointsInput.value) || DEFAULT_TASK_POINTS),
      ),
      steps: parseSteps(stepsInput.value),
      referenceFile: referencePhotoInput.files?.[0] ?? null,
    };
    const holdError = assignmentHoldError(payload.assignee, payload.completeBy);
    if (holdError) {
      setStatus(holdError, { tone: "error" });
      submit.disabled = false;
      return;
    }
    const created = await createTaskFromPayload({
      ...payload,
      cooldownDays: selected.cooldownDays,
    });
    if (!created?.id) {
      throw new Error("Save returned no task — nothing was added.");
    }

    // 1) Put title on the open list immediately  2) close New task tile  3) revalidate
    showCreatedTaskOnList(created);
    form.reset();
    kindInput.value = "once";
    recurrenceIntervalInput.value = String(DEFAULT_PERIODIC_INTERVAL);
    recurrenceUnitInput.value = DEFAULT_PERIODIC_UNIT;
    pointsInput.value = String(DEFAULT_TASK_POINTS);
    syncComposerAdminUi();
    setComposerOpen(false);
    setStatus(
      backend === "supabase" || backend === "supabase-rich"
        ? `Added “${created.title}”.`
        : backend === "local"
          ? `Added “${created.title}” (this device).`
          : `Added “${created.title}”.`,
      { tone: "ok" },
    );
    try {
      await loadChores({ quiet: true });
      showCreatedTaskOnList(created);
    } catch (refreshError) {
      console.warn("Refresh after add failed", refreshError);
      showCreatedTaskOnList(created);
      setStatus(
        `Added “${created.title}” (list refresh lagged — pull to refresh if needed).`,
        { tone: "ok" },
      );
    }
  } catch (error) {
    setComposerOpen(true);
    setStatus(formatAddError(error), { tone: "error" });
  } finally {
    submit.disabled = false;
  }
});

document.addEventListener("visibilitychange", () => {
  if (
    document.visibilityState === "visible" &&
    !isLocked() &&
    (backend === "supabase" || backend === "supabase-rich")
  ) {
    void loadChores({ quiet: true }).catch(() => {});
  }
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    void navigator.serviceWorker
      .register(new URL("sw.js", BASE), {
        scope: BASE.pathname,
        updateViaCache: "none",
      })
      .then((reg) => {
        void reg.update();
        // If a waiting worker has the Add fix, activate it without a second visit.
        if (reg.waiting) reg.waiting.postMessage({ type: "SKIP_WAITING" });
        reg.addEventListener("updatefound", () => {
          const worker = reg.installing;
          worker?.addEventListener("statechange", () => {
            if (worker.state === "installed" && navigator.serviceWorker.controller) {
              worker.postMessage({ type: "SKIP_WAITING" });
            }
          });
        });
      })
      .catch(() => {});
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      // One reload so the New-task Add fix is guaranteed after SW bump.
      if (sessionStorage.getItem("chores.swReloaded") === "1") return;
      sessionStorage.setItem("chores.swReloaded", "1");
      location.reload();
    });
  });
}

// A device that has seen accounts never paints household data before a login.
if (localStorage.getItem(ACCOUNTS_SEEN_KEY) === "1") {
  accountsEnabled = true;
  if (!session) {
    setLocked(true);
    if (loginIntroEl) loginIntroEl.textContent = "Loading…";
  }
}

syncComposerAdminUi();
setComposerOpen(false);

// Instant first paint from cache while backend detection + fetch run.
if (!accountsEnabled || session) paintFromSwrCache();

void (async () => {
  await initAccounts();
  syncComposerAdminUi();
  backend = await detectBackend();
  backendReady = true;
  if (pendingReleaseIds.size > 0) schedulePersistReleases();
  if (backend === "supabase-rich") {
    await probePeopleColorColumn();
    setStatus(
      paintedFromCache
        ? "Refreshing from Supabase…"
        : "Connected (rich model). Polling…",
    );
    startPolling();
  } else if (backend === "supabase") {
    setStatus(
      "Connected to Supabase (legacy table). Run schema.sql for points/recurrence.",
    );
    startPolling();
  } else if (backend === "local") {
    setStatus("Saved on this device (no Supabase / API).");
  }
  await loadChores({ quiet: true });
  if (backend === "supabase" || backend === "supabase-rich") {
    setStatus(
      peopleColorColumnMissing ? peopleColorSqlReminder() : "Synced.",
      peopleColorColumnMissing ? { tone: "error" } : {},
    );
  }
})().catch((error) => {
  if (!paintedFromCache) {
    summaryEl.textContent = "Could not load chores.";
  }
  setStatus(error.message);
});
