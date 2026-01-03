import { CharStream, CommonTokenStream, ErrorNode, ParserRuleContext, Token } from 'antlr4ng';
import { GIScriptLexer } from './antlr/GIScriptLexer.js';
import { GIScriptParser } from './antlr/GIScriptParser.js';
import { GIScriptVisitor } from './antlr/GIScriptVisitor.js';
import * as vscode from 'vscode';
import * as Parser from './antlr/GIScriptParser.js';
import { builtin_functions } from './builtin.js';

const tokenTypes = ['function', 'variable', 'parameter', 'event', 'property'];
const tokenModifiers = ['declaration', 'documentation'];
export const legend = new vscode.SemanticTokensLegend(tokenTypes, tokenModifiers);

function range(token: Token) {
    return new vscode.Range(token.line - 1, token.column, token.line - 1, token.column + token.stop - token.start + 1);
}

export class GISemanticTokensProvider extends GIScriptVisitor<void> implements vscode.DocumentSemanticTokensProvider {
    private builder!: vscode.SemanticTokensBuilder;
    private functions: string[] = [];
    private parameters: string[] = [];

    provideDocumentSemanticTokens(document: vscode.TextDocument, token: vscode.CancellationToken): vscode.ProviderResult<vscode.SemanticTokens> {
        this.builder = new vscode.SemanticTokensBuilder(legend);
        this.functions = [];
        const chars = CharStream.fromString(document.getText());
        const lexer = new GIScriptLexer(chars);
        const tokens = new CommonTokenStream(lexer);
        const parser = new GIScriptParser(tokens);
        this.visit(parser.program());
        return this.builder.build();
    }

    visitFunctionSign = (ctx: Parser.FunctionSignContext) => {
        this.parameters = [];
        this.functions.push(ctx.ID().getText());
        this.builder.push(range(ctx.ID().symbol), "function", ["declaration"]);
        if (ctx.parameterList()) {
            for (const p of ctx.parameterList()!.parameter()) {
                this.builder.push(range(p.ID().symbol), "parameter", ["declaration"]);
                this.parameters.push(p.ID().getText());
            }
        }
    };

    visitEvent = (ctx: Parser.EventContext) => {
        this.parameters = [];
        this.builder.push(range(ctx.ID().symbol), "event", ["documentation"]);
        if (ctx.parameterList()) {
            for (const p of ctx.parameterList()!.parameter()) {
                this.builder.push(range(p.ID().symbol), "parameter", ["declaration"]);
                this.parameters.push(p.ID().getText());
            }
        }
        this.visitChildren(ctx.block());
    };

    visitVarInit = (ctx: Parser.VarInitContext) => {
        this.builder.push(range(ctx.ID().symbol), "variable", ["declaration"]);
        if (ctx.initializer()) this.visit(ctx.initializer()!);
    };

    visitMemberAccess = (ctx: Parser.MemberAccessContext) => {
        if (ctx.ID()) this.builder.push(range(ctx.ID()!.symbol), "property", ["documentation"]);
    };

    visitIdentifierLiteral = (ctx: Parser.IdentifierLiteralContext) => {
        let text = ctx.ID().getText();
        if (this.functions.includes(text) || builtin_functions.includes(text))
            this.builder.push(range(ctx.ID().symbol), "function", ["documentation"]);
        else if (this.parameters.includes(text))
            this.builder.push(range(ctx.ID().symbol), "parameter", ["documentation"]);
        else
            this.builder.push(range(ctx.ID().symbol), "variable", ["documentation"]);
    };
}