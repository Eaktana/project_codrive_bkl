import js from '@eslint/js'
import globals from 'globals'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    // 1. เพิ่ม react เข้าไปใน plugins เพื่อให้ ESLint รู้จักกฎของ React
    plugins: {
      react,
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
    rules: {
      // 2. ใช้กฎมาตรฐานที่แนะนำ
      ...js.configs.recommended.rules,
      ...reactHooks.configs.flat.recommended.rules,
      
      // 3. กฎสำคัญ: บอก ESLint ว่าถ้าตัวแปรถูกใช้เป็น Tag <motion.div> ให้ถือว่าถูกใช้งานแล้ว
      'react/jsx-uses-vars': 'error', 

      // 4. ปรับ Pattern ของ no-unused-vars ให้ยอมรับชื่อ 'motion' หรือตัวแปรที่ขึ้นต้นด้วยตัวใหญ่
      'no-unused-vars': [
        'error', 
        { 
          varsIgnorePattern: '^[A-Z_]|motion',
          argsIgnorePattern: '^_' 
        }
      ],

      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],
    },
  },
])