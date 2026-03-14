const extractJson = (text) => {

  if (!text) return null

  try {

    const cleaned = text
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .trim()

    const firstBrace = cleaned.indexOf("{")
    const lastBrace = cleaned.lastIndexOf("}")

    if (firstBrace === -1 || lastBrace === -1) {
      return null
    }

    const jsonString = cleaned.slice(firstBrace, lastBrace + 1)

    const parsed = JSON.parse(jsonString)

    return parsed

  } catch (error) {
    console.log("JSON parse error:", error)
    return null
  }

}

export default extractJson