import re

# Read the original file  
with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Make ONLY the necessary replacements
replacements = [
    ('href="assets/css/', 'href="./assets/css/'),
    ('src="assets/js/', 'src="./assets/js/'),
]

original_content = content

for old, new in replacements:
    content = content.replace(old, new)

# Write back
with open('index.html', 'w', encoding='utf-8') as f:
    f.write(content)

if content != original_content:
    print("✅ Successfully updated paths in index.html")
    print(f"   - Changed 'assets/' to './assets/' in CSS and JS references")
else:
    print("⚠️  No changes needed - paths already correct")
