import { eq } from 'drizzle-orm';
import { db } from '../../db/index.js';
import { usersTable } from '../../db/schema.js';

export class UserRepository {
  static async findByEmail(email: string) {
    const [user] = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.email, email));

    return user;
  }

  static async create(data: {
    fullName: string;
    birthDate: string;
    email: string;
    passwordHash: string;
  }) {
    const [user] = await db.insert(usersTable).values(data).returning();

    return user;
  }

  static async findById(id: string) {
    const [user] = await db
      .select({
        id: usersTable.id,
        fullName: usersTable.fullName,
        birthDate: usersTable.birthDate,
        email: usersTable.email,
        role: usersTable.role,
        isActive: usersTable.isActive,
        createdAt: usersTable.createdAt,
      })
      .from(usersTable)
      .where(eq(usersTable.id, id));

    return user;
  }

  static async findAll() {
    return db
      .select({
        id: usersTable.id,
        fullName: usersTable.fullName,
        birthDate: usersTable.birthDate,
        email: usersTable.email,
        role: usersTable.role,
        isActive: usersTable.isActive,
        createdAt: usersTable.createdAt,
      })
      .from(usersTable);
  }

  static async blockById(id: string) {
    const [user] = await db
      .update(usersTable)
      .set({ isActive: false })
      .where(eq(usersTable.id, id))
      .returning({
        id: usersTable.id,
        isActive: usersTable.isActive,
      });

    return user;
  }
}
