const openRouterUrl = "https://openrouter.ai/api/v1/chat/completions"
const model = "deepseek/deepseek-chat"

const generateResponse = async (prompt) => {

    const res = await fetch(openRouterUrl, {
        method: "POST",
        headers: {
            Authorization: `Bearer ${process.env.OPENROUTER_API}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            model,
            messages: [
                {
                    role: "system",
                    content: "you must return ONLY valid raw json."
                },
                {
                    role: "user",
                    content: prompt
                }
            ],
            temperature: 0.2,
            max_tokens: 1500
        })
    })

    if (!res.ok) {
        const err = await res.text()
        throw new Error(err)
    }

    const data = await res.json()

    if (!data?.choices?.[0]?.message?.content) {
        throw new Error("Invalid AI response")
    }

    return data.choices[0].message.content
}

export default generateResponse