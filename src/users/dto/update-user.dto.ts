// ─────────────────────────────────────────────────────────────────────────────
// ACTIVITY 3-B  ·  Create UpdateUserDto
// ─────────────────────────────────────────────────────────────────────────────
// Same as CreateUserDto but every field is optional (PATCH semantics).
// ─────────────────────────────────────────────────────────────────────────────

import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsEnum, IsInt, IsOptional, Max, MaxLength, Min, MinLength } from "class-validator";
import { UserRoleEnum } from "./create-user.dto";

export class UpdateUserDto {
    @ApiProperty({ type: String, example: 'John Doe' })
    @IsOptional()
    @MinLength(2)
    @MaxLength(50)
    name?: string;

    @ApiProperty({ type: String, example: 'example.email@mail.com'})
    @IsOptional()
    @IsEmail()
    email?: string;

    @ApiProperty({ type: Number, example: 25 })
    @IsOptional()
    @IsInt()
    @Min(1)
    @Max(120)
    age?: number;

    @ApiProperty({ enum: UserRoleEnum, enumName: 'UserRoleEnum', example: UserRoleEnum.STUDENT })
    @IsOptional()
    @IsEnum(UserRoleEnum)
    role?: UserRoleEnum;
}
