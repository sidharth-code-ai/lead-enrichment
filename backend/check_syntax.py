import ast

def check_syntax():
    try:
        with open('app/api/lead_generation.py', 'r') as f:
            content = f.read()
        
        # Try to parse the entire file
        try:
            tree = ast.parse(content)
            print("✅ Full file parses correctly")
            return True
        except SyntaxError as e:
            print(f"❌ Syntax error in full file:")
            print(f"  Line {e.lineno}: {e.text}")
            print(f"  Error: {e.msg}")
            
            # Try to find where the syntax breaks
            lines = content.split('\n')
            print(f"\n🔍 Checking line by line around error (line {e.lineno})...")
            
            start = max(0, e.lineno - 5)
            end = min(len(lines), e.lineno + 5)
            
            for i in range(start, end):
                marker = " >>> " if i == e.lineno - 1 else "     "
                print(f"{marker}{i+1:3d}: {lines[i]}")
            
            return False
            
    except Exception as e:
        print(f"❌ Error reading file: {e}")
        return False

def check_parens_balance():
    try:
        with open('app/api/lead_generation.py', 'r') as f:
            lines = f.readlines()
        
        parens = 0
        brackets = 0
        braces = 0
        
        for line_num, line in enumerate(lines, 1):
            for char in line:
                if char == '(':
                    parens += 1
                elif char == ')':
                    parens -= 1
                elif char == '[':
                    brackets += 1
                elif char == ']':
                    brackets -= 1
                elif char == '{':
                    braces += 1
                elif char == '}':
                    braces -= 1
            
            # Check if any become negative (more closing than opening)
            if parens < 0:
                print(f"❌ Unmatched closing parenthesis at line {line_num}")
                print(f"    {line.strip()}")
            if brackets < 0:
                print(f"❌ Unmatched closing bracket at line {line_num}")
                print(f"    {line.strip()}")
            if braces < 0:
                print(f"❌ Unmatched closing brace at line {line_num}")
                print(f"    {line.strip()}")
        
        print(f"\n📊 Final balance:")
        print(f"  Parentheses: {parens} (should be 0)")
        print(f"  Brackets: {brackets} (should be 0)")
        print(f"  Braces: {braces} (should be 0)")
        
        if parens == 0 and brackets == 0 and braces == 0:
            print("✅ All brackets are balanced")
        else:
            print("❌ Unbalanced brackets found")
            
    except Exception as e:
        print(f"❌ Error checking brackets: {e}")

if __name__ == "__main__":
    print("🔍 Checking syntax issues in lead_generation.py")
    print("=" * 50)
    
    check_syntax()
    print("\n" + "=" * 50)
    check_parens_balance()