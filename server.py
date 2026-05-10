import os
import json
import urllib.parse
from http.server import HTTPServer, SimpleHTTPRequestHandler

SCORES_FILE = 'scores.txt'

class QuizHandler(SimpleHTTPRequestHandler):
    def do_POST(self):
        if self.path == '/save_score':
            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length)
            try:
                data = json.loads(post_data.decode('utf-8'))
                name = data.get('name', 'Unknown').replace(',', '') # 콤마 제거
                score = data.get('score', 0)
                
                # 파일에 점수 저장
                with open(SCORES_FILE, 'a', encoding='utf-8') as f:
                    f.write(f"{name},{score}\n")
                
                self.send_response(200)
                self.send_header('Content-type', 'application/json')
                self.end_headers()
                self.wfile.write(json.dumps({'status': 'success'}).encode('utf-8'))
            except Exception as e:
                self.send_error(400, "Bad Request")
        else:
            self.send_error(404)

    def do_GET(self):
        if self.path == '/get_scores':
            scores = []
            if os.path.exists(SCORES_FILE):
                with open(SCORES_FILE, 'r', encoding='utf-8') as f:
                    for line in f:
                        line = line.strip()
                        if ',' in line:
                            parts = line.split(',', 1)
                            if len(parts) == 2:
                                name, score_str = parts
                                try:
                                    scores.append({'name': name, 'score': int(score_str)})
                                except ValueError:
                                    pass
            
            # 높은 점수 순으로 정렬
            scores.sort(key=lambda x: x['score'], reverse=True)
            
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            self.wfile.write(json.dumps(scores).encode('utf-8'))
        else:
            super().do_GET()

if __name__ == '__main__':
    server_address = ('', 8000)
    httpd = HTTPServer(server_address, QuizHandler)
    print("=========================================")
    print("퀴즈 서버가 시작되었습니다!")
    print("브라우저에서 http://localhost:8000 으로 접속하세요.")
    print("=========================================")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n서버를 종료합니다.")
        httpd.server_close()
