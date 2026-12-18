import dotenv from 'dotenv' 
dotenv.config()
import { ChatGroq } from "@langchain/groq"
import rl from 'readline/promises'
import { stdin, stdout } from 'process'

const readline = rl.createInterface({
    input: stdin,
    output: stdout,
})

const llm = new ChatGroq({
    model: "openai/gpt-oss-120b",
    apiKey: process.env.GROQ_API_KEY,
}) 

while(true){
    let userinput = await readline.question("Enter ur message")

    const response = await llm.stream([
    {
        role: "user",
        content: userinput  
    }
])
    for await (const chunk of response) {
        process.stdout.write(chunk.content)
    }
}