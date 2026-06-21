# salvar.ps1
# Script de commit + push automatico do projeto Gestao Financeira
# Uso manual:   .\salvar.ps1
# Uso agendado: configurado no Agendador de Tarefas do Windows (ver README-GIT.md)

# Vai para a pasta onde o script esta (a raiz do projeto)
Set-Location -Path $PSScriptRoot

# Verifica se ha mudancas para commitar
$status = git status --porcelain

if ([string]::IsNullOrWhiteSpace($status)) {
    Write-Host "Nada para commitar. Tudo ja esta sincronizado." -ForegroundColor Yellow
    exit 0
}

# Gera a mensagem de commit com data e hora
$dataHora = Get-Date -Format "dd/MM/yyyy HH:mm"
$mensagem = "Atualizacao automatica - $dataHora"

Write-Host "Adicionando arquivos..." -ForegroundColor Cyan
git add .

Write-Host "Commitando: $mensagem" -ForegroundColor Cyan
git commit -m "$mensagem"

Write-Host "Enviando para o GitHub..." -ForegroundColor Cyan
git push origin main

Write-Host "Pronto! Push realizado com sucesso." -ForegroundColor Green
