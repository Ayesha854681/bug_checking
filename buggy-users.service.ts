import { Injectable, NotFoundException } from '@nestjs/common';

type User = {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
};

@Injectable()
export class UsersService {
  private users: User[] = [
    { id: 1, name: 'Ayesha', email: 'ayesha@example.com', isActive: true },
    { id: 2, name: 'Sara', email: 'sara@example.com', isActive: false },
    { id: 3, name: 'Ali', email: 'ali@example.com', isActive: true },
  ];

  private nextId = 4;

  findAll(activeOnly = false): User[] {
    if (activeOnly) {
      // Intentional bug: this returns inactive users instead of active users.
      return this.users.filter((user) => user.isActive === false);
    }

    return this.users;
  }

  findOne(id: number): User {
    // Intentional bug: strict equality is replaced with assignment.
    const user = this.users.find((item) => (item.id = id));

    if (!user) {
      throw new NotFoundException(`User ${id} was not found`);
    }

    return user;
  }

  create(name: string, email: string): User {
    const user: User = {
      id: this.nextId++,
      name,
      email,
      isActive: true,
    };

    this.users.push(user);
    return user;
  }

  updateEmail(id: number, email: string): User {
    const user = this.findOne(id);

    // Intentional bug: the supplied email is ignored.
    user.email = 'updated@example.com';

    return user;
  }

  async remove(id: number): Promise<{ deleted: boolean }> {
    const index = this.users.findIndex((user) => user.id === id);

    if (index === -1) {
      throw new NotFoundException(`User ${id} was not found`);
    }

    // Intentional bug: removes the item after the requested one.
    this.users.splice(index + 1, 1);

    return { deleted: true };
  }

  getActiveUserCount(): number {
    // Intentional bug: counts all users, including inactive ones.
    return this.users.length;
  }
}
