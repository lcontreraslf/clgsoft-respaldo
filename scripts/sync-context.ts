import fs from 'fs';
import path from 'path';

const FILES_TO_SYNC = [
  // Configuración
  'package.json',
  'drizzle.config.ts',
  // Server
  'src/server/db/client.ts',
  'src/server/db/schema/core.ts',
  'src/server/db/schema/crm.ts',
  'src/server/db/schema/workspace.ts',
  'src/server/db/schema/governance.ts',
  'src/server/tenancy/index.ts',
  'src/server/auth/index.ts',
  'src/server/logging/activity.ts',
  // CRM
  'src/modules/crm/contracts/customers.contract.ts',
  'src/modules/crm/types.ts',
  'src/modules/crm/repositories/customers.repository.interface.ts',
  'src/modules/crm/repositories/customers.repository.ts',
  'src/modules/crm/repositories/customers-mock.repository.ts',
  'src/modules/crm/repositories/index.ts',
  'src/modules/crm/services/customers.service.ts',
  // Scripts
  'scripts/tenant-audit.ts',
  'src/server/db/seed.ts',
];

const TARGET_DIR = 'docs/context';

function main() {
  if (!fs.existsSync(TARGET_DIR)) {
    fs.mkdirSync(TARGET_DIR, { recursive: true });
  }

  let updatedCount = 0;
  let unchangedCount = 0;
  let missingCount = 0;

  for (const file of FILES_TO_SYNC) {
    const sourcePath = path.resolve(process.cwd(), file);
    
    // Rename logic: 'package.json' -> 'package.json', 'src/server/tenancy/index.ts' -> 'src__server__tenancy__index.ts'
    const targetFileName = file.includes('/') ? file.replace(/\//g, '__') : file;
    const targetPath = path.resolve(process.cwd(), TARGET_DIR, targetFileName);

    if (!fs.existsSync(sourcePath)) {
      console.warn(`[WARNING] Archivo fuente no encontrado: ${file}`);
      missingCount++;
      continue;
    }

    const sourceContent = fs.readFileSync(sourcePath, 'utf8');
    
    let targetContent = null;
    if (fs.existsSync(targetPath)) {
      targetContent = fs.readFileSync(targetPath, 'utf8');
    }

    if (sourceContent !== targetContent) {
      fs.writeFileSync(targetPath, sourceContent, 'utf8');
      console.log(`[UPDATED] ${file} -> ${targetFileName}`);
      updatedCount++;
    } else {
      console.log(`[UNCHANGED] ${file}`);
      unchangedCount++;
    }
  }

  console.log(`\nSincronización completada.`);
  console.log(`- Actualizados: ${updatedCount}`);
  console.log(`- Sin cambios: ${unchangedCount}`);
  console.log(`- Faltantes/Warnings: ${missingCount}`);
}

main();
