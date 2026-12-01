"""Aplica o inventário auditado usando a credencial Git local, sem salvar tokens."""
import json
import pathlib
import subprocess
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parents[1]
PATH = ROOT / 'docs/auditoria-projetos.json'

def main():
    credential = subprocess.run(['git', 'credential', 'fill'], input='protocol=https\nhost=github.com\n\n', text=True, capture_output=True, check=True)
    values = dict(line.split('=', 1) for line in credential.stdout.splitlines() if '=' in line)
    token = values.get('password')
    if not token:
        raise SystemExit('Nenhuma credencial Git disponível. Autentique o Git para github.com.')

    def api(path, data=None):
        request = urllib.request.Request('https://api.github.com/' + path, data=json.dumps(data).encode() if data is not None else None, method='PUT' if data is not None else 'GET', headers={'Authorization': 'Bearer ' + token, 'Accept': 'application/vnd.github+json', 'User-Agent': 'portfolio-topics-audit', 'Content-Type': 'application/json'})
        with urllib.request.urlopen(request, timeout=30) as response:
            return json.load(response)

    if api('user')['login'].lower() != 'sergiocalazans':
        raise SystemExit('A credencial não pertence ao proprietário esperado.')
    audit = json.loads(PATH.read_text(encoding='utf-8'))
    for item in audit:
        if set(item['anteriores']) == set(item['topics']):
            continue
        repo = item['repositorio']
        if not repo.startswith('sergiocalazans/'):
            raise ValueError('Repositório de terceiros não autorizado.')
        topics = item['topics']
        if len(topics) > 20:
            raise ValueError('Mais de 20 Topics: ' + repo)
        try:
            endpoint = f'repos/{repo}/topics'
            current = api(endpoint)['names']
            if set(current) == set(topics):
                item['statusRemoto'] = 'verificado'
            elif set(current) not in (set(item['anteriores']), set(item.get('topicsVerificados', []))):
                item['statusRemoto'] = 'pendente: Topics mudaram desde a auditoria; revisar antes de substituir'
            else:
                api(endpoint, {'names': topics})
                verified = api(endpoint)['names']
                if set(verified) != set(topics):
                    raise ValueError('Verificação remota divergente')
                item['statusRemoto'] = 'atualizado e verificado'
            if item['statusRemoto'] in ('verificado', 'atualizado e verificado'):
                item['topicsVerificados'] = topics
            print(repo + ': ' + item['statusRemoto'], flush=True)
        except Exception as error:
            item['statusRemoto'] = 'pendente: ' + str(error)
            print(repo + ': ' + item['statusRemoto'], flush=True)
        PATH.write_text(json.dumps(audit, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')

if __name__ == '__main__':
    main()
