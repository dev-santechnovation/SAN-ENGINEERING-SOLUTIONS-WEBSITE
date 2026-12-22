// PM2 process file. Start with: pm2 start ecosystem.config.cjs
module.exports = {
  apps: [
    {
      name: 'san-api',
      script: 'node_modules/tsx/dist/cli.mjs',
      args: 'server/index.ts',
      cwd: __dirname,
      env: { NODE_ENV: 'production', PORT: 3001 }, // NODE_ENV=production makes Node serve dist/ too
      max_memory_restart: '300M',
    },
  ],
}
