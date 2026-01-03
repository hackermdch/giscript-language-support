
import { AbstractParseTreeVisitor } from "antlr4ng";


import { ProgramContext } from "./GIScriptParser.js";
import { EventContext } from "./GIScriptParser.js";
import { FunctionSignContext } from "./GIScriptParser.js";
import { FunctionContext } from "./GIScriptParser.js";
import { ParameterListContext } from "./GIScriptParser.js";
import { ParameterContext } from "./GIScriptParser.js";
import { BuiltinTypeContext } from "./GIScriptParser.js";
import { GenericTypeContext } from "./GIScriptParser.js";
import { SingleTypeContext } from "./GIScriptParser.js";
import { TupleContext } from "./GIScriptParser.js";
import { TypeContext } from "./GIScriptParser.js";
import { BlockContext } from "./GIScriptParser.js";
import { StatementContext } from "./GIScriptParser.js";
import { VarInitContext } from "./GIScriptParser.js";
import { VarDefContext } from "./GIScriptParser.js";
import { ReturnContext } from "./GIScriptParser.js";
import { IfContext } from "./GIScriptParser.js";
import { WhileContext } from "./GIScriptParser.js";
import { ForInitContext } from "./GIScriptParser.js";
import { ForContext } from "./GIScriptParser.js";
import { ForEachContext } from "./GIScriptParser.js";
import { SwitchContext } from "./GIScriptParser.js";
import { CaseContext } from "./GIScriptParser.js";
import { DefaultContext } from "./GIScriptParser.js";
import { InitializerContext } from "./GIScriptParser.js";
import { InitializerListContext } from "./GIScriptParser.js";
import { IntegerLiteralContext } from "./GIScriptParser.js";
import { FloatLiteralContext } from "./GIScriptParser.js";
import { StringLiteralContext } from "./GIScriptParser.js";
import { KeywordLiteralContext } from "./GIScriptParser.js";
import { IdentifierLiteralContext } from "./GIScriptParser.js";
import { ParenExpressionContext } from "./GIScriptParser.js";
import { TypeInitializerContext } from "./GIScriptParser.js";
import { ArgumentListContext } from "./GIScriptParser.js";
import { MemberAccessContext } from "./GIScriptParser.js";
import { FunctionCallContext } from "./GIScriptParser.js";
import { IncrementContext } from "./GIScriptParser.js";
import { PostfixContext } from "./GIScriptParser.js";
import { CastContext } from "./GIScriptParser.js";
import { UnaryContext } from "./GIScriptParser.js";
import { MultiplicativeContext } from "./GIScriptParser.js";
import { AdditiveContext } from "./GIScriptParser.js";
import { ShiftContext } from "./GIScriptParser.js";
import { RelationalContext } from "./GIScriptParser.js";
import { EqualityContext } from "./GIScriptParser.js";
import { AndContext } from "./GIScriptParser.js";
import { XorContext } from "./GIScriptParser.js";
import { OrContext } from "./GIScriptParser.js";
import { LogicalAndContext } from "./GIScriptParser.js";
import { LogicalOrContext } from "./GIScriptParser.js";
import { ConditionalContext } from "./GIScriptParser.js";
import { AssignmentContext } from "./GIScriptParser.js";
import { ExprContext } from "./GIScriptParser.js";


/**
 * This interface defines a complete generic visitor for a parse tree produced
 * by `GIScriptParser`.
 *
 * @param <Result> The return type of the visit operation. Use `void` for
 * operations with no return type.
 */
export class GIScriptVisitor<Result> extends AbstractParseTreeVisitor<Result> {
    /**
     * Visit a parse tree produced by `GIScriptParser.program`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitProgram?: (ctx: ProgramContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.event`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitEvent?: (ctx: EventContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.functionSign`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFunctionSign?: (ctx: FunctionSignContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.function`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFunction?: (ctx: FunctionContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.parameterList`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitParameterList?: (ctx: ParameterListContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.parameter`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitParameter?: (ctx: ParameterContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.builtinType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitBuiltinType?: (ctx: BuiltinTypeContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.genericType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitGenericType?: (ctx: GenericTypeContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.singleType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSingleType?: (ctx: SingleTypeContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.tuple`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTuple?: (ctx: TupleContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.type`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitType?: (ctx: TypeContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.block`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitBlock?: (ctx: BlockContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.statement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitStatement?: (ctx: StatementContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.varInit`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitVarInit?: (ctx: VarInitContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.varDef`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitVarDef?: (ctx: VarDefContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.return`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitReturn?: (ctx: ReturnContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.if`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIf?: (ctx: IfContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.while`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitWhile?: (ctx: WhileContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.forInit`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitForInit?: (ctx: ForInitContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.for`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFor?: (ctx: ForContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.forEach`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitForEach?: (ctx: ForEachContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.switch`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSwitch?: (ctx: SwitchContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.case`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCase?: (ctx: CaseContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.default`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDefault?: (ctx: DefaultContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.initializer`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitInitializer?: (ctx: InitializerContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.initializerList`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitInitializerList?: (ctx: InitializerListContext) => Result;
    /**
     * Visit a parse tree produced by the `IntegerLiteral`
     * labeled alternative in `GIScriptParser.primary`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIntegerLiteral?: (ctx: IntegerLiteralContext) => Result;
    /**
     * Visit a parse tree produced by the `FloatLiteral`
     * labeled alternative in `GIScriptParser.primary`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFloatLiteral?: (ctx: FloatLiteralContext) => Result;
    /**
     * Visit a parse tree produced by the `StringLiteral`
     * labeled alternative in `GIScriptParser.primary`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitStringLiteral?: (ctx: StringLiteralContext) => Result;
    /**
     * Visit a parse tree produced by the `KeywordLiteral`
     * labeled alternative in `GIScriptParser.primary`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitKeywordLiteral?: (ctx: KeywordLiteralContext) => Result;
    /**
     * Visit a parse tree produced by the `IdentifierLiteral`
     * labeled alternative in `GIScriptParser.primary`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIdentifierLiteral?: (ctx: IdentifierLiteralContext) => Result;
    /**
     * Visit a parse tree produced by the `ParenExpression`
     * labeled alternative in `GIScriptParser.primary`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitParenExpression?: (ctx: ParenExpressionContext) => Result;
    /**
     * Visit a parse tree produced by the `TypeInitializer`
     * labeled alternative in `GIScriptParser.primary`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTypeInitializer?: (ctx: TypeInitializerContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.argumentList`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitArgumentList?: (ctx: ArgumentListContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.memberAccess`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitMemberAccess?: (ctx: MemberAccessContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.functionCall`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFunctionCall?: (ctx: FunctionCallContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.increment`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIncrement?: (ctx: IncrementContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.postfix`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPostfix?: (ctx: PostfixContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.cast`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitCast?: (ctx: CastContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.unary`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitUnary?: (ctx: UnaryContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.multiplicative`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitMultiplicative?: (ctx: MultiplicativeContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.additive`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAdditive?: (ctx: AdditiveContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.shift`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShift?: (ctx: ShiftContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.relational`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitRelational?: (ctx: RelationalContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.equality`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitEquality?: (ctx: EqualityContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.and`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAnd?: (ctx: AndContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.xor`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitXor?: (ctx: XorContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.or`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitOr?: (ctx: OrContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.logicalAnd`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitLogicalAnd?: (ctx: LogicalAndContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.logicalOr`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitLogicalOr?: (ctx: LogicalOrContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.conditional`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitConditional?: (ctx: ConditionalContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.assignment`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitAssignment?: (ctx: AssignmentContext) => Result;
    /**
     * Visit a parse tree produced by `GIScriptParser.expr`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitExpr?: (ctx: ExprContext) => Result;
}

