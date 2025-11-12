import { NextRequest, NextResponse } from "next/server";

import { getAllPosts, getPostById, createPost, deletePost, updatePost } from "@/lib/queries";

export async function GET(request: NextRequest){
    const id = request.nextUrl.searchParams.get("id")

    if (id){
        return NextResponse.json(getPostById(Number(id)) ?? {success: false})
    }
    else {
        return NextResponse.json(getAllPosts())
    }
    // const posts = getAllPosts()


    // Returns the content of the post with ID
    // const r = createPost("Title", "Some content")

    // returns 1 if successful, 0 of unsuccesful
    //const r = deletePost(3)

    // returns 1 if successful, 0 of unsuccesful
    // const r = updatePost(1, "A new title", "Some other content")

    // returns post if successful, undefined if unsuccessful
    //const post = getPostById(1)

    // console.log(post)
}

export async function POST(request: NextRequest){
    const body = await request.json()
    if (!body || !body.title || !body.content){
        return NextResponse.json({success: false})
    }
    return NextResponse.json(createPost(body.title, body.content))
}

export async function DELETE(request: NextRequest){
    const body = await request.json()
    if (!body || !body.id){
        return NextResponse.json({success: false})
    }
    return NextResponse.json(deletePost(body.id))
}