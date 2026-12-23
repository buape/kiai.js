/**
 * Events delivered through API application webhooks.
 */
export type ApiAppWebhookEventName =
	| "level_up"
	| "level_down"
	| "prestige_up"
	| "xp_streak"
	| "xp_drop_claimed"
	| "app_authorized"
	| "app_revoked"
	| "ping"

/**
 * Payload sent to an API application webhook endpoint.
 */
export type ApiAppWebhookPayload = {
	version: 1
	id: string
	occurredAt: string
	applicationId: string
	guildId: string | null
} & (
	| {
			event: "level_up" | "level_down" | "prestige_up"
			data: {
				userId: string
				oldLevel: number
				newLevel: number
				oldPrestige: number
				newPrestige: number
			}
	  }
	| {
			event: "xp_streak"
			data: { userId: string; streak: number; bonusXp: number }
	  }
	| {
			event: "xp_drop_claimed"
			data: { userId: string; dropId: string; xp: number }
	  }
	| { event: "app_authorized"; data: { permissions: number } }
	| { event: "app_revoked"; data: Record<string, never> }
	| { event: "ping"; data: Record<string, never> }
)

/**
 * Result of {@linkcode verifyKiaiWebhook}.
 */
export type VerifyKiaiWebhookResult =
	| { valid: true; payload: ApiAppWebhookPayload }
	| {
			valid: false
			reason: "INVALID_TIMESTAMP" | "INVALID_SIGNATURE" | "INVALID_PAYLOAD"
	  }

const apiAppWebhookEventNames: readonly string[] = [
	"level_up",
	"level_down",
	"prestige_up",
	"xp_streak",
	"xp_drop_claimed",
	"app_authorized",
	"app_revoked",
	"ping"
]

const isApiAppWebhookPayload = (value: unknown): value is ApiAppWebhookPayload => {
	if (typeof value !== "object" || value === null) return false
	const { version, id, event, occurredAt, applicationId } = value as Record<string, unknown>
	return (
		version === 1 &&
		typeof id === "string" &&
		typeof occurredAt === "string" &&
		typeof applicationId === "string" &&
		typeof event === "string" &&
		apiAppWebhookEventNames.includes(event)
	)
}

const base64ToBytes = (base64: string) =>
	Uint8Array.from(atob(base64), (char) => char.charCodeAt(0))

/**
 * Verify the signature and timestamp of a Kiai API application webhook
 * delivery and parse its payload.
 *
 * Pass the raw request body together with the raw `X-Kiai-Timestamp` and
 * `X-Kiai-Signature` header values from the incoming request, and the
 * PEM-encoded Ed25519 public key shown for your application in the Kiai
 * dashboard.
 *
 * @param body The raw request body.
 * @param timestamp The raw `X-Kiai-Timestamp` header value.
 * @param signature The raw `X-Kiai-Signature` header value.
 * @param publicKey PEM-encoded Ed25519 public key for the application.
 * @param options Verification options. Defaults to a 5 minute timestamp tolerance.
 * @returns The parsed payload when valid, or the reason verification failed.
 */
export const verifyKiaiWebhook = async (
	body: string,
	timestamp: string | undefined,
	signature: string | undefined,
	publicKey: string,
	options: { maxAge?: number } = {}
): Promise<VerifyKiaiWebhookResult> => {
	const maxAge = options.maxAge ?? 5 * 60 * 1000
	const sentAt = timestamp === undefined ? NaN : Date.parse(timestamp)
	if (Number.isNaN(sentAt) || Math.abs(Date.now() - sentAt) > maxAge) {
		return { valid: false, reason: "INVALID_TIMESTAMP" }
	}

	const matches = await (async () => {
		try {
			const pem = publicKey.replace(/-----[^-]+-----/g, "").replace(/\s+/g, "")
			const key = await crypto.subtle.importKey(
				"spki",
				base64ToBytes(pem),
				{ name: "Ed25519" },
				true,
				["verify"]
			)
			const data = new TextEncoder().encode(`${timestamp}.${body}`)
			return await crypto.subtle.verify(
				"Ed25519",
				key,
				signature === undefined ? new Uint8Array(0) : base64ToBytes(signature),
				data
			)
		} catch {
			return false
		}
	})()
	if (!matches) return { valid: false, reason: "INVALID_SIGNATURE" }

	let parsed: unknown
	try {
		parsed = JSON.parse(body)
	} catch {
		return { valid: false, reason: "INVALID_PAYLOAD" }
	}
	if (!isApiAppWebhookPayload(parsed)) {
		return { valid: false, reason: "INVALID_PAYLOAD" }
	}
	return { valid: true, payload: parsed }
}
