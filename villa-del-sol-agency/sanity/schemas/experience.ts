import { defineField, defineType } from 'sanity'

export const experience = defineType({
  name: 'experience',
  title: 'Experience Package',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Experience Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'type',
      title: 'Experience Type',
      type: 'string',
      options: {
        list: [
          { title: 'Romantic Dinner', value: 'romantic-dinner' },
          { title: 'Group Experience', value: 'group-experience' },
          { title: 'Cooking Class', value: 'cooking-class' },
          { title: 'Adventure Package', value: 'adventure-package' },
          { title: 'Cultural Tour', value: 'cultural-tour' },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'packageType',
      title: 'Package Type',
      type: 'string',
      options: {
        list: [
          { title: 'Basic', value: 'basic' },
          { title: 'Silver', value: 'silver' },
          { title: 'Gold', value: 'gold' },
          { title: 'Premium', value: 'premium' },
        ],
      },
    }),
    defineField({
      name: 'duration',
      title: 'Duration (hours)',
      type: 'number',
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'minParticipants',
      title: 'Minimum Participants',
      type: 'number',
      initialValue: 2,
    }),
    defineField({
      name: 'maxParticipants',
      title: 'Maximum Participants',
      type: 'number',
      initialValue: 20,
    }),
    defineField({
      name: 'price',
      title: 'Price',
      type: 'number',
      validation: (Rule) => Rule.required().min(0),
    }),
    defineField({
      name: 'currency',
      title: 'Currency',
      type: 'string',
      initialValue: 'USD',
      options: {
        list: [
          { title: 'USD', value: 'USD' },
          { title: 'EUR', value: 'EUR' },
          { title: 'PEN', value: 'PEN' },
        ],
      },
    }),
    defineField({
      name: 'priceType',
      title: 'Price Type',
      type: 'string',
      options: {
        list: [
          { title: 'Per Person', value: 'per-person' },
          { title: 'Per Couple', value: 'per-couple' },
          { title: 'Per Group', value: 'per-group' },
          { title: 'Fixed Price', value: 'fixed' },
        ],
      },
      initialValue: 'per-person',
    }),
    defineField({
      name: 'images',
      title: 'Images',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
      validation: (Rule) => Rule.min(1),
    }),
    defineField({
      name: 'included',
      title: 'What&apos;s Included',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'menu',
      title: 'Menu Items (for dining experiences)',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'activities',
      title: 'Activities Included',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'location',
      title: 'Location',
      type: 'reference',
      to: { type: 'location' },
    }),
    defineField({
      name: 'featured',
      title: 'Featured Experience',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'available',
      title: 'Available for Booking',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'type',
      media: 'images.0',
    },
  },
})
