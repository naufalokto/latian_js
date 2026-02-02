/**
 * Feature flags – dikontrol via environment variables.
 * Format: FEATURE_NAMA_FEATURE=true|false
 * Default: false jika tidak diset.
 */

function parseBool(value) {
  if (value === undefined || value === null || value === '') return false;
  const v = String(value).toLowerCase();
  return v === 'true' || v === '1' || v === 'yes';
}

const flags = {
  // Fitur halaman Search Contact
  searchContact: parseBool(process.env.FEATURE_SEARCH_CONTACT),
  // Fitur halaman Users (daftar user)
  users: parseBool(process.env.FEATURE_USERS),
  // Fitur tambahan: bisa ditambah di sini
  // wishlist: parseBool(process.env.FEATURE_WISHLIST),
};

function getFlags() {
  return { ...flags };
}

function isEnabled(flagName) {
  return Boolean(flags[flagName]);
}

module.exports = {
  getFlags,
  isEnabled,
  flags,
};
