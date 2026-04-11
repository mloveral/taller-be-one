// ─────────────────────────────────────────────────────────────────────────────
// ACTIVITY 3-C  ·  Implement UsersService
// ─────────────────────────────────────────────────────────────────────────────
// Create an in-memory service following the same pattern as ProductsService.
//
// Requirements:
//   - Store users in a private array
//   - Pre-populate with at least 2 seed users
//   - Implement: findAll, findOne(id), create(dto), update(id, dto), remove(id)
//   - findOne must throw NotFoundException when user is not found
//
// Interface to use:
//   export interface User {
//     id: number;
//     name: string;
//     email: string;
//     age: number;
//     role: string;
//   }
// ─────────────────────────────────────────────────────────────────────────────

import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { Task } from 'src/tasks/tasks.service';

export interface User {
  id: number;
  name: string;
  email: string;
  age: number;
  role: string;
}

@Injectable()
export class UsersService {
  private users: User[] = [
    { id: 1, name: 'Alice Smith', email: 'a.smith@yahoo.com', age: 30, role: 'teacher' },
    { id: 2, name: 'Bob Johnson', email: 'b.johnson@hotmail.com', age: 22, role: 'student' },
    { id: 3, name: 'Charlie Brown', email: 'c.brown@gmail.com', age: 28, role: 'admin' },
  ];
  private nextId = 4;

  findAll(): User[] {
    return this.users;
  }

  findOne(id: number): User {
    const user = this.users.find((u) => u.id === id);
    if (!user) throw new NotFoundException(`User #${id} not found`);
    return user;
  }

  findOneByEmail(email: string): User {
    const user = this.users.find((u) => u.email === email);
    if (!user) throw new NotFoundException(`User with email ${email} not found`);
    return user;
  }

  findAllUserTasks(id: number, tasks: Task[]): Task[] {
    const user = this.findOne(id);
    return tasks.filter(t => t.title.toLowerCase().startsWith(user.name.toLowerCase()));
  }

  create(dto: CreateUserDto): User {
    if (this.users.find(u => u.email === dto.email)) {
      throw new ConflictException('Email already registered');
    }

    const user: User = {
      id: this.nextId++,
      name: dto.name,
      email: dto.email,
      age: dto.age,
      role: dto.role ?? 'student'
    };
    this.users.push(user);
    return user;
  }

  update(id: number, dto: UpdateUserDto): User {
    const user = this.findOne(id);
    Object.assign(user, dto);
    return user;
  }

  remove(id: number): User {
    const user = this.findOne(id);
    this.users = this.users.filter((u) => u.id !== id);
    return user;
  }
}
