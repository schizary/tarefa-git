const auth = require('./auth');

async function main() {
  console.log('Pousada App demo');

  // demo: register and login
  const user = { username: 'guest', password: 'welcome' };
  const registered = await auth.register(user.username, user.password);
  console.log('Registered:', registered.username);

  const token = await auth.login(user.username, user.password);
  console.log('Login token:', token);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
