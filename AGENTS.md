# Contexto del repositorio

- Raíz git: `C:\Users\Alberto` (el home completo), rama `master` sin commits y sin `HEAD`. Todo está sin rastrear; no es un proyecto único sino el perfil de Windows con proyectos personales dentro.
- Workspace activo de OpenCode: `Desktop\mi-primer-agente` (taller para definir agentes; actualmente vacío, sin código, build ni tests).
- No ejecutes `git add .` ni `git status` sin acotar: desde el home lista miles de archivos personales y avisa de junctions de Windows (`Configuración local/`, `Cookies/`, etc.; los `Permission denied` son inofensivos). Acota por ruta: `git status --short -- Desktop/mi-primer-agente`.
- Sin commits, `git diff`, `git log` y `git show` no muestran nada útil: para revisar trabajo actual lee directamente los archivos no rastreados (o usa `git diff --no-index`).
- No escanees `C:\Users\Alberto` de forma recursiva (AppData, OneDrive y junctions del sistema); trabaja dentro de la carpeta del proyecto.

# Agentes OpenCode (`Desktop\mi-primer-agente`)

- Las definiciones van en `.opencode/agents/<nombre>.md`; el ID del agente es la ruta/nombre del archivo y el cuerpo es el system prompt.
- Usa frontmatter V2: `description`, `mode` (`primary` | `subagent` | `all`), `model`, `permissions`. Evita campos V1 (`permission`, `tools`, `prompt`, `maxSteps`, `temperature`, `disable`).
- Modelo usado en este entorno: `opencode/deepseek-v4.1-flash-free` (`provider/model`). Si se omite `model`, el subagente hereda el del padre.
- Para un agente de solo lectura, deniega `edit` y `shell` con reglas `{ action, resource: "*", effect: deny }`; opcionalmente deniega también `subagent`.
- No existe `opencode.json(c)` en el proyecto; la configuración global está en `~/.config/opencode` y no define modelo.


# Flujo de trabajo con subagentes

- Al terminar de implementar o modificar código con `build`, llama al subagente `tester` para verificar que todo funciona.
- Si `tester` reporta un error, corrígelo y vuelve a pasar `tester`.
- Cuando las pruebas pasen, llama al subagente `reviewer` para revisar la calidad y seguridad de los cambios antes de dar la tarea por finalizada.