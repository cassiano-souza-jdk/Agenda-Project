$ErrorActionPreference = "Stop"
$BaseDir = "C:\Users\Windows\Downloads\Aula 02"
$PostgresDir = "$BaseDir\postgres"
$ZipPath = "$PostgresDir\postgres.zip"
$PgsqlDir = "$PostgresDir\pgsql"

if (-not (Test-Path $PostgresDir)) {
    New-Item -ItemType Directory -Path $PostgresDir | Out-Null
}

if (-not (Test-Path $PgsqlDir)) {
    Write-Host "Baixando PostgreSQL 16.3..."
    Invoke-WebRequest -Uri "https://get.enterprisedb.com/postgresql/postgresql-16.3-1-windows-x64-binaries.zip" -OutFile $ZipPath
    Write-Host "Extraindo PostgreSQL..."
    Expand-Archive -Path $ZipPath -DestinationPath $PostgresDir -Force
    Remove-Item $ZipPath
}

$DataDir = "$PgsqlDir\data"

if (-not (Test-Path $DataDir)) {
    Write-Host "Inicializando banco de dados..."
    & "$PgsqlDir\bin\initdb.exe" -D "$DataDir" -U postgres -A trust
    Write-Host "Banco de dados inicializado com sucesso!"
}

Write-Host "Configuracao do PostgreSQL concluida."
