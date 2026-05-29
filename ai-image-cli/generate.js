import OpenAI from "openai"
import fs from "fs"

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
})

// берем prompt из терминала
const prompt = process.argv.slice(2).join(" ")

if (!prompt) {
  console.log("Напишите prompt")
  process.exit(1)
}

async function generate() {
  const result = await client.images.generate({
    model: "gpt-image-1",
    prompt: prompt,
    size: "1024x1024"
  })

  const image_base64 = result.data[0].b64_json
  const buffer = Buffer.from(image_base64, "base64")

  const fileName = `image-${Date.now()}.png`

  fs.writeFileSync(fileName, buffer)

  console.log("Сохранено:", fileName)
}

generate()