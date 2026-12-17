import dotenv from 'dotenv' 
dotenv.config()
import { ChatGroq } from "@langchain/groq"
import rl from 'readline/promises'
import { stdin, stdout } from 'process'

const readline = rl.createInterface({
    input: stdin,
    output: stdout,
})

let userinput = await readline.question("Enter your message")

console.log(userinput)

readline.close()

const llm = new ChatGroq({
    model: "openai/gpt-oss-120b",
    apiKey: process.env.GROQ_API_KEY,
}) 

const aiMsg = await llm.invoke("what is ozone layer")
console.log(aiMsg.content)