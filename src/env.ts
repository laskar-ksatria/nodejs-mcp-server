import { config } from "dotenv";

config();

const env = {
  PORT: `${process.env.PORT}`,
  REDIS_HOST: `${process.env.REDIS_HOST}`,
  REDIS_PORT: `${process.env.REDIS_PORT}`,
  SENTRY_DSN: `${process.env.SENTRY_DSN}`,
  TOKEN_KEY: `${process.env.TOKEN_KEY}`,
  TOKEN_EXPIRED: `${process.env.TOKEN_EXPIRED}`,
  PRIVATE_KEY: `${process.env.PRIVATE_KEY}`,
  PUBLIC_KEY: `${process.env.PUBLIC_KEY}`,
  MONGGO_URI: `${process.env.MONGGO_URI}`,
  UTURN_API: `${process.env.UTURN_API}`,
  SHOPIFY_STOREFRONT_ACCESSTOKEN: `${process.env.SHOPIFY_STOREFRONT_ACCESSTOKEN}`,
  SHOPIFY_STORE_DOMAIN: `${process.env.SHOPIFY_STORE_DOMAIN}`,
  SHOPIFY_API_VERSION: `${process.env.SHOPIFY_API_VERSION}`,
  SHOPIFY_ADMIN_ACCESS_TOKEN: `${process.env.SHOPIFY_ADMIN_ACCESS_TOKEN}`,
  SHOPIFY_ADMIN_APIKEY: `${process.env.SHOPIFY_ADMIN_APIKEY}`,
  SHOPIFY_ADMIN_SECRETKEY: `${process.env.SHOPIFY_ADMIN_SECRETKEY}`,
  REDIS_PASSWORD: `${process.env.REDIS_PASSWORD}`,
};

export default env;

// zTEAJDjp9MPaeFgC
