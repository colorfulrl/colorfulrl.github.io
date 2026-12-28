GOAL, CLIFF = (2, 3), [(2, 1), (2, 2)]
MOVES = [(-1, 0), (0, 1), (1, 0), (0, -1)]  # lên, phải, xuống, trái

def step(s, a):
    row = min(max(s[0] + MOVES[a][0], 0), 2)
    col = min(max(s[1] + MOVES[a][1], 0), 3)
    if (row, col) in CLIFF:
        return (2, 0), -100, False   # rơi vực: quay về điểm đầu
    return (row, col), -1, (row, col) == GOAL

gamma = 0.9
V = {(row, col): 0 for row in range(3) for col in range(4)}

for sweep in range(1, 20):
    delta = 0
    for s in V:
        if s == GOAL or s in CLIFF:
            continue
        q = []
        for a in range(4):
            s2, r, done = step(s, a)
            q.append(r + gamma * V[s2])
        old = V[s]
        V[s] = max(q)
        delta = max(delta, abs(V[s] - old))
    if delta < 0.001:
        break
