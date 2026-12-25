import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext): void {
  let applyingFormat = false;
  const formatCommand = vscode.commands.registerCommand('pastefix.formatSelection', async () => {
    const editor = vscode.window.activeTextEditor;
    if (!editor) return;
    const range = editor.selection.isEmpty
      ? new vscode.Range(editor.document.positionAt(0), editor.document.positionAt(editor.document.getText().length))
      : editor.selection;
    try {
      const edits = await vscode.commands.executeCommand<vscode.TextEdit[]>('vscode.executeFormatRangeProvider', editor.document.uri, range, { tabSize: Number(editor.options.tabSize) || 4, insertSpaces: editor.options.insertSpaces });
      if (edits?.length) {
        applyingFormat = true;
        await editor.edit(builder => edits.forEach(edit => builder.replace(edit.range, edit.newText)));
        applyingFormat = false;
      }
      else vscode.window.showInformationMessage('PasteFix: formatter tidak memberi perubahan. Pastikan formatter untuk bahasa ini sudah terpasang.');
    } catch {
      vscode.window.showWarningMessage(`PasteFix: tidak ada formatter aktif untuk ${editor.document.languageId}.`);
    }
  });

  const pasteListener = vscode.workspace.onDidChangeTextDocument(async event => {
    if (applyingFormat) return;
    const config = vscode.workspace.getConfiguration('pastefix');
    if (!config.get<boolean>('formatOnPaste', true) || event.contentChanges.length !== 1) return;
    const change = event.contentChanges[0];
    const minimum = config.get<number>('minCharacters', 8);
    if (!change.text || change.text.length < minimum || change.text.includes('\n') === false) return;
    const editor = vscode.window.activeTextEditor;
    if (!editor || editor.document.uri.toString() !== event.document.uri.toString()) return;
    const inserted = new vscode.Range(change.range.start, change.range.start.translate(change.text.split('\n').length - 1, change.text.split('\n').at(-1)?.length ?? 0));
    try {
      const edits = await vscode.commands.executeCommand<vscode.TextEdit[]>('vscode.executeFormatRangeProvider', event.document.uri, inserted, { tabSize: Number(editor.options.tabSize) || 4, insertSpaces: editor.options.insertSpaces });
      if (edits?.length) {
        applyingFormat = true;
        await editor.edit(builder => edits.forEach(edit => builder.replace(edit.range, edit.newText)));
        applyingFormat = false;
      }
    } catch { /* No formatter is installed for this language; leave the paste unchanged. */ }
  });
  context.subscriptions.push(formatCommand, pasteListener);
}

export function deactivate(): void {}
