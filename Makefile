EXTENSION_WASM ?= target/wasm32-wasip2/release/freest_zed.wasm
PACKAGE_DIR := target/freest

.PHONY: package
package: $(EXTENSION_WASM) $(PACKAGE_DIR)/grammars/freest.wasm
	mkdir -p "$(PACKAGE_DIR)/languages"
	cp extension.toml "$(PACKAGE_DIR)/"
	cp "$(EXTENSION_WASM)" "$(PACKAGE_DIR)/extension.wasm"
	cp -R languages/freest "$(PACKAGE_DIR)/languages/"

target/wasm32-wasip2/release/freest_zed.wasm: Cargo.toml Cargo.lock src/lib.rs
	cargo build --offline --locked --release --target wasm32-wasip2 --target-dir target

target/grammar/parser.c: grammar/grammar.js grammar/tree-sitter.json
	cd grammar && tree-sitter generate --abi 14 --output ../target/grammar

$(PACKAGE_DIR)/grammars/freest.wasm: target/grammar/parser.c
	@test -x "$(WASI_SDK_PATH)/bin/clang" || { echo "Set WASI_SDK_PATH to a local WASI SDK."; exit 1; }
	mkdir -p "$(@D)"
	"$(WASI_SDK_PATH)/bin/clang" -O2 -fPIC -shared -nostdlib -Wl,--no-entry \
		-Wl,--export=tree_sitter_freest -I target/grammar "$<" -o "$@"
