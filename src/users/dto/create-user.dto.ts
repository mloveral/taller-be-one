// ─────────────────────────────────────────────────────────────────────────────
// ACTIVITY 3-A  ·  Create the User DTO from scratch
// ─────────────────────────────────────────────────────────────────────────────
// A User must have:
//   - name    → required string, 2–50 chars
//   - email   → required, must be a valid email address
//               hint: @IsEmail() from class-validator
//   - age     → required number, integer, minimum 1, maximum 120
//               hint: @IsInt(), @Min(), @Max()
//   - role    → optional string; allowed values: 'student' | 'teacher' | 'admin'
//
// Steps:
//   1. Import the decorators you need from 'class-validator'
//   2. Define the class with the correct properties
//   3. Add a decorator to each property
// ─────────────────────────────────────────────────────────────────────────────

import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsEmpty, IsEnum, IsInt, IsNotEmpty, IsOptional, Max, MaxLength, Min, MinLength } from "class-validator";

export enum UserRoleEnum {
    STUDENT = 'student',
    TEACHER = 'teacher',
    ADMIN = 'admin'
}

export class CreateUserDto {
    @ApiProperty({ type: String, example: 'John Doe' })
    @IsNotEmpty()
    @MinLength(2)
    @MaxLength(50)
    name: string;

    @ApiProperty({ type: String, example: 'example.email@mail.com'})
    @IsNotEmpty()
    @IsEmail()
    email: string;

    @ApiProperty({ type: Number, example: 25 })
    @IsNotEmpty()
    @IsInt()
    @Min(1)
    @Max(120)
    age: number;

    @ApiProperty({ enum: UserRoleEnum, enumName: 'UserRoleEnum', example: UserRoleEnum.STUDENT })
    @IsOptional()
    @IsEnum(UserRoleEnum)
    role?: UserRoleEnum;
}
