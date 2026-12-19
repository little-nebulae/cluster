import { spawn } from "node:child_process";

import { NODE_CHILD_PROCESS_DEFAULT_CHARACTER_ENCODING } from "@/constants";

export interface SpawnChildProcessOptions {
  command: string;
  args: string[];
  cwd?: string;
  env?: NodeJS.ProcessEnv;
}

export interface ChildProcessOutput {
  /** `null` when the process was terminated by a signal. */
  exitCode: number | null;
  /** The signal that terminated the process, if any. */
  signal: NodeJS.Signals | null;
  stdout: string;
  stderr: string;
}

export async function nodeSpawnChildProcess({
  command,
  args,
  cwd,
  env,
}: SpawnChildProcessOptions) {
  return new Promise(
    (
      resolve: ({
        exitCode,
        signal,
        stdout,
        stderr,
      }: ChildProcessOutput) => void,
      reject,
    ) => {
      const childProcess = spawn(command, args, {
        cwd,
        env,
        stdio: ["ignore", "pipe", "pipe"],
      });

      childProcess.stdout.setEncoding(
        NODE_CHILD_PROCESS_DEFAULT_CHARACTER_ENCODING,
      );
      childProcess.stderr.setEncoding(
        NODE_CHILD_PROCESS_DEFAULT_CHARACTER_ENCODING,
      );

      let stdout = "";
      let stderr = "";
      childProcess.stdout.on("data", (chunk: string) => {
        stdout += chunk;
      });
      childProcess.stderr.on("data", (chunk: string) => {
        stderr += chunk;
      });

      childProcess.once("error", reject);

      // "close" (not "exit") fires after stdio streams are fully flushed.
      childProcess.once("close", (exitCode, signal) => {
        resolve({ exitCode, signal, stdout, stderr });
      });
    },
  );
}
