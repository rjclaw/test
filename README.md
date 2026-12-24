# test

This TypeScript CI sandbox runs a greeting script without installing dependencies
or building the code. With Node.js 24, run the script from the repository root:

```sh
node hello.ts
```

It prints `hello world` followed by a newline. Run the smoke test with:

```sh
node --test
```

GitHub Actions runs the same smoke test on pull requests.
