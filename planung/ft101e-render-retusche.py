# SPDX-License-Identifier: GPL-3.0-only
# Copyright (c) Marcel Sauder aka FerienBSD
# Entfernt aus der Grafik ft101e-render-original.jpg die eingebrannten Zeiger (Knöpfe, Nadel), die das Skript selbst zeichnet.
# Aufruf: python3 planung/ft101e-render-retusche.py
import cv2, math, numpy as np
src = cv2.imread("planung/ft101e-render-original.jpg")
mask = np.zeros(src.shape[:2], np.uint8)

def balken(cx, cy, grad, r1, r2, halb):
    """Balken vom Knopfmittelpunkt aus, Winkel 0 = oben, im Uhrzeigersinn"""
    a = math.radians(grad); dx, dy = math.sin(a), -math.cos(a); nx, ny = -dy, dx
    p = [(cx + dx*r1 + nx*halb, cy + dy*r1 + ny*halb), (cx + dx*r2 + nx*halb, cy + dy*r2 + ny*halb),
         (cx + dx*r2 - nx*halb, cy + dy*r2 - ny*halb), (cx + dx*r1 - nx*halb, cy + dy*r1 - ny*halb)]
    cv2.fillPoly(mask, [np.array(p, np.int32)], 255)

balken(878, 118, 0, 26, 47, 4.5)      # PLATE
balken(1068, 116, 0, 26, 47, 4.5)     # LOADING
balken(878, 256, 0, 24, 45, 4.5)      # PRESELECT
balken(1070, 256, 90, 36, 70, 6.5)    # CARRIER (Hebel zur 8)
balken(233, 413, 0, 22, 44, 4.5)      # MODE
balken(402, 410, 150, 30, 62, 6.5)    # AF GAIN (Hebel)
balken(878, 417, 0, 24, 46, 4.5)      # BAND
cv2.line(mask, (141, 116), (190, 157), 255, 11)   # Nadel S-Meter (Spitze liegt auf der Skala bei 0)
out = cv2.inpaint(src, mask, 3, cv2.INPAINT_NS)
out[152:170, 118:300] = src[152:170, 118:300]   # Fensterrand unter der Skala bleibt wie im Original
cv2.imwrite("docs/assets/images/ft101e-render.jpg", out, [cv2.IMWRITE_JPEG_QUALITY, 92])
