/** Demo admin. The password is public: this gate only opens the seeded workspace. */
export const adminUser = {
  id: 'admin',
  name: 'Admin',
  email: 'admin@isomorph.dev',
  password: 'northwind',
};

export type WorkspaceDb = {
  users: { id: string; name: string; email: string; password: string }[];
  sessionUserId: string | null;
  layouts: Record<string, Record<string, { x: number; y: number }>>;
};

const KEY = 'isomorph.db.v1';

function emptyDb(): WorkspaceDb {
  return { users: [adminUser], sessionUserId: null, layouts: {} };
}

/** The workspace database. On this deploy it lives in the browser, seeded with the admin. */
export function openDb(): WorkspaceDb {
  if (typeof localStorage === 'undefined') return emptyDb();
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return emptyDb();
    const parsed = JSON.parse(raw) as Partial<WorkspaceDb>;
    const users = parsed.users?.some((user) => user.id === adminUser.id)
      ? parsed.users.map((user) => (user.id === adminUser.id ? adminUser : user))
      : [adminUser];
    const sessionUserId = users.some((user) => user.id === parsed.sessionUserId)
      ? (parsed.sessionUserId ?? null)
      : null;
    return { users, sessionUserId, layouts: parsed.layouts ?? {} };
  } catch {
    return emptyDb();
  }
}

export function saveDb(db: WorkspaceDb) {
  if (typeof localStorage === 'undefined') return;
  localStorage.setItem(KEY, JSON.stringify(db));
}

export function matchUser(db: WorkspaceDb, email: string, password: string) {
  const user = db.users.find((row) => row.email === email.trim().toLowerCase());
  if (!user || user.password !== password) return null;
  return user;
}
