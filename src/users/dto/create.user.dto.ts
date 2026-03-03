import { Field, InputType } from "@nestjs/graphql";

@InputType()
export class UserDto{
  @Field()
  name:string

  @Field()
  age:number
}

@InputType()
export class UpdateUserInput {
  @Field({ nullable: true })
  name?: string;

  @Field({ nullable: true })
  email?: string;
}