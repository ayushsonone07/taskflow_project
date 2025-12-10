import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import bcrypt from "bcryptjs";
import User from "@/models/user.js";

export async function POST(req) {
    try {
        await connectDB();

        const {name, email, password} = await req.json();

        const userExist = await User.findOne({email});
        if(userExist){
            return NextResponse.json({error: "User alreday exist!"}, {status: 400});
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({name, email, password: hashedPassword});

        return NextResponse.json({message: "User Created Successfully!"},{status: 201});
    } catch (error) {
        return NextResponse.json({error: error.message},{status: 501});
    }
}

// import { NextResponse } from 'next/server';

// export async function POST(request) {
//   const data = await request.json(); // or formData
//   console.log(data);
//   return NextResponse.json({ message: 'Success', data }, { status: 200 });
// }

// import { NextResponse } from "next/server";
// import User from "@/models/user";
// import connectDB from "@/lib/db";

// export async function POST(req) {
//   await connectDB();

//   const body = await req.json();
//   const newUser = await User.create(body);

//   return NextResponse.json({
//     success: true,
//     data: newUser,
//   });
// }

