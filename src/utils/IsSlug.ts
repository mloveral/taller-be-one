import { registerDecorator, ValidationOptions } from "class-validator";

export function isSlug(validationsOptions?: ValidationOptions) {
    return function (object: Object, propertyName: string) {
        registerDecorator({
            name: 'isSlug',
            target: object.constructor,
            propertyName: propertyName,
            options: validationsOptions,
            validator: {
                validate(value: any) {
                    return typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
                }
            }
        })
    }
}