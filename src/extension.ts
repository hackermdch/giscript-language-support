import * as vscode from 'vscode';
import { GIScriptFormatter } from './formatter.js';
import { GISemanticTokensProvider, legend } from './semantic.js';
import { GICompletionProvider } from './completion.js';

export function activate(context: vscode.ExtensionContext) {
	context.subscriptions.push(vscode.languages.registerDocumentFormattingEditProvider('giscript', new GIScriptFormatter));
	context.subscriptions.push(vscode.languages.registerDocumentSemanticTokensProvider('giscript', new GISemanticTokensProvider, legend));
	context.subscriptions.push(vscode.languages.registerCompletionItemProvider('giscript', new GICompletionProvider, " ", ".", "{", "}", "(", ")", "\n"));
}

export function deactivate() { }