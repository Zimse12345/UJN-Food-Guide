#!/usr/bin/env python3
"""本机预览和可选的 DeepSeek 同源转发，不读写个人数据库。"""
import argparse
import http.client
import json
import re
import webbrowser
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parent
PUBLIC_FILES = {
    '/', '/index.html', '/styles.css', '/ui-v1.2.css', '/app.js',
    '/data.js', '/media.js', '/carousel.js', '/favicon.ico',
}


class Handler(SimpleHTTPRequestHandler):
    def public_path(self):
        path = unquote(urlsplit(self.path).path)
        if path in PUBLIC_FILES:
            return True
        parts = path.split('/')
        if not path.startswith('/assets/') or any(not p or p.startswith('.') for p in parts[2:]):
            return False
        resolved = (ROOT / path.lstrip('/')).resolve()
        return (ROOT / 'assets').resolve() in resolved.parents and resolved.is_file()

    def do_POST(self):
        # 只接受本机网页的同源请求，不信任客户端传来的目标地址。
        if self.path != '/api/whale':
            self.send_error(404)
            return
        host = '127.0.0.1:' + str(self.server.server_port)
        if self.headers.get('Host') != host or self.headers.get('Origin') != 'http://' + host:
            self.send_error(403)
            return
        auth = self.headers.get('Authorization', '')
        if not re.fullmatch(r'Bearer sk-[A-Za-z0-9_-]{12,253}', auth):
            self.send_error(401)
            return
        if self.headers.get_content_type() != 'application/json':
            self.send_error(415)
            return
        try:
            size = int(self.headers.get('Content-Length', '0'))
            if self.headers.get('Transfer-Encoding') or not 0 < size <= 2 * 1024 * 1024:
                self.send_error(413)
                return
            data = json.loads(self.rfile.read(size))
            if not isinstance(data, dict) or data.get('model') not in ('deepseek-flash', 'deepseek-v4-pro'):
                raise ValueError
            turns = data.get('messages')
            if not isinstance(turns, list) or not 1 <= len(turns) <= 12 or not all(
                isinstance(m, dict) and m.get('role') in ('system', 'user', 'assistant')
                and isinstance(m.get('content'), str) for m in turns
            ):
                raise ValueError
            body = json.dumps({
                'model': data['model'], 'stream': True, 'response_format': {'type': 'json_object'},
                'max_tokens': 1200, 'thinking': {'type': 'disabled'},
                'messages': [{'role': m['role'], 'content': m['content']} for m in turns]
            }, ensure_ascii=False).encode('utf-8')
        except (ValueError, RecursionError, UnicodeError):
            self.send_error(400)
            return
        api = http.client.HTTPSConnection('api.deepseek.com', timeout=50)
        sent = False
        try:
            api.request('POST', '/chat/completions', body=body, headers={
                'Content-Type': 'application/json', 'Authorization': auth, 'Accept': 'text/event-stream'})
            response = api.getresponse()
            self.send_response(response.status)
            kind = response.getheader('Content-Type', '')
            self.send_header('Content-Type', 'text/event-stream; charset=utf-8' if 'text/event-stream' in kind else 'application/json')
            self.send_header('Cache-Control', 'no-store')
            self.send_header('X-Content-Type-Options', 'nosniff')
            self.send_header('Connection', 'close')
            self.close_connection = True
            sent = True
            self.end_headers()
            while True:
                block = response.read1(8192)
                if not block:
                    break
                self.wfile.write(block)
                self.wfile.flush()
        except (OSError, http.client.HTTPException):
            if not sent:
                self.send_error(502)
        finally:
            api.close()

    def do_GET(self):
        if not self.public_path():
            self.send_error(404)
            return
        super().do_GET()

    def do_HEAD(self):
        if not self.public_path():
            self.send_error(404)
            return
        super().do_HEAD()


if __name__ == '__main__':
    html = (ROOT / 'index.html').read_text(encoding='utf-8')
    version = re.search(r'<html\b[^>]* data-version="([^"]+)"', html).group(1)
    parser = argparse.ArgumentParser(description=f'济大恰饭指南 {version} 本机预览')
    parser.add_argument('--port', type=int, default=5174)
    parser.add_argument('--open', action='store_true', help='自动打开浏览器，启用本机 API 转发')
    args = parser.parse_args()
    try:
        server = ThreadingHTTPServer(('127.0.0.1', args.port), partial(Handler, directory=str(ROOT)))
    except OSError as exc:
        raise SystemExit(f'启动失败：{exc}。请使用 --port 5175 换一个端口。')
    url = f'http://127.0.0.1:{server.server_port}/?local=1'
    print(f'济大恰饭指南 {version}  {url}', flush=True)
    if args.open:
        webbrowser.open(url)
    print('收藏、评价与新增内容保存在当前浏览器，可在页尾导出备份。', flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()
