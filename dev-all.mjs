import { spawn } from 'child_process';

const run = (cmd, args) => {
  const child = spawn(cmd, args, {
    stdio: 'inherit',
    shell: true,
  });
  child.on('exit', (code) => {
    if (code !== 0) {
      console.log(`${cmd} ${args.join(' ')} exited with code ${code}`);
    }
  });
  return child;
};

run('npm', ['run', 'dev']);
run('npm', ['run', 'server']);

