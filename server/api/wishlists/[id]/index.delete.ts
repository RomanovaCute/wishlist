import type { H3Event } from 'h3'
import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event: H3Event): Promise<void> => {
  const wishlist = await requireOwnWishlist(event)

  await db.delete(tables.wishlists).where(eq(tables.wishlists.id, wishlist.id))
})
