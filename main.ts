#!/usr/bin/env node

import { Command } from 'commander'
import { createReact } from './libs/create/react.js'

const program = new Command()

program
  .name('vima')
  .description('VIMA CLI - project scaffolding tool')
  .version('1.0.5')

program
  .command('create-react')
  .description('Scaffold a new React project')
  .argument('<name>', 'name of the new project')
  .option('-p, --path <path>', 'directory where the project will be created', process.cwd())
  .action((name: string, options: { path: string }) => {
    createReact({ name, projPath: options.path })
  })

program.parse()

