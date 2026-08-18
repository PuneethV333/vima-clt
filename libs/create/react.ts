import { execSync } from 'node:child_process'
import { mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import {consola} from "consola"
import fsSyns from 'fs'

export const createReact = async ({ name, projPath }: CreateReactType): Promise<void> => {
  if (fsSyns.existsSync(projPath)) {
      throw new Error(`Folder "${name}" already exists`);
  }
  const cwd = resolve(projPath)
  consola.info('creating create react app...')
  mkdirSync(cwd, { recursive: true })
  execSync(`npx --yes create-vite@latest "${name}" --template react-ts`, {
    cwd,
    stdio: 'inherit',
  })
  
  consola.info('created..')
}