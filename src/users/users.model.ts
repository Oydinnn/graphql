import { Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class User {
  @Field(() => Int)
  id: number;

  @Field()
  name: string;

  @Field(() => Int)
  age: number;
}

@ObjectType()
export class CreateRes{
  @Field()
  success: boolean

  @Field()
  message:string
}