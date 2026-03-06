module.exports = {
  nowIso() {
    return new Date().toISOString();
  },

  delay(ms) {
    return new Promise((res) => setTimeout(res, ms));
  },
};
