import Joi from 'joi';
import 'dotenv/config';

const envVarsSchema = Joi.object({
  NODE_ENV: Joi.string()
    .valid('development', 'production', 'test')
    .default('development'),
  PORT: Joi.number().default(5000),
  MONGO_URI: Joi.string().required().description('MongoDB connection string'),
  JWT_SECRET: Joi.string().required().description('JWT Secret Key'),
  JWT_ACCESS_EXPIRY: Joi.string().default('15m'),
  JWT_REFRESH_EXPIRY: Joi.string().default('7d'),
  SMTP_HOST: Joi.string().allow(''),
  SMTP_PORT: Joi.number().allow(''),
  SMTP_USER: Joi.string().allow(''),
  SMTP_PASS: Joi.string().allow(''),
  SMTP_FROM_NAME: Joi.string().default('MicroLend'),
  SMTP_FROM_EMAIL: Joi.string().allow(''),
  STRIPE_SECRET_KEY: Joi.string().allow(''),
  STRIPE_PUBLISHABLE_KEY: Joi.string().allow(''),
  STRIPE_WEBHOOK_SECRET: Joi.string().allow(''),
  CLIENT_URL: Joi.string().default('http://localhost:5173'),
  UPLOAD_PATH: Joi.string().default('uploads'),
}).unknown();

const { value: envVars, error } = envVarsSchema.prefs({ errors: { label: 'key' } }).validate(process.env);

if (error) {
  throw new Error(`Config validation error: ${error.message}`);
}

export default {
  NODE_ENV: envVars.NODE_ENV,
  PORT: envVars.PORT,
  MONGO_URI: envVars.MONGO_URI,
  JWT_SECRET: envVars.JWT_SECRET,
  JWT_ACCESS_EXPIRY: envVars.JWT_ACCESS_EXPIRY,
  JWT_REFRESH_EXPIRY: envVars.JWT_REFRESH_EXPIRY,
  SMTP_HOST: envVars.SMTP_HOST,
  SMTP_PORT: envVars.SMTP_PORT,
  SMTP_USER: envVars.SMTP_USER,
  SMTP_PASS: envVars.SMTP_PASS,
  SMTP_FROM_NAME: envVars.SMTP_FROM_NAME,
  SMTP_FROM_EMAIL: envVars.SMTP_FROM_EMAIL,
  STRIPE_SECRET_KEY: envVars.STRIPE_SECRET_KEY,
  STRIPE_PUBLISHABLE_KEY: envVars.STRIPE_PUBLISHABLE_KEY,
  STRIPE_WEBHOOK_SECRET: envVars.STRIPE_WEBHOOK_SECRET,
  CLIENT_URL: envVars.CLIENT_URL,
  UPLOAD_PATH: envVars.UPLOAD_PATH,
};
