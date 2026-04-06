import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()
// single post api

// const main = async () => {
//   const user = await prisma.user.create({
//     data: {
//       name: "arpita",
//       email: "arpita@gmail.com"
//     }
//   })
//   console.log(user)
// }

// multiple post api
// const main=async ()=>{
//   const user1=await prisma.user.createMany({
//     data:[
//       {name:"arpait",email:"aaar123@gmail.com"},
//       {name:"aaar",email:"aa123r@gmail.com"},
//       {name:"rama",email:"ram123@gmail.com"}
//     ]
//   })
//   console.log(user1)
// }

// read the data 
// const main=async()=>{
// // to read the multiple data
//   // const user=await prisma.user.findMany();

//   //  to find the single data
//   const user=await prisma.user.findUnique({
//     where:{id:3}
//   })
//   console.log(user)
// }

// update the data

// const main =async()=>{
//   const updateUser=await prisma.user.update({
//     where:{id:3},
//     data:{name:"sandhya"}
//   })
//   console.log(updateUser)
// }

// delete the data
const main=async()=>{
  const deleteUser=await prisma.user.delete({
    where:{id:1}
  })
  console.log(deleteUser)
}


main()
  .catch((e) => console.error(e))
  .finally(async () => {
    await prisma.$disconnect()
  })