// pm2 process config for X-MEGATRON.
// Run with: pm2 start ecosystem.config.js
//
// Why this exists: index.js calls process.exit(1) on purpose in two places
// (RAM > 400MB, and after a reconnect loop) expecting a process manager to
// bring it back up. Running `pm2 start index.js` directly works but has no
// tuned restart/backoff behavior, so pm2 could hammer restarts. This file
// gives it sane defaults for a local/VPS run.
module.exports = {
  apps: [
    {
      name: 'X-MEGATRON',
      script: 'index.js',
      cwd: __dirname,
      interpreter: 'node',

      // Restart behavior
      autorestart: true,
      watch: false,
      max_restarts: 50,
      min_uptime: '10s',          // must stay up 10s to count as a "successful" start
      restart_delay: 3000,        // wait 3s before restarting
      exp_backoff_restart_delay: 200, // back off further on rapid crash loops

      // Safety net alongside index.js's own RAM watchdog
      max_memory_restart: '450M',

      // Logs
      out_file: './logs/pm2-out.log',
      error_file: './logs/pm2-error.log',
      merge_logs: true,
      time: true,

      env: {
        NODE_ENV: 'production'
      }
    }
  ]
};
