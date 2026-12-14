import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';

const readline = createInterface({ input: stdin, output: stdout });
const password = await readline.question('Admin password to hash: ');
readline.close();

if (password.length < 12) {
  console.error('Use a password with at least 12 characters.');
  process.exitCode = 1;
} else {
  const hash = await bcrypt.hash(password, 12);
  console.log(`\nADMIN_PASSWORD_HASH=${hash}`);
}
