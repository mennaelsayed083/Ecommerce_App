
import {  ValidatorConstraint, ValidatorConstraintInterface, ValidationArguments,registerDecorator, ValidationOptions,} from 'class-validator';

@ValidatorConstraint({ name: 'checkPrice', async: false })
export class CheckPrice implements ValidatorConstraintInterface {

    validate(value: number, args: ValidationArguments): boolean {
    const originalPrice = (args.object as any)[  args.constraints[0] as string];
    return Number(value) <= Number(originalPrice)
    }

    defaultMessage(args: ValidationArguments): string {
    return 'Sale price must be less than original price';
    }

}


export function IsGte( constraints:string[] =[], validationOptions?: ValidationOptions,) {

    return  (object: Object, propertyName: string) => {
    registerDecorator({
    target: object.constructor,
    propertyName: propertyName,
    options: validationOptions,
    constraints,
    validator: CheckPrice,
    });

    };
}
