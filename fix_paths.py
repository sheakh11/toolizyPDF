import os
import re

# Directory containing the tool HTML files
tools_dir = r"c:\Users\sheak\Desktop\toolizyPDF\tools"

# Pattern to find and replace asset paths
patterns = [
    (r'href="(\.\./)?assets/', 'href="../assets/'),
    (r'src="(\.\./)?assets/', 'src="../assets/'),
]

# Get all HTML files
html_files = [f for f in os.listdir(tools_dir) if f.endswith('.html')]

print(f"Found {len(html_files)} HTML files to update...")

for filename in html_files:
    filepath = os.path.join(tools_dir, filename)
    
    # Read the file
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    original_content = content
    
    # Apply replacements
    for pattern, replacement in patterns:
        content = re.sub(pattern, replacement, content)
    
    # Write back if changed
    if content != original_content:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"✅ Updated: {filename}")
    else:
        print(f"⏭️  Skipped (already correct): {filename}")

print("\n✅ All tool files have been updated with correct relative paths!")
