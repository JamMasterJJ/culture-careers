const fs = require("fs")
const path = require("path")

function findHeadersImports(dir) {
  const files = fs.readdirSync(dir)

  for (const file of files) {
    const filePath = path.join(dir, file)
    const stat = fs.statSync(filePath)

    if (stat.isDirectory() && !file.startsWith(".") && file !== "node_modules") {
      findHeadersImports(filePath)
    } else if (file.endsWith(".ts") || file.endsWith(".tsx") || file.endsWith(".js") || file.endsWith(".jsx")) {
      try {
        const content = fs.readFileSync(filePath, "utf8")
        if (content.includes("next/headers") || content.includes("cookies()") || content.includes("headers()")) {
          console.log(`Found next/headers import in: ${filePath}`)
          const lines = content.split("\n")
          lines.forEach((line, index) => {
            if (line.includes("next/headers") || line.includes("cookies()") || line.includes("headers()")) {
              console.log(`  Line ${index + 1}: ${line.trim()}`)
            }
          })
        }
      } catch (error) {
        // Skip files that can't be read
      }
    }
  }
}

console.log("Searching for next/headers imports...")
findHeadersImports("./app")
findHeadersImports("./components")
findHeadersImports("./lib")
console.log("Search complete.")
