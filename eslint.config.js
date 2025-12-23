import js from '@eslint/js';
import pluginVue from 'eslint-plugin-vue';
import tseslint from 'typescript-eslint';
import prettierConfig from 'eslint-config-prettier';
import prettierPlugin from 'eslint-plugin-prettier';

export default [
  // 基础推荐配置
  js.configs.recommended,

  // TypeScript 推荐配置
  ...tseslint.configs.recommended,

  // Vue 3 推荐配置
  ...pluginVue.configs['flat/recommended'],

  // 配置 TypeScript 解析器选项
  {
    files: ['**/*.vue', '**/*.ts', '**/*.tsx'],
    languageOptions: {
      parserOptions: {
        parser: tseslint.parser,
        ecmaVersion: 'latest',
        sourceType: 'module'
      }
    }
  },

  // 自定义规则
  {
    plugins: {
      prettier: prettierPlugin
    },
    rules: {
      // Prettier 规则（格式错误显示为 ESLint 错误）
      'prettier/prettier': 'error',

      // TypeScript 规则
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_' }
      ],
      '@typescript-eslint/no-explicit-any': 'off',

      // Vue 规则
      'vue/multi-word-component-names': 'off', // 允许单词组件名
      'vue/no-unused-vars': 'off',

      // 通用规则
      // 生产环境禁止 console 和 debugger，开发环境允许
      'no-console': process.env.NODE_ENV === 'production' ? 'error' : 'off',
      'no-debugger': process.env.NODE_ENV === 'production' ? 'error' : 'off'
    }
  },

  // Prettier 配置（必须放最后，关闭冲突规则）
  prettierConfig,

  // 忽略文件
  {
    ignores: ['dist/', 'node_modules/', '*.config.js', '*.config.ts']
  }
];
