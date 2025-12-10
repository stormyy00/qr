import { Context } from "hono"

export const KV = async (c: Context, keyValue: string, options = { log: false }) => {
    const current = await c.env.ANALYTICS.get(keyValue)
    const next = current ? Number(current) + 1 : 1
    await c.env.ANALYTICS.put(keyValue, String(next))

    if (options.log) {
        const ua = c.req.header("User-Agent") || "unknown"

        const cf = c.req.raw.cf || {}

        const log = {
            key: keyValue,
            ua,
            geo: {
                country: cf.country,
                city: cf.city,
                region: cf.region,
                continent: cf.continent,
            },
            ts: Date.now()
        }


        await c.env.ANALYTICS.put(`log:${log.ts}`, JSON.stringify(log))
    }
}