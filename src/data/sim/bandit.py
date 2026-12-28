import random
random.seed(1)

q_true = [0.2, 0.5, 0.8, 0.4]  # xác suất trúng thật, agent không biết
epsilon = 0.1
Q = [0, 0, 0, 0]  # điểm ước lượng của từng máy
N = [0, 0, 0, 0]  # số lần đã kéo từng máy

for t in range(1, 201):
    x = random.random()
    if x < epsilon:
        a = random.randrange(4)
    else:
        a = Q.index(max(Q))
    r = 1 if random.random() < q_true[a] else 0
    N[a] = N[a] + 1
    Q[a] = Q[a] + (r - Q[a]) / N[a]
