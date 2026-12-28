#!/usr/bin/env python3
"""بيرجّع الصور والفيديوهات الحقيقية مكان المستطيلات البيضاء.

الطريقة: أي عنصر فيه data-ph (صورة) أو data-ph-video (فيديو) بياخد
src/poster الحقيقي بتاعه تاني. لو الملف لسه مش موجود، العنصر بيفضل زي ما هو
وبيتقالك أنه ناقص.
"""
import io, os, re, sys, glob

PH = 'assets/ph/white.svg'
missing = []
done = 0

for f in sorted(glob.glob('*.html')):
    s = io.open(f, encoding='utf-8').read()
    orig = s

    # الصور: <img data-ph="path" ... src="assets/ph/white.svg">
    def img_sub(m):
        global done
        tag = m.group(0)
        ph = re.search(r'data-ph="([^"]+)"', tag)
        if not ph:
            return tag
        path = ph.group(1)
        if not os.path.exists(path):
            missing.append((f, path))
            return tag
        tag = re.sub(r'src="[^"]*"', 'src="%s"' % path, tag, count=1)
        tag = tag.replace(' data-ph="%s"' % path, '')
        done += 1
        return tag

    s = re.sub(r'<img\b[^>]*data-ph="[^"]+"[^>]*>', img_sub, s)

    # الفيديوهات: <video ... data-ph-video="path" poster="assets/ph/white.svg">
    def vid_sub(m):
        global done
        tag = m.group(0)
        ph = re.search(r'data-ph-video="([^"]+)"', tag)
        if not ph:
            return tag
        path = ph.group(1)
        poster = path.rsplit('.', 1)[0] + '-poster.jpg'
        if not os.path.exists(path):
            missing.append((f, path))
            return tag
        tag = tag.replace(' poster="%s"' % PH, ' poster="%s"' % (poster if os.path.exists(poster) else path))
        tag = tag.replace(' data-ph-video="%s"' % path, ' src="%s" controls' % path)
        done += 1
        return tag

    s = re.sub(r'<video\b[^>]*data-ph-video="[^"]+"[^>]*>', vid_sub, s)

    if s != orig:
        io.open(f, 'w', encoding='utf-8').write(s)

print('اتظبط %d مكان.' % done)
if missing:
    print('\nملفات لسه ناقصة (العناصر دي هتفضل بيضاء):')
    for f, path in missing:
        print('  - %s  ->  %s' % (f, path))
