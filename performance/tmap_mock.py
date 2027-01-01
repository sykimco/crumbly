"""Small local TMAP substitute with request count and controlled delay."""
import json
import os
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from threading import Lock

count = 0
lock = Lock()
delay = int(os.environ.get("TMAP_MOCK_DELAY_MS", "80")) / 1000


class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        with lock:
            calls = count
        self.send_json({"calls": calls} if self.path == "/metrics" else {"error": "not found"}, 200 if self.path == "/metrics" else 404)

    def do_POST(self):
        global count
        if not self.path.startswith("/tmap/routes"):
            self.send_json({"error": "not found"}, 404)
            return
        body = json.loads(self.rfile.read(int(self.headers.get("Content-Length", "0"))))
        with lock:
            count += 1
        time.sleep(delay)
        start = [float(body["startX"]), float(body["startY"])]
        end = [float(body["endX"]), float(body["endY"])]
        self.send_json({"type": "FeatureCollection", "features": [{"geometry": {"type": "LineString", "coordinates": [start, end]}}]})

    def send_json(self, value, status=200):
        encoded = json.dumps(value).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(encoded)))
        self.end_headers()
        self.wfile.write(encoded)

    def log_message(self, *_args):
        pass


ThreadingHTTPServer(("0.0.0.0", 8081), Handler).serve_forever()
