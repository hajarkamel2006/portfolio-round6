import type { CollectionConfig } from 'payload'
import { revalidatePath, revalidateTag } from 'next/cache'
import { cleanPortfolio } from '../lib/portfolio/validation'

// Public pages are cached. Every app/admin write expires old AND new links.
function invalidate(slugs: (string | undefined)[]) {
  try {
    revalidateTag('portfolios', { expire: 0 })
    for (const slug of new Set(slugs.filter(Boolean))) {
      revalidateTag(`portfolio:${slug}`, { expire: 0 })
      revalidatePath(`/p/${slug}`)
    }
  } catch (error) {
    // The data CLI has no Next request/cache context; runtime writes must not fail silently.
    if (
      !(error instanceof Error) ||
      !/static generation store|incrementalCache missing|request store/i.test(error.message)
    )
      throw error
    console.warn(
      'Portfolio cache invalidation requires the Next runtime; CLI content changes require re-publishing.',
    )
  }
}
export const Portfolios: CollectionConfig = {
  slug: 'portfolios',
  admin: {
    useAsTitle: 'name',
    group: 'PortfolioGenie',
    defaultColumns: ['name', 'slug', 'updatedAt'],
  },
  access: {
    read: () => true, // Only deliberately published, public portfolio fields live here.
    create: ({ req }) => req.user?.collection === 'users',
    update: ({ req }) =>
      req.user?.collection === 'admins'
        ? true
        : req.user?.collection === 'users'
          ? { owner: { equals: req.user.id } }
          : false,
    delete: ({ req }) => req.user?.collection === 'admins',
  },
  hooks: {
    beforeValidate: [
      ({ data, originalDoc }) => {
        const cleaned = cleanPortfolio({ ...originalDoc, ...data })
        return { ...data, ...cleaned }
      },
    ],
    beforeChange: [
      ({ data, req, operation, originalDoc }) => {
        if (req.user?.collection === 'users')
          data.owner = operation === 'create' ? req.user.id : originalDoc.owner
        return data
      },
    ],
    afterChange: [
      ({ doc, previousDoc }) => {
        invalidate([doc.slug, previousDoc?.slug])
        return doc
      },
    ],
    afterDelete: [
      ({ doc }) => {
        invalidate([doc.slug])
        return doc
      },
    ],
  },
  fields: [
    { name: 'name', type: 'text', required: true, maxLength: 100 },
    { name: 'slug', type: 'slug', useAsSlug: 'name' },
    {
      name: 'owner',
      type: 'relationship',
      relationTo: 'users',
      index: true,
      access: {
        // Signed-in app queries must be able to filter on this field.
        // The relationship itself still obeys Users' self-only read policy.
        read: ({ req }) => req.user?.collection === 'admins' || req.user?.collection === 'users',
        create: () => false,
        update: () => false,
      },
    },
    { name: 'title', type: 'text', required: true, maxLength: 120 },
    { name: 'email', type: 'email' },
    { name: 'about', type: 'textarea', maxLength: 3000 },
    { name: 'skills', type: 'textarea', maxLength: 1000 },
    { name: 'experience', type: 'textarea', maxLength: 3000 },
    { name: 'education', type: 'text', maxLength: 300 },
    { name: 'university', type: 'text', maxLength: 300 },
    {
      name: 'template',
      type: 'select',
      options: ['Modern', 'Classic', 'Minimal'],
      defaultValue: 'Modern',
    },
    {
      name: 'color',
      type: 'select',
      options: ['violet', 'blue', 'emerald', 'rose'],
      defaultValue: 'violet',
    },
    {
      name: 'sections',
      type: 'group',
      fields: ['about', 'skills', 'projects', 'experience', 'education'].map((name) => ({
        name,
        type: 'checkbox',
        defaultValue: true,
      })),
    },
    {
      name: 'projects',
      type: 'array',
      maxRows: 12,
      fields: [
        { name: 'name', type: 'text', required: true, maxLength: 140 },
        { name: 'description', type: 'textarea', maxLength: 2000 },
        { name: 'technology', type: 'text', maxLength: 200 },
        { name: 'demo', type: 'text', maxLength: 1000 },
        { name: 'featured', type: 'checkbox', defaultValue: true },
        { name: 'visual', type: 'checkbox', defaultValue: false },
      ],
    },
  ],
}
