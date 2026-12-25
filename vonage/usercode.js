const crypto = require("crypto");

module.exports = (data) => {
    const applicationId = data.application_id;
    const privateKey = data.private_key;

    if (!applicationId || !privateKey) {
        throw new Error("Missing Vonage credentials");
    }

    const now = Math.floor(Date.now() / 1000);

    const header = {
        alg: "RS256",
        typ: "JWT"
    };

    const payload = {
        application_id: applicationId,
        iat: now,
        exp: now + 300,
        jti: crypto.randomUUID()
    };

    const encodedHeader = Buffer
        .from(JSON.stringify(header))
        .toString("base64url");

    const encodedPayload = Buffer
        .from(JSON.stringify(payload))
        .toString("base64url");

    const unsignedToken = encodedHeader + "." + encodedPayload;

    const signature = crypto.sign(
        "RSA-SHA256",
        Buffer.from(unsignedToken),
        privateKey.replace(/\\n/g, "\n")
    ).toString("base64url");

    return {
        ...data,
        jwt: unsignedToken + "." + signature
    };
};