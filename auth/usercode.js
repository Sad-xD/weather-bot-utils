const crypto = require("crypto");

module.exports = (data) => {
    return {
        ...data,
        auth_id: crypto.randomUUID(),
        auth_code: String(crypto.randomInt(1000, 10000)),
        auth_expires_at: Date.now() + 300000,
        auth_attempts: 0
    };
};