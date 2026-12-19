import re
name=re.compile(r'\b(?:terry|terri|terrie|davis|davies)\b',re.I)
def check_identity(texts):
    if any(name.search(t) for t in texts):
        raise ValueError('Personal name in model input or target')
