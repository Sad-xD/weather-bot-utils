const crypto = require("crypto");

module.exports = (data) => {
    return {
        auth_id: crypto.randomUUID(),
        auth_code: String(crypto.randomInt(1000, 10000)),
        auth_expires_at: Date.now() + 300000,
        auth_attempts: 0
    };
};