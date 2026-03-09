const fs = require('fs')
const path = require('path')

const DIRS = [
    path.join(__dirname, '../src/app/api'),
    path.join(__dirname, '../src/server/actions')
]

function scanAndReplace(dir) {
    if (!fs.existsSync(dir)) return
    const files = fs.readdirSync(dir)
    for (const file of files) {
        const filePath = path.join(dir, file)
        if (fs.statSync(filePath).isDirectory()) {
            scanAndReplace(filePath)
        } else if (filePath.endsWith('.ts') || filePath.endsWith('.tsx')) {
            let content = fs.readFileSync(filePath, 'utf-8')
            
            let modified = false

            if (content.includes('console.log(error)')) {
                if (!content.includes("import { logger }")) {
                    content = "import { logger } from '@/server/lib/logger'\n" + content
                }
                content = content.replace(/console\.log\(error\)/g, "logger.error(error, 'Error in Handler')")
                modified = true
            }

            if (content.includes('console.log(`[Project Action]')) {
                 if (!content.includes("import { logger }")) {
                    content = "import { logger } from '@/server/lib/logger'\n" + content
                }
                content = content.replace(/console\.log/g, "logger.info")
                 modified = true
            }

             if (content.includes('console.log(`[Marketing Action]')) {
                 if (!content.includes("import { logger }")) {
                    content = "import { logger } from '@/server/lib/logger'\n" + content
                }
                content = content.replace(/console\.log/g, "logger.info")
                 modified = true
            }

            if (modified) {
                fs.writeFileSync(filePath, content, 'utf-8')
            }
        }
    }
}

DIRS.forEach(scanAndReplace)
console.log('console.logs reemplazados por el logger centralizado estructurado.')
