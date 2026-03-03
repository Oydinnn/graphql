import { Args, Mutation, Query, Resolver } from "@nestjs/graphql";
import { UsersService } from "./users.service";
import { CreateRes, User } from "./users.model";
import { NotFoundException } from "@nestjs/common";
import { UpdateUserInput, UserDto } from "./dto/create.user.dto";

@Resolver()
export class UsersResolver{
  constructor(private readonly userService: UsersService){}

  @Query(()=> [User])
  getUsers(){
    return this.userService.getAllUsers()
  }

  @Query(()=>User)
  // getUserOne(@Args("id",{type: ()=>Number})id:Number){ ParseIntPipega o'xshab srazi idni numberga o'giryapti
  getUserOne(@Args("id")id:Number){
    
    const users = [
      {id: 12, name:'ali', age:23},
      {id: 1, name:'vali', age:3},
      {id: 2, name:'alim', age:2},
    ]

    const user = users.find(u=>u.id== id)

    if(!user){
      throw new NotFoundException()
    }
    return user
  }


  @Mutation(()=>CreateRes)
  createUser(
    // @Args("name") name: string,
    // @Args("age") age: number,
    @Args("payload") payload: UserDto
  ){
    // console.log(payload);
    return this.userService.createUser(payload)
  }

  @Mutation(()=>CreateRes)
  updateUser(
    @Args("id")id:number,
    @Args("payload") payload: UpdateUserInput
  ){
    return this.userService.update(id, payload)
  }

 
  

  
  @Mutation(()=>CreateRes)
  deleteUser(
    @Args("id")id:number,
  ){
    return this.userService.deleteUser(id)
  }
}
