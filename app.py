from flask import Flask, send_from_directory
import os

# Este servidor só entrega os arquivos do site (HTML, CSS, JS e imagens).
# O mesmo conteúdo também pode ser publicado como Render Static Site.
# Nesse caso, o Publish Directory deve ser "." e este arquivo pode ficar no repositório.
app = Flask(__name__)

@app.route('/')
def index():
    return send_from_directory('.', 'index.html')

@app.route('/<path:path>')
def static_files(path):
    return send_from_directory('.', path)

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=int(os.environ.get('PORT', 5000)))
