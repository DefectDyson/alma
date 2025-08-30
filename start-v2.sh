#!/bin/bash

# Zuzi Website v2 - Standalone Startup Script
# This ensures v2 always works independently without symbolic link issues

echo "🚀 Starting Zuzi Website v2..."
echo "📂 Current directory: $(pwd)"
echo

# Check if we're in the right directory
if [[ ! -f "package.json" || ! -f "index.html" ]]; then
    echo "❌ Error: Not in the v2 directory. Please run this script from /mnt/c/Projekte/Zuzi_Website_v2/"
    exit 1
fi

# Validate all resources first
echo "🔍 Validating resources..."
if node validate-resources.js; then
    echo "✅ All resources validated successfully!"
else
    echo "⚠️  Resource validation failed. Installing dependencies..."
    npm install
    echo
    echo "🔍 Re-validating after installation..."
    node validate-resources.js
fi

echo
echo "🌐 Starting web server..."
echo "📋 Server will be available at:"
echo "   • http://localhost:3000"
echo "   • http://127.0.0.1:3000"
echo
echo "🛑 Press Ctrl+C to stop the server"
echo

# Kill any existing servers on port 3000
lsof -ti:3000 | xargs kill -9 2>/dev/null || true

# Start the server with proper settings
npx serve . -l 3000 --single