
import { ErrorNode, ParseTreeListener, ParserRuleContext, TerminalNode } from "antlr4ng";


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
 * This interface defines a complete listener for a parse tree produced by
 * `GIScriptParser`.
 */
export class GIScriptListener implements ParseTreeListener {
    /**
     * Enter a parse tree produced by `GIScriptParser.program`.
     * @param ctx the parse tree
     */
    enterProgram?: (ctx: ProgramContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.program`.
     * @param ctx the parse tree
     */
    exitProgram?: (ctx: ProgramContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.event`.
     * @param ctx the parse tree
     */
    enterEvent?: (ctx: EventContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.event`.
     * @param ctx the parse tree
     */
    exitEvent?: (ctx: EventContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.functionSign`.
     * @param ctx the parse tree
     */
    enterFunctionSign?: (ctx: FunctionSignContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.functionSign`.
     * @param ctx the parse tree
     */
    exitFunctionSign?: (ctx: FunctionSignContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.function`.
     * @param ctx the parse tree
     */
    enterFunction?: (ctx: FunctionContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.function`.
     * @param ctx the parse tree
     */
    exitFunction?: (ctx: FunctionContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.parameterList`.
     * @param ctx the parse tree
     */
    enterParameterList?: (ctx: ParameterListContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.parameterList`.
     * @param ctx the parse tree
     */
    exitParameterList?: (ctx: ParameterListContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.parameter`.
     * @param ctx the parse tree
     */
    enterParameter?: (ctx: ParameterContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.parameter`.
     * @param ctx the parse tree
     */
    exitParameter?: (ctx: ParameterContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.builtinType`.
     * @param ctx the parse tree
     */
    enterBuiltinType?: (ctx: BuiltinTypeContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.builtinType`.
     * @param ctx the parse tree
     */
    exitBuiltinType?: (ctx: BuiltinTypeContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.genericType`.
     * @param ctx the parse tree
     */
    enterGenericType?: (ctx: GenericTypeContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.genericType`.
     * @param ctx the parse tree
     */
    exitGenericType?: (ctx: GenericTypeContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.singleType`.
     * @param ctx the parse tree
     */
    enterSingleType?: (ctx: SingleTypeContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.singleType`.
     * @param ctx the parse tree
     */
    exitSingleType?: (ctx: SingleTypeContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.tuple`.
     * @param ctx the parse tree
     */
    enterTuple?: (ctx: TupleContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.tuple`.
     * @param ctx the parse tree
     */
    exitTuple?: (ctx: TupleContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.type`.
     * @param ctx the parse tree
     */
    enterType?: (ctx: TypeContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.type`.
     * @param ctx the parse tree
     */
    exitType?: (ctx: TypeContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.block`.
     * @param ctx the parse tree
     */
    enterBlock?: (ctx: BlockContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.block`.
     * @param ctx the parse tree
     */
    exitBlock?: (ctx: BlockContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.statement`.
     * @param ctx the parse tree
     */
    enterStatement?: (ctx: StatementContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.statement`.
     * @param ctx the parse tree
     */
    exitStatement?: (ctx: StatementContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.varInit`.
     * @param ctx the parse tree
     */
    enterVarInit?: (ctx: VarInitContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.varInit`.
     * @param ctx the parse tree
     */
    exitVarInit?: (ctx: VarInitContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.varDef`.
     * @param ctx the parse tree
     */
    enterVarDef?: (ctx: VarDefContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.varDef`.
     * @param ctx the parse tree
     */
    exitVarDef?: (ctx: VarDefContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.return`.
     * @param ctx the parse tree
     */
    enterReturn?: (ctx: ReturnContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.return`.
     * @param ctx the parse tree
     */
    exitReturn?: (ctx: ReturnContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.if`.
     * @param ctx the parse tree
     */
    enterIf?: (ctx: IfContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.if`.
     * @param ctx the parse tree
     */
    exitIf?: (ctx: IfContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.while`.
     * @param ctx the parse tree
     */
    enterWhile?: (ctx: WhileContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.while`.
     * @param ctx the parse tree
     */
    exitWhile?: (ctx: WhileContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.forInit`.
     * @param ctx the parse tree
     */
    enterForInit?: (ctx: ForInitContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.forInit`.
     * @param ctx the parse tree
     */
    exitForInit?: (ctx: ForInitContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.for`.
     * @param ctx the parse tree
     */
    enterFor?: (ctx: ForContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.for`.
     * @param ctx the parse tree
     */
    exitFor?: (ctx: ForContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.forEach`.
     * @param ctx the parse tree
     */
    enterForEach?: (ctx: ForEachContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.forEach`.
     * @param ctx the parse tree
     */
    exitForEach?: (ctx: ForEachContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.switch`.
     * @param ctx the parse tree
     */
    enterSwitch?: (ctx: SwitchContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.switch`.
     * @param ctx the parse tree
     */
    exitSwitch?: (ctx: SwitchContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.case`.
     * @param ctx the parse tree
     */
    enterCase?: (ctx: CaseContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.case`.
     * @param ctx the parse tree
     */
    exitCase?: (ctx: CaseContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.default`.
     * @param ctx the parse tree
     */
    enterDefault?: (ctx: DefaultContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.default`.
     * @param ctx the parse tree
     */
    exitDefault?: (ctx: DefaultContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.initializer`.
     * @param ctx the parse tree
     */
    enterInitializer?: (ctx: InitializerContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.initializer`.
     * @param ctx the parse tree
     */
    exitInitializer?: (ctx: InitializerContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.initializerList`.
     * @param ctx the parse tree
     */
    enterInitializerList?: (ctx: InitializerListContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.initializerList`.
     * @param ctx the parse tree
     */
    exitInitializerList?: (ctx: InitializerListContext) => void;
    /**
     * Enter a parse tree produced by the `IntegerLiteral`
     * labeled alternative in `GIScriptParser.primary`.
     * @param ctx the parse tree
     */
    enterIntegerLiteral?: (ctx: IntegerLiteralContext) => void;
    /**
     * Exit a parse tree produced by the `IntegerLiteral`
     * labeled alternative in `GIScriptParser.primary`.
     * @param ctx the parse tree
     */
    exitIntegerLiteral?: (ctx: IntegerLiteralContext) => void;
    /**
     * Enter a parse tree produced by the `FloatLiteral`
     * labeled alternative in `GIScriptParser.primary`.
     * @param ctx the parse tree
     */
    enterFloatLiteral?: (ctx: FloatLiteralContext) => void;
    /**
     * Exit a parse tree produced by the `FloatLiteral`
     * labeled alternative in `GIScriptParser.primary`.
     * @param ctx the parse tree
     */
    exitFloatLiteral?: (ctx: FloatLiteralContext) => void;
    /**
     * Enter a parse tree produced by the `StringLiteral`
     * labeled alternative in `GIScriptParser.primary`.
     * @param ctx the parse tree
     */
    enterStringLiteral?: (ctx: StringLiteralContext) => void;
    /**
     * Exit a parse tree produced by the `StringLiteral`
     * labeled alternative in `GIScriptParser.primary`.
     * @param ctx the parse tree
     */
    exitStringLiteral?: (ctx: StringLiteralContext) => void;
    /**
     * Enter a parse tree produced by the `KeywordLiteral`
     * labeled alternative in `GIScriptParser.primary`.
     * @param ctx the parse tree
     */
    enterKeywordLiteral?: (ctx: KeywordLiteralContext) => void;
    /**
     * Exit a parse tree produced by the `KeywordLiteral`
     * labeled alternative in `GIScriptParser.primary`.
     * @param ctx the parse tree
     */
    exitKeywordLiteral?: (ctx: KeywordLiteralContext) => void;
    /**
     * Enter a parse tree produced by the `IdentifierLiteral`
     * labeled alternative in `GIScriptParser.primary`.
     * @param ctx the parse tree
     */
    enterIdentifierLiteral?: (ctx: IdentifierLiteralContext) => void;
    /**
     * Exit a parse tree produced by the `IdentifierLiteral`
     * labeled alternative in `GIScriptParser.primary`.
     * @param ctx the parse tree
     */
    exitIdentifierLiteral?: (ctx: IdentifierLiteralContext) => void;
    /**
     * Enter a parse tree produced by the `ParenExpression`
     * labeled alternative in `GIScriptParser.primary`.
     * @param ctx the parse tree
     */
    enterParenExpression?: (ctx: ParenExpressionContext) => void;
    /**
     * Exit a parse tree produced by the `ParenExpression`
     * labeled alternative in `GIScriptParser.primary`.
     * @param ctx the parse tree
     */
    exitParenExpression?: (ctx: ParenExpressionContext) => void;
    /**
     * Enter a parse tree produced by the `TypeInitializer`
     * labeled alternative in `GIScriptParser.primary`.
     * @param ctx the parse tree
     */
    enterTypeInitializer?: (ctx: TypeInitializerContext) => void;
    /**
     * Exit a parse tree produced by the `TypeInitializer`
     * labeled alternative in `GIScriptParser.primary`.
     * @param ctx the parse tree
     */
    exitTypeInitializer?: (ctx: TypeInitializerContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.argumentList`.
     * @param ctx the parse tree
     */
    enterArgumentList?: (ctx: ArgumentListContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.argumentList`.
     * @param ctx the parse tree
     */
    exitArgumentList?: (ctx: ArgumentListContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.memberAccess`.
     * @param ctx the parse tree
     */
    enterMemberAccess?: (ctx: MemberAccessContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.memberAccess`.
     * @param ctx the parse tree
     */
    exitMemberAccess?: (ctx: MemberAccessContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.functionCall`.
     * @param ctx the parse tree
     */
    enterFunctionCall?: (ctx: FunctionCallContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.functionCall`.
     * @param ctx the parse tree
     */
    exitFunctionCall?: (ctx: FunctionCallContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.increment`.
     * @param ctx the parse tree
     */
    enterIncrement?: (ctx: IncrementContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.increment`.
     * @param ctx the parse tree
     */
    exitIncrement?: (ctx: IncrementContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.postfix`.
     * @param ctx the parse tree
     */
    enterPostfix?: (ctx: PostfixContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.postfix`.
     * @param ctx the parse tree
     */
    exitPostfix?: (ctx: PostfixContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.cast`.
     * @param ctx the parse tree
     */
    enterCast?: (ctx: CastContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.cast`.
     * @param ctx the parse tree
     */
    exitCast?: (ctx: CastContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.unary`.
     * @param ctx the parse tree
     */
    enterUnary?: (ctx: UnaryContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.unary`.
     * @param ctx the parse tree
     */
    exitUnary?: (ctx: UnaryContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.multiplicative`.
     * @param ctx the parse tree
     */
    enterMultiplicative?: (ctx: MultiplicativeContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.multiplicative`.
     * @param ctx the parse tree
     */
    exitMultiplicative?: (ctx: MultiplicativeContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.additive`.
     * @param ctx the parse tree
     */
    enterAdditive?: (ctx: AdditiveContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.additive`.
     * @param ctx the parse tree
     */
    exitAdditive?: (ctx: AdditiveContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.shift`.
     * @param ctx the parse tree
     */
    enterShift?: (ctx: ShiftContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.shift`.
     * @param ctx the parse tree
     */
    exitShift?: (ctx: ShiftContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.relational`.
     * @param ctx the parse tree
     */
    enterRelational?: (ctx: RelationalContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.relational`.
     * @param ctx the parse tree
     */
    exitRelational?: (ctx: RelationalContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.equality`.
     * @param ctx the parse tree
     */
    enterEquality?: (ctx: EqualityContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.equality`.
     * @param ctx the parse tree
     */
    exitEquality?: (ctx: EqualityContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.and`.
     * @param ctx the parse tree
     */
    enterAnd?: (ctx: AndContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.and`.
     * @param ctx the parse tree
     */
    exitAnd?: (ctx: AndContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.xor`.
     * @param ctx the parse tree
     */
    enterXor?: (ctx: XorContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.xor`.
     * @param ctx the parse tree
     */
    exitXor?: (ctx: XorContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.or`.
     * @param ctx the parse tree
     */
    enterOr?: (ctx: OrContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.or`.
     * @param ctx the parse tree
     */
    exitOr?: (ctx: OrContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.logicalAnd`.
     * @param ctx the parse tree
     */
    enterLogicalAnd?: (ctx: LogicalAndContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.logicalAnd`.
     * @param ctx the parse tree
     */
    exitLogicalAnd?: (ctx: LogicalAndContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.logicalOr`.
     * @param ctx the parse tree
     */
    enterLogicalOr?: (ctx: LogicalOrContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.logicalOr`.
     * @param ctx the parse tree
     */
    exitLogicalOr?: (ctx: LogicalOrContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.conditional`.
     * @param ctx the parse tree
     */
    enterConditional?: (ctx: ConditionalContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.conditional`.
     * @param ctx the parse tree
     */
    exitConditional?: (ctx: ConditionalContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.assignment`.
     * @param ctx the parse tree
     */
    enterAssignment?: (ctx: AssignmentContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.assignment`.
     * @param ctx the parse tree
     */
    exitAssignment?: (ctx: AssignmentContext) => void;
    /**
     * Enter a parse tree produced by `GIScriptParser.expr`.
     * @param ctx the parse tree
     */
    enterExpr?: (ctx: ExprContext) => void;
    /**
     * Exit a parse tree produced by `GIScriptParser.expr`.
     * @param ctx the parse tree
     */
    exitExpr?: (ctx: ExprContext) => void;

    visitTerminal(node: TerminalNode): void {}
    visitErrorNode(node: ErrorNode): void {}
    enterEveryRule(node: ParserRuleContext): void {}
    exitEveryRule(node: ParserRuleContext): void {}
}

