import Redis from "ioredis";
import env from "../env";

/**
 * Run Redis => brew services start redis
 * Stop Redis => brew services stop redis
 */
class RedisClient {
  private static instance: Redis;
  private constructor() {}
  public static getInstance(): Redis {
    if (!this.instance) {
      this.instance = new Redis({
        password: env.REDIS_PASSWORD,
        host: env.REDIS_HOST,
        port: Number(env.REDIS_PORT) || 6379,
      });
      this.instance.on("connect", () => {});
      this.instance.on("error", (err) => {
        console.error("Redis error:", err);
      });
    }
    return this.instance;
  }
}

export default RedisClient;
