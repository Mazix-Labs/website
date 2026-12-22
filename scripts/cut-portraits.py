"""Cuts the team photos out of their backdrop for the block portraits.
Run after changing a photo: python3 scripts/cut-portraits.py"""
import glob, os
import cv2, numpy as np
from PIL import Image

out = 'public/images/team/cut'
os.makedirs(out, exist_ok=True)
for f in sorted(glob.glob('public/images/team/*.webp')):
    im = np.array(Image.open(f).convert('RGB').resize((400, 500), Image.LANCZOS))
    m = np.full(im.shape[:2], cv2.GC_PR_FGD, np.uint8)
    m[:, :14] = m[:, -14:] = cv2.GC_PR_BGD
    m[:300, :45] = m[:300, -45:] = cv2.GC_BGD
    m[:18] = cv2.GC_BGD
    cv2.ellipse(m, (200, 190), (52, 82), 0, 0, 360, cv2.GC_FGD, -1)
    cv2.rectangle(m, (130, 380), (270, 499), cv2.GC_FGD, -1)
    cv2.grabCut(im[:, :, ::-1].copy(), m, None, np.zeros((1, 65)), np.zeros((1, 65)), 8, cv2.GC_INIT_WITH_MASK)
    a = np.where((m == 1) | (m == 3), 255, 0).astype(np.uint8)
    n, lab, st, _ = cv2.connectedComponentsWithStats(a)
    a = np.where(lab == 1 + np.argmax(st[1:, 4]), 255, 0).astype(np.uint8)
    a = cv2.morphologyEx(a, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
    inv = cv2.copyMakeBorder(255 - a, 1, 0, 1, 1, cv2.BORDER_CONSTANT, value=255)  # fill holes
    cv2.floodFill(inv, None, (0, 0), 0)
    a = np.maximum(a, inv[1:, 1:-1])
    g = cv2.cvtColor(im, cv2.COLOR_RGB2GRAY)
    g = cv2.createCLAHE(2.6, (6, 6)).apply(g)
    g = cv2.addWeighted(g, 1.7, cv2.GaussianBlur(g, (0, 0), 7), -0.7, 0)
    size = (112, 140)
    ga = np.dstack([cv2.resize(g, size, interpolation=cv2.INTER_AREA), cv2.resize(a, size, interpolation=cv2.INTER_AREA)])
    Image.fromarray(ga, 'LA').convert('RGBA').save(f'{out}/{os.path.basename(f)}', lossless=True)
