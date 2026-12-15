@echo off
rem Arranca Al Grano (StockVoz) en este computador y la abre en el navegador: Docker, n8n y el servidor.
rem Es el plan B de la sustentacion si no hay internet o la version publicada no responde.
rem Doble clic, o el acceso directo del escritorio. Para apagar: cerrar la ventana "StockVoz servidor".
cd /d "%~dp0"
title Al Grano

docker info >nul 2>&1
if errorlevel 1 (
  echo Encendiendo Docker Desktop...
  if exist "%LOCALAPPDATA%\Programs\DockerDesktop\Docker Desktop.exe" start "" "%LOCALAPPDATA%\Programs\DockerDesktop\Docker Desktop.exe"
  if exist "%ProgramFiles%\Docker\Docker\Docker Desktop.exe" start "" "%ProgramFiles%\Docker\Docker\Docker Desktop.exe"
  for /l %%i in (1,1,40) do (
    docker info >nul 2>&1 && goto docker_listo
    timeout /t 3 /nobreak >nul
  )
  echo Docker no arranco: Al Grano va a interpretar con las reglas, sin IA por n8n.
)
:docker_listo
docker compose up -d >nul 2>&1

curl -s -o nul http://localhost:3000/api/salud && goto abrir
echo Arrancando el servidor...
start "StockVoz servidor" /min node servidor.js
for /l %%i in (1,1,20) do (
  curl -s -o nul http://localhost:3000/api/salud && goto abrir
  timeout /t 1 /nobreak >nul
)
echo El servidor no respondio. Revisa la ventana "StockVoz servidor".
pause
exit /b 1

:abrir
start "" http://localhost:3000
