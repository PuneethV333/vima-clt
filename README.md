# vima-clt

**VIMA CLI** — a command-line project scaffolding tool for quickly bootstrapping projects from the terminal.

Currently supports scaffolding a new React + TypeScript project powered by [Vite](https://vite.dev/).

## Installation

### Global install (recommended)

```bash
npm install -g vima-clt
```

This makes the `vima` command available anywhere.

### Run without installing

```bash
npx vima-clt <command> [options]
```

## Usage

```bash
vima <command> [options]
```

### Commands

| Command | Description |
| --- | --- |
| `create-react <name>` | Scaffold a new React + TypeScript project using `create-vite` |

### `create-react`

Creates a new Vite project with the `react-ts` template.

```bash
vima create-react my-app
```

#### Arguments

| Argument | Description |
| --- | --- |
| `<name>` | Name of the new project (used as the generated project folder name) |

#### Options

| Option | Default | Description |
| --- | --- | --- |
| `-p, --path <path>` | `process.cwd()` | Directory in which the project will be created |

#### Example

```bash
# Create the project in the current directory
vima create-react my-app

# Create the project inside a specific directory
vima create-react my-app --path ./projects
```

The generated project is created as `<path>/<name>` and includes a React + TypeScript setup via Vite. After scaffolding, install dependencies and start the dev server:

```bash
cd my-app
npm install
npm run dev
```

### Help & Version

```bash
vima --help
vima --version
```

## Requirements

- Node.js 18+ (Node.js 22 recommended)
- npm / npx

## Development

### Clone and install

```bash
git clone https://github.com/PuneethV333/vima-clt.git
cd vima-clt
npm install
```

### Build

Compiles TypeScript into `dist/`:

```bash
npm run build
```

The CLI entry point is `dist/main.js` (exposed as the `vima` binary).

### Project structure

```
.
├── main.ts              # CLI entry point (commander setup)
├── libs/
│   └── create/
│       └── react.ts     # React project scaffolding logic
├── .d.ts                # Shared TypeScript declarations
├── tsconfig.json
└── package.json
```

### Tech stack

- [TypeScript](https://www.typescriptlang.org/)
- [Commander.js](https://commanderjs.org/) — CLI argument parsing
- [Consola](https://github.com/unjs/consola) — logging
- [Vite](https://vite.dev/) via `create-vite` — project scaffolding

## Contributing

Issues and pull requests are welcome at
[github.com/PuneethV333/vima-clt](https://github.com/PuneethV333/vima-clt).

## License

ISC © [Puneeth V](https://github.com/PuneethV333)
