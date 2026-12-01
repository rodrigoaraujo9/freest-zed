# FreeST for Zed

Zed highlights `.fst` and `.freest` files with a Tree-sitter grammar based on
the FreeST lexer. It starts `freest --lsp` for live compiler diagnostics.

## Run locally

The offline build uses Rust with the `wasm32-wasip2` target, the Cargo crates
in `Cargo.lock` already cached, Tree-sitter CLI, Node.js, and a local WASI SDK.
Run this from the project root if you need to rebuild the package.

```sh
make WASI_SDK_PATH=/absolute/path/to/wasi-sdk
```

On macOS, if Zed already has a WASI SDK, it is typically at
`~/Library/Application Support/Zed/extensions/build/wasi-sdk`.

To try the package in an isolated Zed profile, run this from the project root.

```sh
profile="$(mktemp -d)"
mkdir -p "$profile/extensions/installed"
cp -R target/freest "$profile/extensions/installed/"
zed --user-data-dir "$profile" /absolute/path/to/example.fst
```

Zed uses the first `freest` on its shell PATH by default. If that executable
lacks `--lsp`, open the Zed profile's user settings and point it at a recent
FreeST build. Supply `arguments` along with the binary path when overriding it.

```json
{
    "lsp": {
        "freest": {
            "binary": {
                "path": "/absolute/path/to/freest",
                "arguments": ["--lsp"]
            }
        }
    }
}
```
