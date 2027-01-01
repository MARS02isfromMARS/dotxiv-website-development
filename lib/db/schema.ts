import {
  boolean,
  customType,
  index,
  integer,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
} from 'drizzle-orm/pg-core'

const bytea = customType<{ data: Buffer; driverData: Buffer }>({
  dataType() {
    return 'bytea'
  },
})

export const user = pgTable('user', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  emailVerified: boolean('emailVerified').notNull().default(false),
  image: text('image'),
  createdAt: timestamp('createdAt', { withTimezone: true, mode: 'date' }).notNull().defaultNow(),
  updatedAt: timestamp('updatedAt', { withTimezone: true, mode: 'date' }).notNull().defaultNow(),
})

export const session = pgTable('session', {
  id: text('id').primaryKey(),
  expiresAt: timestamp('expiresAt', { withTimezone: true, mode: 'date' }).notNull(),
  token: text('token').notNull().unique(),
  createdAt: timestamp('createdAt', { withTimezone: true, mode: 'date' }).notNull().defaultNow(),
  updatedAt: timestamp('updatedAt', { withTimezone: true, mode: 'date' }).notNull().defaultNow(),
  ipAddress: text('ipAddress'),
  userAgent: text('userAgent'),
  userId: text('userId').notNull().references(() => user.id, { onDelete: 'cascade' }),
})

export const account = pgTable('account', {
  id: text('id').primaryKey(),
  accountId: text('accountId').notNull(),
  providerId: text('providerId').notNull(),
  userId: text('userId').notNull().references(() => user.id, { onDelete: 'cascade' }),
  accessToken: text('accessToken'),
  refreshToken: text('refreshToken'),
  idToken: text('idToken'),
  accessTokenExpiresAt: timestamp('accessTokenExpiresAt', { withTimezone: true, mode: 'date' }),
  refreshTokenExpiresAt: timestamp('refreshTokenExpiresAt', { withTimezone: true, mode: 'date' }),
  scope: text('scope'),
  password: text('password'),
  createdAt: timestamp('createdAt', { withTimezone: true, mode: 'date' }).notNull().defaultNow(),
  updatedAt: timestamp('updatedAt', { withTimezone: true, mode: 'date' }).notNull().defaultNow(),
})

export const verification = pgTable('verification', {
  id: text('id').primaryKey(),
  identifier: text('identifier').notNull(),
  value: text('value').notNull(),
  expiresAt: timestamp('expiresAt', { withTimezone: true, mode: 'date' }).notNull(),
  createdAt: timestamp('createdAt', { withTimezone: true, mode: 'date' }).notNull().defaultNow(),
  updatedAt: timestamp('updatedAt', { withTimezone: true, mode: 'date' }).notNull().defaultNow(),
})

export const archiveAdmin = pgTable('archive_admin', {
  userId: text('user_id').primaryKey(),
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'date' }).notNull().defaultNow(),
})

export const archiveDocument = pgTable('archive_document', {
  id: text('id').primaryKey(),
  olympiad: text('olympiad').$type<'ioaa' | 'owao' | 'iao'>().notNull(),
  year: integer('year').notNull(),
  edition: text('edition').notNull().default(''),
  round: text('round').notNull().default(''),
  type: text('type').$type<'paper' | 'solution' | 'other'>().notNull(),
  title: text('title').notNull(),
  language: text('language').notNull(),
  sourceName: text('source_name').notNull(),
  sourceUrl: text('source_url'),
  rights: text('rights').notNull(),
  accessType: text('access_type').$type<'hosted' | 'external' | 'metadata'>().notNull(),
  blobPath: text('blob_path'),
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'date' }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true, mode: 'date' }).notNull().defaultNow(),
})

export const archiveHostedDocument = pgTable('archive_hosted_document', {
  id: text('id').primaryKey(),
  olympiad: text('olympiad').$type<import('@/lib/archive-types').Competition>().notNull(),
  year: integer('year').notNull(),
  edition: text('edition').notNull().default(''),
  round: text('round').notNull().default(''),
  type: text('type').$type<'paper' | 'solution' | 'other'>().notNull(),
  title: text('title').notNull(),
  language: text('language').notNull(),
  sourceName: text('source_name').notNull(),
  sourceUrl: text('source_url'),
  rights: text('rights').notNull(),
  accessType: text('access_type').$type<'hosted'>().notNull().default('hosted'),
  blobPath: text('blob_path').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'date' }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true, mode: 'date' }).notNull().defaultNow(),
})

export const archiveNationalDocument = pgTable('archive_national_document', {
  id: text('id').primaryKey(),
  olympiad: text('olympiad').$type<'inao' | 'bdoaa' | 'caao' | 'usaao' | 'baao' | 'czech'>().notNull(),
  year: integer('year').notNull(),
  edition: text('edition').notNull().default(''),
  round: text('round').notNull().default(''),
  type: text('type').$type<'paper' | 'solution' | 'other'>().notNull(),
  title: text('title').notNull(),
  language: text('language').notNull(),
  sourceName: text('source_name').notNull(),
  sourceUrl: text('source_url').notNull(),
  rights: text('rights').notNull(),
  accessType: text('access_type').$type<'external'>().notNull().default('external'),
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'date' }).notNull().defaultNow(),
})

export const friendship = pgTable('friendship', {
  id: text('id').primaryKey(),
  userId: text('userId').notNull(),
  friendId: text('friendId').notNull(),
  status: text('status').$type<'pending' | 'accepted' | 'declined'>().notNull().default('pending'),
  createdAt: timestamp('createdAt', { withTimezone: true, mode: 'date' }).notNull().defaultNow(),
}, (table) => [
  uniqueIndex('friendship_direction_unique').on(table.userId, table.friendId),
  index('friendship_owner_status_idx').on(table.userId, table.status),
  index('friendship_recipient_status_idx').on(table.friendId, table.status),
])

export const profilePhoto = pgTable('profile_photo', {
  userId: text('user_id').primaryKey().references(() => user.id, { onDelete: 'cascade' }),
  data: bytea('data').notNull(),
  contentType: text('content_type').notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true, mode: 'date' }).notNull().defaultNow(),
})

export const quizInvitation = pgTable('quiz_invitation', {
  id: text('id').primaryKey(),
  userId: text('userId').notNull(),
  recipientId: text('recipientId').notNull(),
  quizType: text('quizType').$type<'constellation' | 'messier'>().notNull(),
  score: integer('score').notNull(),
  recipientScore: integer('recipientScore'),
  totalQuestions: integer('totalQuestions').notNull(),
  status: text('status').$type<'pending' | 'accepted' | 'completed' | 'declined'>().notNull().default('pending'),
  createdAt: timestamp('createdAt', { withTimezone: true, mode: 'date' }).notNull().defaultNow(),
}, (table) => [
  index('quiz_invitation_recipient_status_idx').on(table.recipientId, table.status),
  index('quiz_invitation_owner_status_idx').on(table.userId, table.status),
])
