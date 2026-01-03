import * as vscode from 'vscode';
import { builtin_functions, graph_events } from './builtin.js';

const keywords = ["int", "float", "bool", "string", "entity", "vec", "faction", "guid", "prefab", "cfg", "list", "map",
    "if", "else", "for", "while", "switch", "case", "default", "return", "break", "signal", "struct",
    "var", "void", "global", "event", "as",
    "null", "true", "false", "this"];

export class GICompletionProvider implements vscode.CompletionItemProvider {
    provideCompletionItems(document: vscode.TextDocument, position: vscode.Position, token: vscode.CancellationToken, context: vscode.CompletionContext): vscode.ProviderResult<vscode.CompletionItem[] | vscode.CompletionList<vscode.CompletionItem>> {
        const completions: vscode.CompletionItem[] = [];
        const linePrefix = document.lineAt(position).text.substr(0, position.character).trim();
        if (linePrefix.endsWith("event")) {
            graph_events.forEach(ev => {
                const item = new vscode.CompletionItem(
                    ev,
                    vscode.CompletionItemKind.Event
                );
                item.detail = `Event`;
                item.documentation = `${ev} missing documentation`;
                completions.push(item);
            });
            return completions;
        }
        keywords.forEach(keyword => {
            const item = new vscode.CompletionItem(
                keyword,
                vscode.CompletionItemKind.Keyword
            );
            item.detail = `${keyword} keyword`;
            item.documentation = `Inserts the ${keyword} keyword`;
            completions.push(item);
        });
        builtin_functions.forEach(func => {
            const item = new vscode.CompletionItem(
                func,
                vscode.CompletionItemKind.Function
            );
            item.detail = `Built-in function`;
            item.documentation = `${func} missing documentation`;
            completions.push(item);
        });
        return completions;
    }

    resolveCompletionItem?(item: vscode.CompletionItem, token: vscode.CancellationToken): vscode.ProviderResult<vscode.CompletionItem> {
        throw new Error('Method not implemented.');
    }
}