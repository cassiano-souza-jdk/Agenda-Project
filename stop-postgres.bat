@echo off
echo Parando o servidor PostgreSQL...
"C:\Users\Windows\Downloads\Agenda Project\postgres\pgsql\bin\pg_ctl.exe" -D "C:\Users\Windows\Downloads\Agenda Project\postgres\pgsql\data" stop
echo O PostgreSQL foi parado!
pause
