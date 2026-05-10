/**
 * Custom Prisma v7 Driver Adapter for mysql2
 * Implements the DriverAdapter interface using mysql2/promise pool
 */
import type { Pool, PoolConnection, FieldPacket, RowDataPacket } from 'mysql2/promise';
import {
  ok,
  err,
  type DriverAdapter,
  type Query,
  type Result,
  type ResultSet,
  type Transaction,
  type TransactionOptions,
} from '@prisma/driver-adapter-utils';

type StdClient = Pool;
type TransactionClient = PoolConnection;

class Mysql2Transaction implements Transaction {
  constructor(
    private conn: TransactionClient,
    readonly options: TransactionOptions
  ) {}

  async query(query: Query): Promise<Result<ResultSet>> {
    try {
      const [rows, fields] = await this.conn.execute<RowDataPacket[]>(
        { sql: query.sql, values: query.args as unknown[] }
      );
      return ok(toResultSet(rows, fields ?? []));
    } catch (e) {
      return err(toDriverError(e));
    }
  }

  async execute(query: Query): Promise<Result<number>> {
    try {
      const [result] = await this.conn.execute(
        { sql: query.sql, values: query.args as unknown[] }
      );
      return ok((result as { affectedRows: number }).affectedRows ?? 0);
    } catch (e) {
      return err(toDriverError(e));
    }
  }

  async commit(): Promise<Result<void>> {
    try {
      await this.conn.commit();
      this.conn.release();
      return ok(undefined);
    } catch (e) {
      return err(toDriverError(e));
    }
  }

  async rollback(): Promise<Result<void>> {
    try {
      await this.conn.rollback();
      this.conn.release();
      return ok(undefined);
    } catch (e) {
      return err(toDriverError(e));
    }
  }
}

export class PrismaMysql2 implements DriverAdapter {
  readonly provider = 'mysql' as const;
  readonly adapterName = 'prisma-adapter-mysql2' as const;

  constructor(private pool: StdClient) {}

  async queryRaw(query: Query): Promise<Result<ResultSet>> {
    try {
      const [rows, fields] = await this.pool.execute<RowDataPacket[]>(
        { sql: query.sql, values: query.args as unknown[] }
      );
      return ok(toResultSet(rows, fields ?? []));
    } catch (e) {
      return err(toDriverError(e));
    }
  }

  async executeRaw(query: Query): Promise<Result<number>> {
    try {
      const [result] = await this.pool.execute(
        { sql: query.sql, values: query.args as unknown[] }
      );
      return ok((result as { affectedRows: number }).affectedRows ?? 0);
    } catch (e) {
      return err(toDriverError(e));
    }
  }

  async startTransaction(): Promise<Result<Transaction>> {
    try {
      const conn = await this.pool.getConnection();
      await conn.beginTransaction();
      return ok(
        new Mysql2Transaction(conn, { usePhantomQuery: false })
      );
    } catch (e) {
      return err(toDriverError(e));
    }
  }
}

// ----- helpers -----

function toResultSet(rows: RowDataPacket[], fields: FieldPacket[]): ResultSet {
  const columnNames = fields.map((f) => f.name);
  const columnTypes = fields.map(() => 11 satisfies number); // ColumnTypeEnum.Text fallback

  const rowData = rows.map((row) =>
    columnNames.map((col) => {
      const v = row[col];
      if (v === null || v === undefined) return null;
      if (v instanceof Date) return v.toISOString();
      if (typeof v === 'bigint') return v.toString();
      return v;
    })
  );

  return {
    columnNames,
    columnTypes,
    rows: rowData,
    lastInsertId: undefined,
  } as unknown as ResultSet;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function toDriverError(e: any) {
  return {
    kind: 'Mysql' as const,
    code: e?.errno ?? 0,
    message: e?.message ?? String(e),
    severity: 'ERROR' as const,
  };
}
