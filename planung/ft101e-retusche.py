# SPDX-FileCopyrightText: FerienBSD aka Marcel Sauder
# SPDX-License-Identifier: GPL-3.0-only
# Aufruf: python3 planung/ft101e-retusche.py docs/assets/images/ft101e-front.jpg docs/assets/images/ft101e-abstimm.jpg (braucht opencv-python und numpy)
import cv2, numpy as np, sys
src, dst = sys.argv[1], sys.argv[2]
im = cv2.imread(src)
H, W = im.shape[:2]
def maske(*polys):
    m = np.zeros((H, W), np.uint8)
    for p in polys: cv2.fillPoly(m, [np.array(p, np.int32)], 255)
    return m
def inpaint(img, m, r=4, flag=cv2.INPAINT_NS, grow=2):
    m = cv2.dilate(m, np.ones((3, 3), np.uint8), iterations=grow)
    return cv2.inpaint(img, m, r, flag)
out = im.copy()
out = inpaint(out, maske([(1476,170),(1480,152),(1491,143),(1504,143),(1507,151),(1500,166),(1489,172)]), 3)            # PLATE
out = inpaint(out, maske([(1786,178),(1797,170),(1809,185),(1798,196)]), 3)                                             # LOADING
out = inpaint(out, maske([(1510,428),(1512,408),(1522,401),(1537,403),(1541,414),(1531,431)]), 3)                       # PRESELECT
out = inpaint(out, maske([(1760,527),(1771,519),(1783,525),(1779,537),(1764,538)]), 3)                                  # CARRIER Marke
out = inpaint(out, maske([(1716,558),(1736,548),(1762,551),(1788,564),(1790,590),(1772,598),(1736,600),(1714,590)]), 5, cv2.INPAINT_TELEA, 1)  # CARRIER Hebel
# POWER und HEATER: überstehende Teile der eingebrannten Wippen mit sauberer Frontplatte aus der Nachbarschaft überdecken (weicher Rand);
# die Wippen selbst werden im Skript neu gezeichnet
def klon(img, x0, y0, x1, y1, dx, dy):
    quelle = img[y0 + dy:y1 + dy, x0 + dx:x1 + dx].copy()
    alpha = np.zeros((y1 - y0, x1 - x0), np.float32)
    alpha[3:-3, 3:-3] = 1.0
    alpha = cv2.GaussianBlur(alpha, (0, 0), 2.0)[..., None]
    img[y0:y1, x0:x1] = (quelle * alpha + img[y0:y1, x0:x1] * (1 - alpha)).astype(np.uint8)
klon(out, 106, 522, 130, 570, -26, 0)     # POWER links
klon(out, 182, 518, 206, 568, 28, 0)      # POWER rechts
klon(out, 242, 526, 264, 568, -26, 0)     # HEATER links
klon(out, 316, 516, 338, 568, 20, 20)     # HEATER rechts
# METER-Hebel: im schwarzen Schlitz übermalen
cv2.rectangle(out, (584, 205), (627, 236), (14, 13, 12), -1)
# MOX-Hebel: herausragender Teil per Inpaint, Schlitz schwarz
out = inpaint(out, maske([(366,500),(380,497),(394,499),(394,539),(380,539),(366,531)]), 6, cv2.INPAINT_TELEA, 1)
cv2.ellipse(out, (412, 520), (17, 20), 0, 0, 360, (12, 12, 14), -1)
# verdecktes zweites T von «PTT» nachzeichnen, etwas schmaler und gedämpft wie die übrigen Buchstaben
farbe = (178, 196, 206)
cv2.rectangle(out, (372, 508), (383, 511), farbe, -1)
cv2.rectangle(out, (376, 508), (379, 521), farbe, -1)
out[505:525, 370:386] = cv2.GaussianBlur(out[505:525, 370:386], (3, 3), 0.7)
cv2.imwrite(dst, out, [cv2.IMWRITE_JPEG_QUALITY, 90])
