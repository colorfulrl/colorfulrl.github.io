import random
random.seed(2)

alpha, gamma = 0.05, 1
V = [0.5, 0.5, 0.5, 0.5, 0.5]  # các ô A B C D E

for episode in range(1, 101):
    s, path = 2, []  # bắt đầu ở ô C
    while 0 <= s <= 4:
        s2 = s + random.choice([-1, 1])
        r = 1 if s2 == 5 else 0
        path.append((s, r))
        s = s2
    G = 0
    for s, r in reversed(path):
        G = r + gamma * G
        V[s] = V[s] + alpha * (G - V[s])
