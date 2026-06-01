import { spawn } from 'node:child_process';

// Windows：--no-interactive 跳过交互；--overwrite 目录已存在时仍可重建
const command =
  'pnpm create vite react-todo-app --template react-ts --no-interactive --overwrite';
const cwd = process.cwd();

const child = spawn(command, {
  cwd,
  stdio: 'inherit',
  shell: true,
});

let errorMsg = '';

child.on('error', (error) => {
  errorMsg = error.message;
});

child.on('close', (code) => {
  if (code === 0) {
    process.exit(0);
  } else {
    if (errorMsg) {
      console.error(`错误: ${errorMsg}`);
    }
    process.exit(code || 1);
  }
});
