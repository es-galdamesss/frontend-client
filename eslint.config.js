import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: {
      // El contexto y su Provider se mantienen juntos en SismosContext.jsx,
      // como indica la estructura del taller. allowExportNames permite ese
      // export sin desactivar la regla para el resto del archivo.
      'react-refresh/only-export-components': [
        'error',
        {
          allowConstantExport: true,
          allowCompoundComponents: true,
          allowExportNames: ['SismosContext'],
        },
      ],
      // El proyecto no usa React Compiler: la carga inicial con useEffect
      // sigue el patrón trabajado en clases y es la forma pedida para
      // consultar el BFF al montar el Provider.
      'react-hooks/set-state-in-effect': 'off',
    },
  },
])
