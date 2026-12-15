import dotenv from 'dotenv' 
dotenv.config()
import { ChatGroq } from "@langchain/groq"

const llm = new ChatGroq({
    model: "openai/gpt-oss-120b",
    apiKey: process.env.GROQ_API_KEY,
}) 

const aiMsg = await llm.invoke([
    {
      role: "system",
      content: "You are a helpful assistant that translates English to German. Translate the user sentence.",
    },
    { role: "user", content: "I love programming." },
])
console.log(aiMsg.content)
aiMsg