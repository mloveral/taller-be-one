// ─────────────────────────────────────────────────────────────────────────────
// ACTIVITY 2-C  ·  Complete the Tasks controller
// ─────────────────────────────────────────────────────────────────────────────
// The service is already written for you. Your job is to wire up the routes.
//
// Endpoints to implement:
//   GET    /tasks          → return all tasks
//   GET    /tasks/:id      → return one task (use ParseIntPipe on :id)
//   POST   /tasks          → create a task, respond with 201
//   PATCH  /tasks/:id      → update a task
//   DELETE /tasks/:id      → delete a task
//
// Hint: look at products.controller.ts for the full pattern.
// ─────────────────────────────────────────────────────────────────────────────

import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto, TaskStatus } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { ApiBody, ApiQuery } from '@nestjs/swagger';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  @ApiQuery({ name: 'status', required: false, enum: TaskStatus })
  findAll(@Query('status') status: string) {
    if (status) {
      return this.tasksService.findAllByStatus(status as TaskStatus);
    }
    return this.tasksService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.tasksService.findOne(id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiBody({ type: CreateTaskDto })
  create(@Body() createTaskDto: CreateTaskDto) {
    return this.tasksService.create(createTaskDto);
  }

  @Patch(':id')
  @ApiBody({ type: UpdateTaskDto })
  update(
    @Param('id', ParseIntPipe) id: number, 
    @Body() updateTaskDto: UpdateTaskDto
  ) {
    return this.tasksService.update(id, updateTaskDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.tasksService.remove(id);
  }
}
