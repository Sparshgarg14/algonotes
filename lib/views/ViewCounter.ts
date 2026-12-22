import { Redis } from "@upstash/redis";

/** Counts page reads per post in Upstash Redis. */
export class ViewCounter {
  constructor(private readonly redis: Redis) {}

  static fromEnv(): ViewCounter {
    return new ViewCounter(
      new Redis({
        url:   process.env.UPSTASH_REDIS_REST_URL!,
        token: process.env.UPSTASH_REDIS_REST_TOKEN!,
      }),
    );
  }

  async get(slug: string): Promise<number> {
    return (await this.redis.get<number>(this.key(slug))) ?? 0;
  }

  /** Adds one read and returns the new total. */
  async increment(slug: string): Promise<number> {
    return this.redis.incr(this.key(slug));
  }

  /** Existing live counts use this key format, so changing it resets them. */
  private key(slug: string): string {
    return `views:${slug}`;
  }
}
