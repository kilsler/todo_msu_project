import winston from "winston";

export const userLogger = winston.createLogger({
    level: "info",
    format: winston.format.combine(
        winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
        winston.format.errors({ stack: true }),
        winston.format.json()
    ),
    transports: [
        new winston.transports.File({
            filename: 'logs/users.log',
        }),

        ...(process.env.NODE_ENV !== "production"
            ? [new winston.transports.Console()]
            : []),
    ],
});