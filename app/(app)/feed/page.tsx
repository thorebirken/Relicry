import { prisma } from "@/lib/db"
import { ItemCard } from "@/components/item-card"

export default async function FeedPage() {
  const items = await prisma.item.findMany({
    take: 20,
    orderBy: { createdAt: 'desc' },
    include: {
      owner: {
        select: {
          handle: true,
          name: true,
          image: true,
        }
      },
      scores: {
        select: {
          rarity: true,
        }
      },
      _count: {
        select: {
          likes: true,
          comments: true,
        }
      }
    }
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Latest Collectibles</h1>
        <p className="text-muted-foreground">
          Discover the newest additions to our community
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {items.map((item) => (
          <ItemCard key={item.id} item={item} />
        ))}
      </div>

      {items.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No collectibles found.</p>
        </div>
      )}
    </div>
  )
} 