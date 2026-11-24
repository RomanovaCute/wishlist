import type { H3Event } from 'h3'
import type { WishlistSummary } from '../../utils/wishlists'

export default defineEventHandler(async (event: H3Event): Promise<Pick<WishlistSummary, 'id'>> => {
  const { user } = await requireUserSession(event)
  const { title } = await readValidatedBody(event, wishlistSchema.parse)

  const wishlist = await db
    .insert(tables.wishlists)
    .values({ userId: user.id, title })
    .returning({ id: tables.wishlists.id })
    .get()

  return wishlist
})
