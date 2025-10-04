// Simple in-memory auth simulation
const users = new Map();

async function register(username, password) {
  if (users.has(username)) {
    throw new Error('User already exists');
  }
  const user = { username, password };
  users.set(username, user);
  return user;
}

async function login(username, password) {
  const user = users.get(username);
  if (!user || user.password !== password) {
    throw new Error('Invalid credentials');
  }
  // return a fake token
  return `token-${username}-123`;
}

module.exports = { register, login };

// NOTE: In a later commit we'll change the exported API to demonstrate a BREAKING CHANGE.
