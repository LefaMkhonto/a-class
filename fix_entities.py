#!/usr/bin/env python3
import re

# Files to fix
files_to_fix = [
    "app/terms-of-use/TERMS_OF_USE.tsx",
    "app/privacy-policy/POPIA_PRIVACY_POLICY.tsx",
    "app/tutoring/guide/page.tsx",
]

for filepath in files_to_fix:
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        
        # Fix unescaped double quotes - but only in JSX strings (not in attributes)
        # Look for patterns like text"something"text within JSX
        lines = content.split('\n')
        fixed_lines = []
        
        for line in lines:
            # Skip lines that are imports or code-only
            if line.strip().startswith('import ') or line.strip().startswith('export '):
                fixed_lines.append(line)
                continue
            
            # Replace unescaped double quotes with &quot; in JSX content
            # Pattern: " followed by text followed by " (not in HTML attributes)
            line = re.sub(r'(?<![=\[])&quot;([^&]*?)&quot;', r'&quot;\1&quot;', line)  # Skip already escaped
            
            # Fix: "text" -> &quot;text&quot; (but only in JSX strings, not in props)
            # Look for pattern where quote is surrounded by text characters
            new_line = ""
            in_jsx = False
            i = 0
            while i < len(line):
                if i < len(line) - 1:
                    # Check if we're in a JSX string context (between < and > tags or in text)
                    if line[i] == '"' and not ('=' in line[max(0,i-10):i]):  # Not an attribute
                        # Look for closing quote that's part of text
                        if i > 0 and (line[i-1].isalnum() or line[i-1] in " .,;:!?-('`"):
                            new_line += '&quot;'
                            i += 1
                            continue
                
                new_line += line[i]
                i += 1
            
            # Simpler approach: replace patterns that are clearly text with quotes
            # Pattern: word "word" word -> word &quot;word&quot; word
            line = re.sub(r'(\w+)\s+"([^"]+)"\s+', r'\1 &quot;\2&quot; ', line)
            line = re.sub(r'^(\s+)"([^"]+)"\s+', r'\1&quot;\2&quot; ', line)
            
            # Replace unescaped apostrophes with &apos; in similar contexts
            line = re.sub(r"(\w)'(\w)", r"\1&apos;\2", line)
            
            fixed_lines.append(line)
        
        fixed_content = '\n'.join(fixed_lines)
        
        if fixed_content != original_content:
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(fixed_content)
            print(f"✓ Fixed {filepath}")
        else:
            print(f"✗ No changes needed for {filepath}")
            
    except FileNotFoundError:
        print(f"✗ File not found: {filepath}")
    except Exception as e:
        print(f"✗ Error processing {filepath}: {e}")

print("\nDone!")
