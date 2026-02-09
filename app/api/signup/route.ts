import { PrismaClient } from "@/app/generated/prisma/client"
import { NextRequest, NextResponse } from "next/server"
import prisma from "@/app/lib/db"

// const prismaClient= new PrismaClient()

export async function POST(req :NextRequest)
{
      const data= await req.json()

     await  prisma.user.create({
        data:{
          username:data.username,
          password:data.password
        }
      })
      

  return NextResponse.json({
    message:"user has signed  here"
  })

}

// export async function GET(req:NextRequest)
// {
//   const user =await prismaClient.user.findFirst()
//   return NextResponse.json({
//     user
//   }) 
// }

//do not do it use directly the client here like make client call //here  in home compeoent do not need of creating and api for it