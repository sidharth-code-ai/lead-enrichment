import ast

try:
    with open('app/api/lead_generation.py') as f:
        content = f.read()
    
    tree = ast.parse(content)
    print("✅ AST parse successful - syntax is OK")
    
    functions = [node.name for node in ast.walk(tree) if isinstance(node, ast.FunctionDef)]
    print(f"Functions found: {functions}")
    
    # Check if enrich_leads_from_csv function exists
    if 'enrich_leads_from_csv' in functions:
        print("✅ enrich_leads_from_csv function found")
    else:
        print("❌ enrich_leads_from_csv function NOT found")
        
except SyntaxError as e:
    print(f"❌ Syntax error: {e}")
    print(f"Line {e.lineno}: {e.text}")
except Exception as e:
    print(f"❌ Error: {e}")