import random
random.seed(2)

alpha, gamma = 0.05, 1
V = [0.5, 0.5, 0.5, 0.5, 0.5]  # các ô A B C D E

for episode in range(1, 101):
    s = 2  # bắt đầu ở ô C
    while 0 <= s <= 4:
        s2 = s + random.choice([-1, 1])
        r = 1 if s2 == 5 else 0
        v2 = V[s2] if 0 <= s2 <= 4 else 0
        target = r + gamma * v2
        V[s] = V[s] + alpha * (target - V[s])
        s = s2
