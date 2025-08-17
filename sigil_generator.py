# sigil_generator.py

def generate_sigil_from_text(input_text):
    from hashlib import sha256
    hash_val = sha256(input_text.encode()).hexdigest()
    points = [int(hash_val[i:i+2], 16) for i in range(0, 64, 2)]
    return points  # Placeholder for symbol coordinates

if __name__ == "__main__":
    sigil = generate_sigil_from_text("Christina Jenkins + Serethiel")
    print("Sigil Points:", sigil)
