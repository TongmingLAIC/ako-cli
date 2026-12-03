# ako-cli

Terminal companion for the [AKO4ALL](https://github.com/TongmingLAIC/AKO4ALL) kernel optimization skill.

Scaffold a run, drive the benchmark loop, and inspect iterations without leaving the shell.

## Install

```bash
npm install github:TongmingLAIC/ako-cli
# or clone and link:
git clone https://github.com/TongmingLAIC/ako-cli && cd ako-cli && npm install
```

## Usage

```bash
ako init          # scaffold a run in the current directory
ako bench         # print the bench loop command for the current iteration
ako inspect       # summary of the current run's trajectory
```

Requires a GPU host with PyTorch. See AKO4ALL's SKILL.md for the full optimization protocol.

## License

MIT
