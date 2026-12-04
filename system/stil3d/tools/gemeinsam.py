"""Gemeinsame Helfer für die STIL-3D-Werkzeuge: Pfade, kleiner Webserver, Chrome-Seite einer Episode."""
import contextlib, functools, http.server, json, os, socketserver, subprocess, sys, threading, time

S3D = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))     # system/stil3d
SYS = os.path.dirname(S3D)                                            # system/  (Wurzel des Webservers)
LIB = os.path.join(SYS, 'lib')
CHROME = os.environ.get('CHROME_BIN', '/usr/bin/google-chrome')
GSAP = None   # die Seite braucht kein GSAP


class _Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


@contextlib.contextmanager
def server():
    handler = functools.partial(_Quiet, directory=SYS)
    socketserver.TCPServer.allow_reuse_address = True
    httpd = socketserver.ThreadingTCPServer(('127.0.0.1', 0), handler)
    th = threading.Thread(target=httpd.serve_forever, daemon=True); th.start()
    try:
        yield httpd.server_address[1]
    finally:
        httpd.shutdown()


def url_of(ep_dir, port, q=''):
    rel = os.path.relpath(os.path.abspath(ep_dir), SYS).replace(os.sep, '/')
    if rel.startswith('..'):
        sys.exit(f'Episode muss unter {SYS} liegen: {ep_dir}')
    return f'http://127.0.0.1:{port}/{rel}/index.html{q}'


READ_PIXEL = '(t) => { window.__ffRenderAt(t); const gl = document.getElementById("gl").getContext("webgl2"); const px = new Uint8Array(4); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); return px[0]; }'


@contextlib.contextmanager
def seite(ep_dir, q=''):
    """Öffnet die Episode in Chrome (Software-WebGL) und wartet, bis sie bereit ist. Liefert die Playwright-Seite."""
    from playwright.sync_api import sync_playwright
    with server() as port, sync_playwright() as p:
        b = p.chromium.launch(executable_path=CHROME, args=['--no-sandbox', '--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist', '--enable-webgl'])
        pg = b.new_page(viewport={'width': 1080, 'height': 1920})
        pg.on('pageerror', lambda e: print('SEITENFEHLER', str(e)[:1500], flush=True))
        pg.on('console', lambda m: m.type == 'error' and print('KONSOLE', m.text[:600], flush=True))
        t0 = time.time()
        pg.goto(url_of(ep_dir, port, q))
        for _ in range(1200):
            st = pg.evaluate('({r: !!window.__ffReady, e: window.__ffError || null})')
            if st['r'] or st['e']:
                break
            time.sleep(0.25)
        if not st['r']:
            b.close(); sys.exit('Episode startet nicht: ' + str(st['e'] or 'Zeitüberschreitung (5 min)'))
        print(f'Seite bereit nach {time.time() - t0:.1f} s', flush=True)
        try:
            yield pg
        finally:
            b.close()


def bild(pg, t, path, quality=95):
    pg.evaluate(READ_PIXEL, t)
    if path.endswith('.png'):
        pg.screenshot(path=path)
    else:
        pg.screenshot(path=path, type='jpeg', quality=quality)


def ffmpeg(*args):
    subprocess.check_call(['ffmpeg', '-v', 'error', '-y', *args])
