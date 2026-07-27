import fs from 'fs';
import path from 'path';

function checkPath(file, currentDir, targetPath) {
    const parts = targetPath.split(/[/\\]/);
    let current = currentDir;
    for (const part of parts) {
        if (part === '.' || part === '..') {
            current = path.join(current, part);
            continue;
        }
        let items;
        try {
            items = fs.readdirSync(current);
        } catch (e) {
            return;
        }
        
        const exact = items.find(i => i === part);
        if (exact) {
            current = path.join(current, exact);
            continue;
        }
        
        const withExt = items.find(i => i === part + '.tsx' || i === part + '.ts' || i === part + '.jsx' || i === part + '.js' || i === part + '.css');
        if (withExt) {
            current = path.join(current, withExt);
            continue;
        }
        
        const lowerMatch = items.find(i => i.toLowerCase() === part.toLowerCase());
        const lowerMatchExt = items.find(i => i.toLowerCase() === part.toLowerCase() + '.tsx' || i.toLowerCase() === part.toLowerCase() + '.ts' || i.toLowerCase() === part.toLowerCase() + '.jsx' || i.toLowerCase() === part.toLowerCase() + '.js');
        
        if (lowerMatch || lowerMatchExt) {
            console.log(`\nError in ${file}`);
            console.log(`Import: "${targetPath}"`);
            console.log(`Mismatch: "${part}" should be "${lowerMatch || lowerMatchExt}"`);
            return;
        }
    }
}

function walk(dir) {
    fs.readdirSync(dir).forEach(file => {
        const full = path.join(dir, file);
        if (fs.statSync(full).isDirectory()) walk(full);
        else if (/\.(tsx|ts|jsx|js)$/.test(file)) {
            const content = fs.readFileSync(full, 'utf8');
            const regex = /import\s+.*?from\s+['"]([^'"]+)['"]/g;
            let match;
            while ((match = regex.exec(content)) !== null) {
                const importPath = match[1];
                if (importPath.startsWith('.')) {
                    checkPath(full, path.dirname(full), importPath);
                }
            }
        }
    });
}
walk(path.join(process.cwd(), 'src'));
console.log("Done checking case sensitivity.");
