# Flujo de trabajo de El Templo

## Sincronización automática con GitHub y Vercel
- Siempre que finalices un cambio en el proyecto aprobado por el usuario, actualiza también GitHub y Vercel antes de cerrar la tarea:
  1. Revisa `git status --short` para confirmar que solo se incluyan archivos del proyecto (nunca `.env.local`, `.vercel/` ni `tsconfig.tsbuildinfo`).
  2. Si `npm run dev` está activo en segundo plano, valida los tipos con `npx tsc --noEmit` en lugar de correr `npm run build` (para no sobrescribir `.next`), y borra `tsconfig.tsbuildinfo` si se genera.
  3. Haz `git add`, `git commit` con un mensaje descriptivo y `git push origin main`.
  4. Verifica el despliegue automático en Vercel con `npx --yes vercel ls` y `npx --yes vercel inspect <deployment-url> --wait --timeout 120s` hasta confirmar estado `Ready`, además de validar `HTTP 200` en `https://el-templo-beta.vercel.app`.

## Entorno Windows PowerShell
- En comandos de terminal PowerShell 5.1, no uses `&&`; encadena pasos dependientes con `; if ($LASTEXITCODE -eq 0) { ... }`.
