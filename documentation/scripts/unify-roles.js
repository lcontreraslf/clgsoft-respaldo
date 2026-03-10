const fs = require('fs')
const path = require('path')

const DIRS = [
    path.join(__dirname, '../src/configs/navigation.config'),
    path.join(__dirname, '../src/configs/routes.config')
]

function replaceInFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf-8')
    
    // Replace imports
    content = content.replace(/import\s+{\s*ADMIN\s*,\s*USER\s*}\s+from\s+['"]@\/constants\/roles\.constant['"]/g, "import { OWNER, ADMIN, MEMBER, VIEWER } from '@/constants/roles.constant'")
    
    // Replace arrays
    content = content.replace(/\[ADMIN,\s*USER\]/g, "[OWNER, ADMIN, MEMBER, VIEWER]")
    content = content.replace(/\[ADMIN\]/g, "[OWNER, ADMIN]")
    
    fs.writeFileSync(filePath, content, 'utf-8')
}

function scanAndReplace(dir) {
    if (!fs.existsSync(dir)) return
    const files = fs.readdirSync(dir)
    for (const file of files) {
        const filePath = path.join(dir, file)
        if (fs.statSync(filePath).isDirectory()) {
            scanAndReplace(filePath)
        } else if (filePath.endsWith('.ts') || filePath.endsWith('.tsx')) {
            replaceInFile(filePath)
        }
    }
}

DIRS.forEach(scanAndReplace)
console.log('Roles unificados en rutas y navegación.')
