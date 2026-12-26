#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/706b1c65b3d50c19c84480823a5fe337485f54427bee23d8bd4f1362ba381d57/contract';
import endContract from '../../snapshots/706b1c65b3d50c19c84480823a5fe337485f54427bee23d8bd4f1362ba381d57/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, fn, foreignKey, primaryKey, sql } from '@prisma/orm-sqlite/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        table: 'chats',
        columns: [
          col('createdAt', 'TEXT', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'sqlite/datetime@1' },
          }),
          col('id', 'TEXT', { notNull: true, codecRef: { codecId: 'sqlite/text@1' } }),
          col('updatedAt', 'TEXT', { notNull: true, codecRef: { codecId: 'sqlite/datetime@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        table: 'messages',
        columns: [
          col('chatId', 'TEXT', { notNull: true, codecRef: { codecId: 'sqlite/text@1' } }),
          col('content', 'TEXT', { notNull: true, codecRef: { codecId: 'sqlite/text@1' } }),
          col('createdAt', 'TEXT', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'sqlite/datetime@1' },
          }),
          col('id', 'TEXT', { notNull: true, codecRef: { codecId: 'sqlite/text@1' } }),
          col('role', 'TEXT', { notNull: true, codecRef: { codecId: 'sqlite/text@1' } }),
          col('updatedAt', 'TEXT', { notNull: true, codecRef: { codecId: 'sqlite/datetime@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          foreignKey(['chatId'], 'chats', ['id'], { onDelete: 'cascade', onUpdate: 'cascade' }),
        ],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
