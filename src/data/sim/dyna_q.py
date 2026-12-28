import random
random.seed(3)

GOAL, CLIFF = (2, 3), [(2, 1), (2, 2)]
MOVES = [(-1, 0), (0, 1), (1, 0), (0, -1)]  # lên, phải, xuống, trái

def step(s, a):
    row = min(max(s[0] + MOVES[a][0], 0), 2)
    col = min(max(s[1] + MOVES[a][1], 0), 3)
    if (row, col) in CLIFF:
        return (2, 0), -100, False   # rơi vực: quay về điểm đầu
    return (row, col), -1, (row, col) == GOAL

def choose(s):
    if random.random() < epsilon:
        return random.randrange(4)
    return Q[s].index(max(Q[s]))

alpha, gamma, epsilon, planning = 0.5, 0.9, 0.1, 3
Q = {(row, col): [0, 0, 0, 0] for row in range(3) for col in range(4)}
model = {}  # trí nhớ: (ô, hướng) -> (thưởng, ô kế)

for episode in range(1, 11):
    s, done = (2, 0), False
    while not done:
        a = choose(s)
        s2, r, done = step(s, a)
        target = r + gamma * max(Q[s2])
        Q[s][a] = Q[s][a] + alpha * (target - Q[s][a])
        model[s, a] = r, s2
        for i in range(planning):
            ps, pa = random.choice(list(model))
            pr, ps2 = model[ps, pa]
            target = pr + gamma * max(Q[ps2])
            Q[ps][pa] = Q[ps][pa] + alpha * (target - Q[ps][pa])
        s = s2
