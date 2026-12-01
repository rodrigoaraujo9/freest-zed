use zed_extension_api::{
    Command, Extension, LanguageServerId, Result, Worktree, register_extension,
};

struct FreeStExtension;

impl Extension for FreeStExtension {
    fn new() -> Self {
        Self
    }

    fn language_server_command(
        &mut self,
        _id: &LanguageServerId,
        worktree: &Worktree,
    ) -> Result<Command> {
        let command = worktree
            .which("freest")
            .ok_or("Set lsp.freest.binary.path to a FreeST executable with --lsp support.")?;

        Ok(Command {
            command,
            args: vec!["--lsp".into()],
            env: worktree.shell_env(),
        })
    }
}

register_extension!(FreeStExtension);
