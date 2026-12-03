import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  auth: { tokenExpiration: 60 * 60 * 24 * 7 },
  admin: { useAsTitle: 'email', group: 'PortfolioGenie' },
  access: {
    admin: () => false,
    create: ({ req }) => req.context.publicSignup === true,
    read: ({ req }) =>
      req.user?.collection === 'users'
        ? { id: { equals: req.user.id } }
        : req.user?.collection === 'admins',
    update: ({ req }) =>
      req.user?.collection === 'users' ? { id: { equals: req.user.id } } : false,
    delete: ({ req }) => req.user?.collection === 'admins',
  },
  fields: [{ name: 'name', type: 'text', maxLength: 100 }],
}
