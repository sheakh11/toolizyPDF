import re

# Read the corrupt file
with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Fix the issue: looks like it got compressed/minified
# Let's check if we have a backup or need to restore from tools

# Actually, let's try a different approach - use sed to replace
import subprocess

# Create a simpler Python script to fix this
replacements = [
    ('href="assets/css/', 'href="./assets/css/'),
    ('src="assets/js/', 'src="./assets/js/'),
]

try:
    with open('index.html', 'r', encoding='utf-8') as f:
        content = f.read()
    
    for old, new in replacements:
        content = content.replace(old, new)
    
    with open('index.html', 'w', encoding='utf-8') as f:
        f.write(content)
    
    print("✅ Fixed index.html paths!")
except Exception as e:
    print(f"❌ Error: {e}")
