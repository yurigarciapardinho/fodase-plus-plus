const vscode = require('vscode');

/**
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {
    let runDisposable = vscode.commands.registerCommand('fodase.runFile', function () {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            vscode.window.showErrorMessage("Abra um script .fodase primeiro!");
            return;
        }

        const document = editor.document;
        if (document.languageId !== 'fodase' && !document.fileName.endsWith('.fodase')) {
            vscode.window.showErrorMessage("Só rodo Fodase++, meu chapa. Abra o arquivo certo.");
            return;
        }

        let terminal = vscode.window.terminals.find(t => t.name === "Fodase++ Runner");
        if (!terminal) terminal = vscode.window.createTerminal("Fodase++ Runner");

        terminal.show();
        terminal.sendText(`fodase "${document.fileName}"`);
    });

    let debugDisposable = vscode.commands.registerCommand('fodase.debugFile', function () {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            vscode.window.showErrorMessage("Abra um script .fodase primeiro!");
            return;
        }

        const document = editor.document;
        if (document.languageId !== 'fodase' && !document.fileName.endsWith('.fodase')) {
            vscode.window.showErrorMessage("Só debbugo Fodase++, meu chapa. Abra o arquivo certo.");
            return;
        }

        vscode.debug.startDebugging(undefined, {
            type: "pwa-node",
            request: "launch",
            name: "Debug Fodase++",
            runtimeExecutable: "fodase",
            args: [document.fileName, "--debug"],
            sourceMaps: true,
            resolveSourceMapLocations: ["**", "!**/node_modules/**"]
        });
    });

    context.subscriptions.push(runDisposable);
    context.subscriptions.push(debugDisposable);
}

function deactivate() {}

module.exports = { activate, deactivate };
