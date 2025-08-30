#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🔍 Validating Zuzi Website v2 Resources...\n');

// Define required files and directories
const requiredFiles = [
    'index.html',
    'package.json',
    'api-proxy.js',
    'css/styles.css',
    'css/word-selection.css',
    'css/ai-response.css',
    'css/scroll-effects.css',
    'js/main.js',
    'js/ai-integration.js',
    'js/word-selection.js'
];

const requiredDirectories = [
    'css',
    'js',
    'images',
    'node_modules'
];

let allValid = true;

// Check directories
console.log('📁 Checking directories...');
requiredDirectories.forEach(dir => {
    if (fs.existsSync(dir) && fs.statSync(dir).isDirectory()) {
        console.log(`✅ ${dir}/`);
    } else {
        console.log(`❌ Missing directory: ${dir}/`);
        allValid = false;
    }
});

console.log('\n📄 Checking files...');
// Check files
requiredFiles.forEach(file => {
    if (fs.existsSync(file) && fs.statSync(file).isFile()) {
        const size = fs.statSync(file).size;
        if (size > 0) {
            console.log(`✅ ${file} (${size} bytes)`);
        } else {
            console.log(`⚠️  ${file} exists but is empty`);
            allValid = false;
        }
    } else {
        console.log(`❌ Missing file: ${file}`);
        allValid = false;
    }
});

// Check node_modules installation
console.log('\n📦 Checking dependencies...');
const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
const dependencies = { ...packageJson.dependencies, ...packageJson.devDependencies };

Object.keys(dependencies).forEach(dep => {
    const depPath = path.join('node_modules', dep);
    if (fs.existsSync(depPath)) {
        console.log(`✅ ${dep}`);
    } else {
        console.log(`❌ Missing dependency: ${dep}`);
        allValid = false;
    }
});

// Check for symbolic links that might cause issues
console.log('\n🔗 Checking for problematic symbolic links...');
const checkSymlinks = (dir) => {
    try {
        const entries = fs.readdirSync(dir, { withFileTypes: true });
        entries.forEach(entry => {
            if (entry.isSymbolicLink()) {
                const linkPath = path.join(dir, entry.name);
                const realPath = fs.readlinkSync(linkPath);
                console.log(`🔗 Found symlink: ${linkPath} -> ${realPath}`);
                
                // Check if the target exists
                try {
                    fs.accessSync(linkPath);
                    console.log(`✅ Symlink target accessible`);
                } catch (e) {
                    console.log(`❌ Symlink target not accessible: ${e.message}`);
                    allValid = false;
                }
            }
        });
    } catch (e) {
        // Directory doesn't exist or can't be read
    }
};

checkSymlinks('.');

console.log('\n' + '='.repeat(50));
if (allValid) {
    console.log('🎉 All resources validated successfully!');
    console.log('💡 Your Zuzi Website v2 should work perfectly.');
    process.exit(0);
} else {
    console.log('⚠️  Some resources are missing or invalid.');
    console.log('💡 Run "npm install" to fix dependencies.');
    process.exit(1);
}