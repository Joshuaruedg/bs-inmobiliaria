# =====================================================================
#  BS Inmobiliaria v3 - Actualización de Angular 18 a Angular 22
#  Ejecutar en la terminal de VS Code, dentro de la carpeta del proyecto:
#      powershell -ExecutionPolicy Bypass -File .\actualizar-angular-22.ps1
#  Angular solo permite subir una versión mayor a la vez (18 > 19 > 20 > 21 > 22).
# =====================================================================

$ErrorActionPreference = "Stop"

function Paso($texto) {
  Write-Host ""
  Write-Host "=== $texto ===" -ForegroundColor Cyan
}

function Ejecutar($comando) {
  Write-Host "> $comando" -ForegroundColor DarkGray
  Invoke-Expression $comando
  if ($LASTEXITCODE -ne 0) {
    Write-Host ""
    Write-Host "Se detuvo en: $comando" -ForegroundColor Red
    Write-Host "Copia el error de arriba y mándaselo a Claude." -ForegroundColor Red
    exit 1
  }
}

# --- 1. Revisar Node.js ------------------------------------------------
Paso "1/7 Revisando Node.js"
$nodeVersion = (node -v).TrimStart("v")
$partes = $nodeVersion.Split(".")
$mayor = [int]$partes[0]
$menor = [int]$partes[1]
Write-Host "Node.js instalado: v$nodeVersion"

$nodeOk = ($mayor -eq 22 -and $menor -ge 22) -or ($mayor -eq 24 -and $menor -ge 15) -or ($mayor -ge 26)
if (-not $nodeOk) {
  Write-Host ""
  Write-Host "Angular 22 necesita Node.js 22.22 o superior, o Node.js 24.15 o superior." -ForegroundColor Yellow
  Write-Host "Descarga la versión LTS en https://nodejs.org, instálala, cierra y vuelve a abrir VS Code," -ForegroundColor Yellow
  Write-Host "y ejecuta este script otra vez." -ForegroundColor Yellow
  exit 1
}

# --- 2. Instalar dependencias actuales ---------------------------------
Paso "2/7 Instalando dependencias actuales (Angular 18)"
Ejecutar "npm install"

# --- 3 a 6. Subir versión por versión ----------------------------------
$versiones = 19, 20, 21, 22
$n = 3
foreach ($v in $versiones) {
  Paso "$n/7 Actualizando a Angular $v"
  Ejecutar "npx ng update @angular/core@$v @angular/cli@$v --allow-dirty --force"
  $n++
}

# --- 7. Pasar *ngIf / *ngFor a la sintaxis nueva y compilar ------------
Paso "7/7 Migrando plantillas y compilando"
Ejecutar "npx ng generate @angular/core:control-flow --path src"
Ejecutar "npx ng build"

Write-Host ""
Write-Host "Listo: el proyecto ya está en Angular 22 y compiló sin errores." -ForegroundColor Green
Write-Host "Pruébalo con: npm start" -ForegroundColor Green
