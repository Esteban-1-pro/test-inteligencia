"""Simulacion Monte Carlo: que reduce el margen de error del CI en un CAT con parametros a priori.
Uso: python sim_precision.py
Modelo: 3PL. El motor usa parametros "supuestos"; las respuestas se generan con parametros "reales"
que difieren (error aleatorio tau en b, desplazamiento sistematico delta, a real con ruido).
"""
import numpy as np

rng = np.random.default_rng(42)
GRID = np.linspace(-4, 4, 161)
PRIOR = -0.5 * GRID**2


def p3(theta, a, b, c):
    return c + (1 - c) / (1 + np.exp(-1.7 * a * (theta - b)))


def run(n_items=40, a_model=1.2, c=0.25, tau=0.7, delta=0.0, a_noise=0.25, N=3000, rt_bonus=0.0):
    theta = rng.standard_normal(N)
    logpost = np.tile(PRIOR, (N, 1))
    est = np.zeros(N)
    for _ in range(n_items):
        # item elegido cerca del theta estimado (CAT, randomesque)
        b_model = est + rng.uniform(-0.3, 0.3, N) + (0.15 if c > 0 else 0)
        b_true = b_model + rng.normal(0, tau, N) + delta
        a_true = a_model * np.exp(rng.normal(0, a_noise, N))
        x = rng.random(N) < p3(theta, a_true, b_true, c)
        P = p3(GRID[None, :], a_model, b_model[:, None], c)
        logpost += np.where(x[:, None], np.log(P), np.log(1 - P))
        w = np.exp(logpost - logpost.max(1, keepdims=True))
        w /= w.sum(1, keepdims=True)
        est = (w * GRID).sum(1)
    sd = np.sqrt((w * (GRID - est[:, None]) ** 2).sum(1))
    sd = sd / np.sqrt(1 + rt_bonus)  # ganancia aproximada por info colateral (tiempos)
    err = (est - theta) * 15
    rmse = np.sqrt((err**2).mean())
    se_mod = (sd * 15).mean()
    cover = (np.abs(est - theta) < 1.96 * sd).mean()
    return dict(rmse=rmse, se_model=se_mod, ci95=1.96 * rmse, bias=err.mean(), cover=cover)


SCEN = [
    ("A base: 40 items, 4 opciones, a=1.2, tau=0.7", dict()),
    ("B 8 opciones (c=.125)", dict(c=0.125)),
    ("C respuesta abierta (c=0)", dict(c=0.0)),
    ("D 60 items", dict(n_items=60)),
    ("E a=1.6 (items muy discriminativos)", dict(a_model=1.6)),
    ("F tau=0.4 (dificultad bien modelada)", dict(tau=0.4)),
    ("G C+E+F, 40 items", dict(c=0.0, a_model=1.6, tau=0.4)),
    ("H C+E+F, 60 items", dict(c=0.0, a_model=1.6, tau=0.4, n_items=60)),
    ("I mezcla realista: c=.1, a=1.4, tau=.5, 50 items", dict(c=0.1, a_model=1.4, tau=0.5, n_items=50)),
    ("J = I + desplazamiento sistematico 0.3 DE", dict(c=0.1, a_model=1.4, tau=0.5, n_items=50, delta=0.3)),
    ("K = A + desplazamiento sistematico 0.3 DE", dict(delta=0.3)),
]

if __name__ == "__main__":
    print(f"{'escenario':52s} {'RMSE':>6s} {'SEmod':>6s} {'+-IC95':>7s} {'sesgo':>6s} {'cobert':>6s}")
    for name, kw in SCEN:
        r = run(**kw)
        print(f"{name:52s} {r['rmse']:6.2f} {r['se_model']:6.2f} {r['ci95']:7.2f} {r['bias']:6.2f} {r['cover']:6.2f}")
