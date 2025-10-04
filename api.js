// Simulated API module for users
function getUser() {
  // Breaking change: returning is_active boolean instead of previous status string
  return { is_active: true };
}

module.exports = getUser;
