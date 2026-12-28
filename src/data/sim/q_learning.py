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

alpha, gamma, epsilon = 0.5, 0.9, 0.1
Q = {(row, col): [0, 0, 0, 0] for row in range(3) for col in range(4)}

for episode in range(1, 31):
    s, done = (2, 0), False
    while not done:
        x = random.random()
        if x < epsilon:
            a = random.randrange(4)
        else:
            a = Q[s].index(max(Q[s]))
        s2, r, done = step(s, a)
        target = r + gamma * max(Q[s2])
        Q[s][a] = Q[s][a] + alpha * (target - Q[s][a])
        s = s2
