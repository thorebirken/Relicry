import { PrismaClient } from '@prisma/client'
import { rarityScore } from '../src/lib/scoring'
import { estimateFromComps } from '../src/lib/valuation'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Create demo users
  const alice = await prisma.user.upsert({
    where: { handle: 'alice' },
    update: {},
    create: {
      handle: 'alice',
      name: 'Alice Johnson',
      email: 'alice@example.com',
      bio: 'Vintage car enthusiast and watch collector',
      verified: true,
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    },
  })

  const bob = await prisma.user.upsert({
    where: { handle: 'bob' },
    update: {},
    create: {
      handle: 'bob',
      name: 'Bob Smith',
      email: 'bob@example.com',
      bio: 'Coin collector and numismatist',
      verified: false,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    },
  })

  // Create collections
  const aliceCollection = await prisma.collection.upsert({
    where: { id: 'alice-collection' },
    update: {},
    create: {
      id: 'alice-collection',
      userId: alice.id,
      title: 'Alice\'s Classics',
      visibility: 'PUBLIC',
    },
  })

  const bobCollection = await prisma.collection.upsert({
    where: { id: 'bob-collection' },
    update: {},
    create: {
      id: 'bob-collection',
      userId: bob.id,
      title: 'Bob\'s Treasures',
      visibility: 'PUBLIC',
    },
  })

  // Create demo items
  const carItem = await prisma.item.upsert({
    where: { id: 'demo-car' },
    update: {},
    create: {
      id: 'demo-car',
      collectionId: aliceCollection.id,
      ownerId: alice.id,
      category: 'CAR',
      title: '1967 Ford Mustang Fastback',
      brand: 'Ford',
      model: 'Mustang',
      year: 1967,
      limitedRun: false,
      conditionGrade: 'A',
      specs: {
        make: 'Ford',
        model: 'Mustang',
        year: 1967,
        engine: 'V8 289ci',
        displacementCc: 4732,
        horsepower: 200,
        gearbox: '4-speed manual',
        color: 'Highland Green',
        mileageKm: 45000,
        options: ['GT Package', 'Air Conditioning'],
        originality: 'Original paint and interior',
      },
      imageUrls: [
        'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=600&fit=crop',
      ],
      thumbUrl: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop',
    },
  })

  const watchItem = await prisma.item.upsert({
    where: { id: 'demo-watch' },
    update: {},
    create: {
      id: 'demo-watch',
      collectionId: aliceCollection.id,
      ownerId: alice.id,
      category: 'WATCH',
      title: 'Rolex Submariner Date',
      brand: 'Rolex',
      model: 'Submariner',
      year: 2020,
      limitedRun: false,
      conditionGrade: 'A',
      specs: {
        brand: 'Rolex',
        reference: '126610LN',
        caliber: '3235',
        caseSizeMm: 41,
        metal: 'Stainless Steel',
        bracelet: 'Oyster',
        year: 2020,
        boxPapers: true,
        serviceHistory: 'Full service history',
        dial: 'Black',
      },
      imageUrls: [
        'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&h=600&fit=crop',
      ],
      thumbUrl: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&h=300&fit=crop',
    },
  })

  const coinItem = await prisma.item.upsert({
    where: { id: 'demo-coin' },
    update: {},
    create: {
      id: 'demo-coin',
      collectionId: bobCollection.id,
      ownerId: bob.id,
      category: 'COIN',
      title: '1909-S VDB Lincoln Penny',
      brand: 'US Mint',
      model: 'Lincoln Cent',
      year: 1909,
      limitedRun: true,
      conditionGrade: 'B',
      specs: {
        make: 'US Mint',
        model: 'Lincoln Cent',
        year: 1909,
        mint: 'San Francisco',
        composition: '95% Copper, 5% Tin and Zinc',
        weight: '3.11 grams',
        diameter: '19mm',
        rarity: 'Key date with VDB initials',
      },
      imageUrls: [
        'https://images.unsplash.com/photo-1601597111158-2fceff292cdc?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1601597111158-2fceff292cdc?w=800&h=600&fit=crop',
      ],
      thumbUrl: 'https://images.unsplash.com/photo-1601597111158-2fceff292cdc?w=400&h=300&fit=crop',
    },
  })

  // Calculate and create scores
  const carRarity = rarityScore({
    globalProduction: 472121,
    observedActiveUnits: 15000,
    limitedRun: false,
    conditionGrade: 'A',
    provenanceDocsCount: 2,
  })

  const watchRarity = rarityScore({
    globalProduction: 8000,
    observedActiveUnits: 1200,
    limitedRun: false,
    conditionGrade: 'A',
    provenanceDocsCount: 3,
  })

  const coinRarity = rarityScore({
    globalProduction: 484000,
    observedActiveUnits: 50000,
    limitedRun: true,
    conditionGrade: 'B',
    provenanceDocsCount: 1,
  })

  // Create scores
  await prisma.score.upsert({
    where: { itemId: carItem.id },
    update: {},
    create: {
      itemId: carItem.id,
      rarity: carRarity,
      demand: 85,
      provenance: 90,
      completeness: 95,
    },
  })

  await prisma.score.upsert({
    where: { itemId: watchItem.id },
    update: {},
    create: {
      itemId: watchItem.id,
      rarity: watchRarity,
      demand: 95,
      provenance: 98,
      completeness: 100,
    },
  })

  await prisma.score.upsert({
    where: { itemId: coinItem.id },
    update: {},
    create: {
      itemId: coinItem.id,
      rarity: coinRarity,
      demand: 75,
      provenance: 80,
      completeness: 85,
    },
  })

  // Update items with estimated values
  const carValue = estimateFromComps([
    { price: 45000, date: new Date('2023-01-01') },
    { price: 52000, date: new Date('2023-06-01') },
    { price: 48000, date: new Date('2023-12-01') },
  ])

  const watchValue = estimateFromComps([
    { price: 12000, date: new Date('2023-01-01') },
    { price: 13500, date: new Date('2023-06-01') },
    { price: 12800, date: new Date('2023-12-01') },
  ])

  const coinValue = estimateFromComps([
    { price: 800, date: new Date('2023-01-01') },
    { price: 950, date: new Date('2023-06-01') },
    { price: 900, date: new Date('2023-12-01') },
  ])

  await prisma.item.update({
    where: { id: carItem.id },
    data: {
      estValueLow: carValue.low,
      estValueHigh: carValue.high,
      estConfidence: carValue.confidence,
    },
  })

  await prisma.item.update({
    where: { id: watchItem.id },
    data: {
      estValueLow: watchValue.low,
      estValueHigh: watchValue.high,
      estConfidence: watchValue.confidence,
    },
  })

  await prisma.item.update({
    where: { id: coinItem.id },
    data: {
      estValueLow: coinValue.low,
      estValueHigh: coinValue.high,
      estConfidence: coinValue.confidence,
    },
  })

  // Create some demo comments
  await prisma.comment.upsert({
    where: { id: 'comment-1' },
    update: {},
    create: {
      id: 'comment-1',
      itemId: carItem.id,
      userId: bob.id,
      content: 'Beautiful Mustang! The Highland Green is such a classic color. Is this the original paint?',
    },
  })

  await prisma.comment.upsert({
    where: { id: 'comment-2' },
    update: {},
    create: {
      id: 'comment-2',
      itemId: watchItem.id,
      userId: bob.id,
      content: 'Great watch! The 3235 movement is fantastic. Have you had it serviced yet?',
    },
  })

  await prisma.comment.upsert({
    where: { id: 'comment-3' },
    update: {},
    create: {
      id: 'comment-3',
      itemId: coinItem.id,
      userId: alice.id,
      content: 'Amazing find! The 1909-S VDB is such a key date. What\'s the story behind how you acquired it?',
    },
  })

  // Create some demo likes
  await prisma.like.upsert({
    where: { id: 'like-1' },
    update: {},
    create: {
      id: 'like-1',
      itemId: carItem.id,
      userId: bob.id,
    },
  })

  await prisma.like.upsert({
    where: { id: 'like-2' },
    update: {},
    create: {
      id: 'like-2',
      itemId: watchItem.id,
      userId: bob.id,
    },
  })

  await prisma.like.upsert({
    where: { id: 'like-3' },
    update: {},
    create: {
      id: 'like-3',
      itemId: coinItem.id,
      userId: alice.id,
    },
  })

  console.log('✅ Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  }) 