// ─────────────────────────────────────────────────────────────────────────────
// ACTIVITY 2-B  ·  Build the UpdateTaskDto
// ─────────────────────────────────────────────────────────────────────────────
// Requirements:
//   - Same fields as CreateTaskDto but ALL fields are optional (it's a PATCH)
//   - Re-use the same validators but add @IsOptional() to each field
// ─────────────────────────────────────────────────────────────────────────────

import { ApiProperty } from "@nestjs/swagger";
import { IsEnum, IsNotEmpty, IsOptional, IsString, MaxLength, MinLength } from "class-validator";
import { TaskStatus } from "./create-task.dto";

export class UpdateTaskDto {
    @IsString()
    @MinLength(3)
    @MaxLength(100)
    @IsOptional()
    title?: string;

    @IsString()
    @IsOptional()
    @MaxLength(300)
    description?: string;
  
    @ApiProperty({ enum: TaskStatus, enumName: 'TaskStatus', example: "done" })
    @IsOptional()
    @IsEnum(TaskStatus)
    status?: TaskStatus;
}
