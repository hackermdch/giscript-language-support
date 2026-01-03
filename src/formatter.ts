import { CharStream, CommonTokenStream, ErrorNode, ParserRuleContext, Token } from 'antlr4ng';
import { GIScriptLexer } from './antlr/GIScriptLexer.js';
import { GIScriptParser } from './antlr/GIScriptParser.js';
import { GIScriptVisitor } from './antlr/GIScriptVisitor.js';
import * as vscode from 'vscode';
import * as Parser from './antlr/GIScriptParser.js';

export class GIScriptFormatter extends GIScriptVisitor<string> implements vscode.DocumentFormattingEditProvider {
    private tokens!: CommonTokenStream;
    private indent = 0;

    provideDocumentFormattingEdits(document: vscode.TextDocument, options: vscode.FormattingOptions, token: vscode.CancellationToken): vscode.ProviderResult<vscode.TextEdit[]> {
        const text = document.getText();
        const chars = CharStream.fromString(text);
        const lexer = new GIScriptLexer(chars);
        const tokens = new CommonTokenStream(lexer);
        const parser = new GIScriptParser(tokens);
        this.tokens = tokens;
        const tree = parser.program?.();
        const formattedText = tree ? this.visitProgram(tree) : text;
        if (tokens.LT(1)?.type !== Token.EOF) return null;
        const fullRange = new vscode.Range(
            document.positionAt(0),
            document.positionAt(text.length)
        );
        return [vscode.TextEdit.replace(fullRange, formattedText)];
    }

    private defaultProcess(ctx: ParserRuleContext) {
        let text: string[] = [];
        for (const c of ctx.children) {
            text.push(this.visit(c) ?? c.getText());
            if (c !== ctx.children.at(-1)) text.push(" ");
        }
        return text.join("");
    }

    private directLink(ctx: ParserRuleContext) {
        let text: string[] = [];
        for (const c of ctx.children) text.push(this.visit(c) ?? c.getText());
        return text.join("");
    }

    visitProgram = (ctx: Parser.ProgramContext) => {
        let text: string[] = [];
        for (const c of ctx.children) {
            text.push(this.visit(c) ?? c.getText());
            if (c !== ctx.children.at(-1)) text.push("\n\n");
        }
        return text.join("");
    };

    visitEvent = (ctx: Parser.EventContext) => {
        let text: string[] = [];
        for (let i = 0; i < ctx.children.length; i++) {
            const c = ctx.children[i];
            text.push(this.visit(c) ?? c.getText());
            if (c.getText() === ")") {
                text.push("\n");
                continue;
            }
            let cond = i < ctx.children.length - 1;
            cond &&= c !== ctx.parameterList();
            cond &&= ctx.children[i + 1] !== ctx.parameterList();
            cond &&= ctx.children[i + 1].getText() !== "(";
            if (cond) text.push(" ");
        }
        return text.join("");
    };

    visitFunction = (ctx: Parser.FunctionContext) => {
        let text: string[] = [];
        for (const c of ctx.children) {
            text.push(this.visit(c) ?? c.getText());
            if (c === ctx.functionSign()) {
                text.push("\n");
                continue;
            }
            if (c !== ctx.children.at(-1)) text.push(" ");
        }
        return text.join("");
    };

    visitFunctionSign = (ctx: Parser.FunctionSignContext) => {
        let text: string[] = [];
        for (let i = 0; i < ctx.children.length; i++) {
            const c = ctx.children[i];
            text.push(this.visit(c) ?? c.getText());
            if (c.getText() === ")") continue;
            let cond = i < ctx.children.length - 1;
            cond &&= c !== ctx.parameterList();
            cond &&= ctx.children[i + 1] !== ctx.parameterList();
            cond &&= ctx.children[i + 1].getText() !== "(";
            if (cond) text.push(" ");
        }
        return text.join("");
    };

    visitParameterList = (ctx: Parser.ParameterListContext) => {
        let text: string[] = [];
        for (let i = 0; i < ctx.children.length; i++) {
            const c = ctx.children[i];
            text.push(this.visit(c) ?? c.getText());
            if (i < ctx.children.length - 1 && ctx.children[i + 1].getText() !== ",") text.push(" ");
        }
        return text.join("");
    };

    visitArgumentList = (ctx: Parser.ArgumentListContext) => {
        let text: string[] = [];
        for (let i = 0; i < ctx.children.length; i++) {
            const c = ctx.children[i];
            text.push(this.visit(c) ?? c.getText());
            if (i < ctx.children.length - 1 && ctx.children[i + 1].getText() !== ",") text.push(" ");
        }
        return text.join("");
    };

    visitInitializerList = (ctx: Parser.InitializerListContext) => {
        let text: string[] = [];
        for (let i = 0; i < ctx.children.length; i++) {
            const c = ctx.children[i];
            text.push(this.visit(c) ?? c.getText());
            if (i < ctx.children.length - 1 && ctx.children[i + 1].getText() !== ",") text.push(" ");
        }
        return text.join("");
    };

    visitBlock = (ctx: Parser.BlockContext) => {
        this.indent += 4;
        let text: string[] = ["{\n"];
        for (let i = 1; i < ctx.children.length - 1; i++) {
            const c = ctx.children[i];
            text.push(" ".repeat(this.indent));
            text.push(this.visit(c) ?? c.getText());
            text.push("\n");
        }
        this.indent -= 4;
        text.push(" ".repeat(this.indent));
        text.push("}");
        return text.join("");
    };

    visitIf = (ctx: Parser.IfContext) => {
        let text: string[] = [];
        for (let i = 0; i < ctx.children.length; i++) {
            const c = ctx.children[i];
            text.push(this.visit(c) ?? c.getText());
            if (c.getText() === ")") {
                if ((ctx.children[i + 1] as Parser.StatementContext).block() !== null) {
                    text.push("\n" + " ".repeat(this.indent));
                    continue;
                }
            }
            if (i < ctx.children.length - 1 && c.getText() !== "(" && ctx.children[i + 1].getText() !== ")") text.push(" ");
        }
        return text.join("");
    };

    visitSwitch = (ctx: Parser.SwitchContext) => {
        let text: string[] = [];
        for (let i = 0; i < ctx.children.length; i++) {
            const c = ctx.children[i];
            text.push(this.visit(c) ?? c.getText());
            if (i === 3 || i === 4) {
                text.push("\n" + " ".repeat(this.indent));
                continue;
            }
            if (i < ctx.children.length - 1 && c.getText() !== "(" && ctx.children[i + 1].getText() !== ")" && !(c instanceof Parser.CaseContext) && c !== ctx.default()) text.push(" ");
        }
        return text.join("");
    };

    visitCase = (ctx: Parser.CaseContext) => {
        let text: string[] = [];
        for (let i = 0; i < ctx.children.length; i++) {
            const c = ctx.children[i];
            text.push(this.visit(c) ?? c.getText());
            if (i === 2) {
                this.indent += 4;
                text.push("\n" + " ".repeat(this.indent));
                continue;
            }
            if (c instanceof Parser.StatementContext) {
                if (i === ctx.children.length - 1) this.indent -= 4;
                text.push("\n" + " ".repeat(this.indent));
                continue;
            }
            if (i !== 1) text.push(" ");
        }
        return text.join("");
    };

    visitDefault = (ctx: Parser.DefaultContext) => {
        let text: string[] = [];
        for (let i = 0; i < ctx.children.length; i++) {
            const c = ctx.children[i];
            text.push(this.visit(c) ?? c.getText());
            if (i === 1) {
                this.indent += 4;
                text.push("\n" + " ".repeat(this.indent));
                continue;
            }
            if (c instanceof Parser.StatementContext) {
                if (i === ctx.children.length - 1) this.indent -= 4;
                text.push("\n" + " ".repeat(this.indent));
                continue;
            }
            if (i >= 1) text.push(" ");
        }
        return text.join("");
    };

    visitWhile = (ctx: Parser.WhileContext) => {
        let text: string[] = [];
        for (let i = 0; i < ctx.children.length; i++) {
            const c = ctx.children[i];
            text.push(this.visit(c) ?? c.getText());
            if (c.getText() === ")") {
                if ((ctx.children[i + 1] as Parser.StatementContext).block() !== null) {
                    text.push("\n" + " ".repeat(this.indent));
                    continue;
                }
            }
            if (i < ctx.children.length - 1 && c.getText() !== "(" && ctx.children[i + 1].getText() !== ")") text.push(" ");
        }
        return text.join("");
    };

    visitFor = (ctx: Parser.ForContext) => {
        let text: string[] = [];
        for (let i = 0; i < ctx.children.length; i++) {
            const c = ctx.children[i];
            text.push(this.visit(c) ?? c.getText());
            if (c.getText() === ")") {
                if ((ctx.children[i + 1] as Parser.StatementContext).block() !== null) {
                    text.push("\n" + " ".repeat(this.indent));
                    continue;
                }
            }
            if (i < ctx.children.length - 1 && c.getText() !== "(" && ctx.children[i + 1].getText() !== ")" && ctx.children[i + 1].getText() !== ";") text.push(" ");
        }
        return text.join("");
    };

    visitVarDef = (ctx: Parser.VarDefContext) => {
        let text: string[] = [];
        for (let i = 0; i < ctx.children.length; i++) {
            const c = ctx.children[i];
            text.push(this.visit(c) ?? c.getText());
            if (i < ctx.children.length - 1 && ctx.children[i + 1].getText() !== ",") text.push(" ");
        }
        return text.join("");
    };

    visitStatement = (ctx: Parser.StatementContext) => {
        let text: string[] = [];
        for (const c of ctx.children) {
            if (c.getText() === ";") text.pop();
            text.push(this.visit(c) ?? c.getText());
            if (c !== ctx.children.at(-1)) text.push(" ");
        }
        return text.join("");
    };

    visitExpr = (ctx: Parser.ExprContext) => {
        let text: string[] = [];
        for (let i = 0; i < ctx.children.length; i++) {
            const c = ctx.children[i];
            text.push(this.visit(c) ?? c.getText());
            if (i < ctx.children.length - 1 && ctx.children[i + 1].getText() !== ",") text.push(" ");
        }
        return text.join("");
    };

    visitMemberAccess = (ctx: Parser.MemberAccessContext) => {
        let text: string[] = [];
        for (let i = 0; i < ctx.children.length; i++) {
            const c = ctx.children[i];
            text.push(this.visit(c) ?? c.getText());
            if (i < ctx.children.length - 1 && c.getText() !== "." && ctx.children[i + 1].getText() !== "." && c.getText() !== "[" && ctx.children[i + 1].getText() !== "]") text.push(" ");
        }
        return text.join("");
    };

    visitFunctionCall = (ctx: Parser.FunctionCallContext) => {
        let text: string[] = [];
        let flag = false;
        for (let i = 0; i < ctx.children.length; i++) {
            const c = ctx.children[i];
            text.push(this.visit(c) ?? c.getText());
            if (c.getText() === ")") flag = true;
            if (i < ctx.children.length - 1 && flag) text.push(" ");
        }
        return text.join("");
    };

    visitForEach = (ctx: Parser.ForEachContext) => {
        let text: string[] = [];
        for (let i = 0; i < ctx.children.length; i++) {
            const c = ctx.children[i];
            text.push(this.visit(c) ?? c.getText());
            if (c.getText() === ")") {
                if ((ctx.children[i + 1] as Parser.StatementContext).block() !== null) {
                    text.push("\n" + " ".repeat(this.indent));
                    continue;
                }
            }
            if (i < ctx.children.length - 1 && c.getText() !== "(" && ctx.children[i + 1].getText() !== ")") text.push(" ");
        }
        return text.join("");
    };

    visitParenExpression = this.directLink;
    visitTypeInitializer = this.directLink;
    visitSingleType = this.directLink;
    visitGenericType = this.directLink;
    visitBuiltinType = this.directLink;
    visitCast = this.directLink;
    visitPostfix = this.directLink;
    visitUnary = this.directLink;

    visitVarInit = this.defaultProcess;
    visitParameter = this.defaultProcess;
    visitMultiplicative = this.defaultProcess;
    visitAdditive = this.defaultProcess;
    visitShift = this.defaultProcess;
    visitRelational = this.defaultProcess;
    visitEquality = this.defaultProcess;
    visitAnd = this.defaultProcess;
    visitXor = this.defaultProcess;
    visitOr = this.defaultProcess;
    visitLogicalAnd = this.defaultProcess;
    visitLogicalOr = this.defaultProcess;
    visitConditional = this.defaultProcess;
    visitAssignment = this.defaultProcess;
    visitInitializer = this.defaultProcess;
    visitReturn = this.defaultProcess;

    visitErrorNode(_node: ErrorNode): string | null {
        return "";
    }
}