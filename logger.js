import winston from 'winston';
import 'winston-daily-rotate-file';

const transport = new winston.transports.DailyRotateFile({
  filename: 'logs/app-logs-%DATE%.log',
  datePattern: 'YYYY-MM-DD',
  zippedArchive: true,
  maxSize: '20m',
  maxFiles: '5d', // Retain logs for 5 days (repetisi 5 logs)
  level: 'error', // Only log errors to this file (jika error maka tulis)
});

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  transports: [
    transport,
    new winston.transports.Console({ // Also log to console
      format: winston.format.simple(),
    })
  ],
});

export default logger;
