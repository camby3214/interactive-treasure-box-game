export interface ScoreEntry {
  date: string;
  score: number;
  result: 'Win' | 'Lose' | 'Tie';
  boxesOpened: number;
}

interface UsersRecord {
  [username: string]: {
    password: string;
    createdAt: string;
  };
}

const USERS_KEY = 'treasure_users';
const scoresKey = (username: string) => `treasure_scores_${username}`;

function getUsers(): UsersRecord {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) ?? '{}');
  } catch {
    return {};
  }
}

export function registerUser(
  username: string,
  password: string
): { ok: boolean; error?: string } {
  const normalized = username.toLowerCase().trim();
  const users = getUsers();

  if (users[normalized]) {
    return { ok: false, error: 'Username already taken' };
  }

  users[normalized] = { password, createdAt: new Date().toISOString() };
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  return { ok: true };
}

export function loginUser(
  username: string,
  password: string
): { ok: boolean; error?: string } {
  const normalized = username.toLowerCase().trim();
  const users = getUsers();
  const user = users[normalized];

  if (!user) {
    return { ok: false, error: 'Username not found' };
  }
  if (user.password !== password) {
    return { ok: false, error: 'Incorrect password' };
  }
  return { ok: true };
}

export function getScores(username: string): ScoreEntry[] {
  try {
    return JSON.parse(localStorage.getItem(scoresKey(username)) ?? '[]');
  } catch {
    return [];
  }
}

export function addScore(username: string, entry: ScoreEntry): void {
  const entries = getScores(username);
  entries.unshift(entry);
  localStorage.setItem(scoresKey(username), JSON.stringify(entries.slice(0, 50)));
}
