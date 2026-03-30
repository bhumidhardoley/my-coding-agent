import { NextRequest , NextResponse } from "next/server";
export async function POST(request: NextRequest) {
    const {question} = await request.json()

    const response = await fetch('http://localhost:11434/api/generate',{
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            model : 'phi3',
            prompt : `Write a very concise answer ot the question : ${question} strictly using markdown`,
            stream: false
        })
    })
    const data = await response.json()

    return NextResponse.json({response : data.response})
}