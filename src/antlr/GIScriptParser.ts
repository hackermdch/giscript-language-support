
import * as antlr from "antlr4ng";
import { Token } from "antlr4ng";

import { GIScriptListener } from "./GIScriptListener.js";
import { GIScriptVisitor } from "./GIScriptVisitor.js";

// for running tests with parameters, TODO: discuss strategy for typed parameters in CI
// eslint-disable-next-line no-unused-vars
type int = number;


export class GIScriptParser extends antlr.Parser {
    public static readonly T__0 = 1;
    public static readonly T__1 = 2;
    public static readonly T__2 = 3;
    public static readonly T__3 = 4;
    public static readonly T__4 = 5;
    public static readonly T__5 = 6;
    public static readonly T__6 = 7;
    public static readonly T__7 = 8;
    public static readonly T__8 = 9;
    public static readonly T__9 = 10;
    public static readonly T__10 = 11;
    public static readonly T__11 = 12;
    public static readonly T__12 = 13;
    public static readonly T__13 = 14;
    public static readonly T__14 = 15;
    public static readonly T__15 = 16;
    public static readonly T__16 = 17;
    public static readonly T__17 = 18;
    public static readonly T__18 = 19;
    public static readonly T__19 = 20;
    public static readonly T__20 = 21;
    public static readonly T__21 = 22;
    public static readonly T__22 = 23;
    public static readonly T__23 = 24;
    public static readonly T__24 = 25;
    public static readonly T__25 = 26;
    public static readonly T__26 = 27;
    public static readonly T__27 = 28;
    public static readonly T__28 = 29;
    public static readonly T__29 = 30;
    public static readonly T__30 = 31;
    public static readonly T__31 = 32;
    public static readonly T__32 = 33;
    public static readonly T__33 = 34;
    public static readonly T__34 = 35;
    public static readonly T__35 = 36;
    public static readonly T__36 = 37;
    public static readonly T__37 = 38;
    public static readonly T__38 = 39;
    public static readonly T__39 = 40;
    public static readonly T__40 = 41;
    public static readonly T__41 = 42;
    public static readonly T__42 = 43;
    public static readonly T__43 = 44;
    public static readonly T__44 = 45;
    public static readonly T__45 = 46;
    public static readonly T__46 = 47;
    public static readonly T__47 = 48;
    public static readonly T__48 = 49;
    public static readonly T__49 = 50;
    public static readonly T__50 = 51;
    public static readonly T__51 = 52;
    public static readonly T__52 = 53;
    public static readonly T__53 = 54;
    public static readonly T__54 = 55;
    public static readonly T__55 = 56;
    public static readonly T__56 = 57;
    public static readonly T__57 = 58;
    public static readonly T__58 = 59;
    public static readonly T__59 = 60;
    public static readonly T__60 = 61;
    public static readonly T__61 = 62;
    public static readonly T__62 = 63;
    public static readonly T__63 = 64;
    public static readonly T__64 = 65;
    public static readonly T__65 = 66;
    public static readonly T__66 = 67;
    public static readonly T__67 = 68;
    public static readonly T__68 = 69;
    public static readonly INT_DEF = 70;
    public static readonly FLOAT_DEF = 71;
    public static readonly STRING_DEF = 72;
    public static readonly ID = 73;
    public static readonly WS = 74;
    public static readonly BLOCK_COMMENT = 75;
    public static readonly LINE_COMMENT = 76;
    public static readonly RULE_program = 0;
    public static readonly RULE_event = 1;
    public static readonly RULE_functionSign = 2;
    public static readonly RULE_function = 3;
    public static readonly RULE_parameterList = 4;
    public static readonly RULE_parameter = 5;
    public static readonly RULE_builtinType = 6;
    public static readonly RULE_genericType = 7;
    public static readonly RULE_singleType = 8;
    public static readonly RULE_tuple = 9;
    public static readonly RULE_type = 10;
    public static readonly RULE_block = 11;
    public static readonly RULE_statement = 12;
    public static readonly RULE_varInit = 13;
    public static readonly RULE_varDef = 14;
    public static readonly RULE_return = 15;
    public static readonly RULE_if = 16;
    public static readonly RULE_while = 17;
    public static readonly RULE_forInit = 18;
    public static readonly RULE_for = 19;
    public static readonly RULE_forEach = 20;
    public static readonly RULE_switch = 21;
    public static readonly RULE_case = 22;
    public static readonly RULE_default = 23;
    public static readonly RULE_initializer = 24;
    public static readonly RULE_initializerList = 25;
    public static readonly RULE_primary = 26;
    public static readonly RULE_argumentList = 27;
    public static readonly RULE_memberAccess = 28;
    public static readonly RULE_functionCall = 29;
    public static readonly RULE_increment = 30;
    public static readonly RULE_postfix = 31;
    public static readonly RULE_cast = 32;
    public static readonly RULE_unary = 33;
    public static readonly RULE_multiplicative = 34;
    public static readonly RULE_additive = 35;
    public static readonly RULE_shift = 36;
    public static readonly RULE_relational = 37;
    public static readonly RULE_equality = 38;
    public static readonly RULE_and = 39;
    public static readonly RULE_xor = 40;
    public static readonly RULE_or = 41;
    public static readonly RULE_logicalAnd = 42;
    public static readonly RULE_logicalOr = 43;
    public static readonly RULE_conditional = 44;
    public static readonly RULE_assignment = 45;
    public static readonly RULE_expr = 46;

    public static readonly literalNames = [
        null, "'event'", "'('", "')'", "'void'", "'global'", "','", "'int'", 
        "'float'", "'bool'", "'string'", "'entity'", "'vec'", "'guid'", 
        "'<'", "'prefab'", "'cfg'", "'faction'", "'>'", "'list'", "'map'", 
        "'{'", "'}'", "';'", "'break'", "'='", "'var'", "'return'", "'if'", 
        "'else'", "'while'", "'for'", "':'", "'switch'", "'case'", "'default'", 
        "'null'", "'true'", "'false'", "'this'", "'['", "']'", "'.'", "'as'", 
        "'++'", "'--'", "'-'", "'!'", "'~'", "'*'", "'/'", "'%'", "'+'", 
        "'<<'", "'>>'", "'>>>'", "'<='", "'>='", "'=='", "'!='", "'&'", 
        "'^'", "'|'", "'&&'", "'||'", "'?'", "'+='", "'-='", "'*='", "'/='"
    ];

    public static readonly symbolicNames = [
        null, null, null, null, null, null, null, null, null, null, null, 
        null, null, null, null, null, null, null, null, null, null, null, 
        null, null, null, null, null, null, null, null, null, null, null, 
        null, null, null, null, null, null, null, null, null, null, null, 
        null, null, null, null, null, null, null, null, null, null, null, 
        null, null, null, null, null, null, null, null, null, null, null, 
        null, null, null, null, "INT_DEF", "FLOAT_DEF", "STRING_DEF", "ID", 
        "WS", "BLOCK_COMMENT", "LINE_COMMENT"
    ];
    public static readonly ruleNames = [
        "program", "event", "functionSign", "function", "parameterList", 
        "parameter", "builtinType", "genericType", "singleType", "tuple", 
        "type", "block", "statement", "varInit", "varDef", "return", "if", 
        "while", "forInit", "for", "forEach", "switch", "case", "default", 
        "initializer", "initializerList", "primary", "argumentList", "memberAccess", 
        "functionCall", "increment", "postfix", "cast", "unary", "multiplicative", 
        "additive", "shift", "relational", "equality", "and", "xor", "or", 
        "logicalAnd", "logicalOr", "conditional", "assignment", "expr",
    ];

    public get grammarFileName(): string { return "GIScript.g4"; }
    public get literalNames(): (string | null)[] { return GIScriptParser.literalNames; }
    public get symbolicNames(): (string | null)[] { return GIScriptParser.symbolicNames; }
    public get ruleNames(): string[] { return GIScriptParser.ruleNames; }
    public get serializedATN(): number[] { return GIScriptParser._serializedATN; }

    protected createFailedPredicateException(predicate?: string, message?: string): antlr.FailedPredicateException {
        return new antlr.FailedPredicateException(this, predicate, message);
    }

    public constructor(input: antlr.TokenStream) {
        super(input);
        this.interpreter = new antlr.ParserATNSimulator(this, GIScriptParser._ATN, GIScriptParser.decisionsToDFA, new antlr.PredictionContextCache());
    }
    public program(): ProgramContext {
        let localContext = new ProgramContext(this.context, this.state);
        this.enterRule(localContext, 0, GIScriptParser.RULE_program);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 98;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while ((((_la) & ~0x1F) === 0 && ((1 << _la) & 1589174) !== 0)) {
                {
                this.state = 96;
                this.errorHandler.sync(this);
                switch (this.tokenStream.LA(1)) {
                case GIScriptParser.T__0:
                    {
                    this.state = 94;
                    this.event();
                    }
                    break;
                case GIScriptParser.T__1:
                case GIScriptParser.T__3:
                case GIScriptParser.T__4:
                case GIScriptParser.T__6:
                case GIScriptParser.T__7:
                case GIScriptParser.T__8:
                case GIScriptParser.T__9:
                case GIScriptParser.T__10:
                case GIScriptParser.T__11:
                case GIScriptParser.T__12:
                case GIScriptParser.T__18:
                case GIScriptParser.T__19:
                    {
                    this.state = 95;
                    this.function_();
                    }
                    break;
                default:
                    throw new antlr.NoViableAltException(this);
                }
                }
                this.state = 100;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public event(): EventContext {
        let localContext = new EventContext(this.context, this.state);
        this.enterRule(localContext, 2, GIScriptParser.RULE_event);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 101;
            this.match(GIScriptParser.T__0);
            this.state = 102;
            this.match(GIScriptParser.ID);
            this.state = 103;
            this.match(GIScriptParser.T__1);
            this.state = 105;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if ((((_la) & ~0x1F) === 0 && ((1 << _la) & 1589124) !== 0)) {
                {
                this.state = 104;
                this.parameterList();
                }
            }

            this.state = 107;
            this.match(GIScriptParser.T__2);
            this.state = 108;
            this.block();
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public functionSign(): FunctionSignContext {
        let localContext = new FunctionSignContext(this.context, this.state);
        this.enterRule(localContext, 4, GIScriptParser.RULE_functionSign);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 112;
            this.errorHandler.sync(this);
            switch (this.tokenStream.LA(1)) {
            case GIScriptParser.T__3:
                {
                this.state = 110;
                this.match(GIScriptParser.T__3);
                }
                break;
            case GIScriptParser.T__1:
            case GIScriptParser.T__6:
            case GIScriptParser.T__7:
            case GIScriptParser.T__8:
            case GIScriptParser.T__9:
            case GIScriptParser.T__10:
            case GIScriptParser.T__11:
            case GIScriptParser.T__12:
            case GIScriptParser.T__18:
            case GIScriptParser.T__19:
                {
                this.state = 111;
                this.type_();
                }
                break;
            default:
                throw new antlr.NoViableAltException(this);
            }
            this.state = 114;
            this.match(GIScriptParser.ID);
            this.state = 115;
            this.match(GIScriptParser.T__1);
            this.state = 117;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if ((((_la) & ~0x1F) === 0 && ((1 << _la) & 1589124) !== 0)) {
                {
                this.state = 116;
                this.parameterList();
                }
            }

            this.state = 119;
            this.match(GIScriptParser.T__2);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public function_(): FunctionContext {
        let localContext = new FunctionContext(this.context, this.state);
        this.enterRule(localContext, 6, GIScriptParser.RULE_function);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 122;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 5) {
                {
                this.state = 121;
                this.match(GIScriptParser.T__4);
                }
            }

            this.state = 124;
            this.functionSign();
            this.state = 125;
            this.block();
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public parameterList(): ParameterListContext {
        let localContext = new ParameterListContext(this.context, this.state);
        this.enterRule(localContext, 8, GIScriptParser.RULE_parameterList);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 127;
            this.parameter();
            this.state = 132;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 6) {
                {
                {
                this.state = 128;
                this.match(GIScriptParser.T__5);
                this.state = 129;
                this.parameter();
                }
                }
                this.state = 134;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public parameter(): ParameterContext {
        let localContext = new ParameterContext(this.context, this.state);
        this.enterRule(localContext, 10, GIScriptParser.RULE_parameter);
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 135;
            this.type_();
            this.state = 136;
            this.match(GIScriptParser.ID);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public builtinType(): BuiltinTypeContext {
        let localContext = new BuiltinTypeContext(this.context, this.state);
        this.enterRule(localContext, 12, GIScriptParser.RULE_builtinType);
        let _la: number;
        try {
            this.state = 148;
            this.errorHandler.sync(this);
            switch (this.tokenStream.LA(1)) {
            case GIScriptParser.T__6:
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 138;
                this.match(GIScriptParser.T__6);
                }
                break;
            case GIScriptParser.T__7:
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 139;
                this.match(GIScriptParser.T__7);
                }
                break;
            case GIScriptParser.T__8:
                this.enterOuterAlt(localContext, 3);
                {
                this.state = 140;
                this.match(GIScriptParser.T__8);
                }
                break;
            case GIScriptParser.T__9:
                this.enterOuterAlt(localContext, 4);
                {
                this.state = 141;
                this.match(GIScriptParser.T__9);
                }
                break;
            case GIScriptParser.T__10:
                this.enterOuterAlt(localContext, 5);
                {
                this.state = 142;
                this.match(GIScriptParser.T__10);
                }
                break;
            case GIScriptParser.T__11:
                this.enterOuterAlt(localContext, 6);
                {
                this.state = 143;
                this.match(GIScriptParser.T__11);
                }
                break;
            case GIScriptParser.T__12:
                this.enterOuterAlt(localContext, 7);
                {
                this.state = 144;
                this.match(GIScriptParser.T__12);
                this.state = 145;
                this.match(GIScriptParser.T__13);
                this.state = 146;
                localContext._con = this.tokenStream.LT(1);
                _la = this.tokenStream.LA(1);
                if(!((((_la) & ~0x1F) === 0 && ((1 << _la) & 231424) !== 0))) {
                    localContext._con = this.errorHandler.recoverInline(this);
                }
                else {
                    this.errorHandler.reportMatch(this);
                    this.consume();
                }
                this.state = 147;
                this.match(GIScriptParser.T__17);
                }
                break;
            default:
                throw new antlr.NoViableAltException(this);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public genericType(): GenericTypeContext {
        let localContext = new GenericTypeContext(this.context, this.state);
        this.enterRule(localContext, 14, GIScriptParser.RULE_genericType);
        try {
            this.state = 162;
            this.errorHandler.sync(this);
            switch (this.tokenStream.LA(1)) {
            case GIScriptParser.T__18:
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 150;
                this.match(GIScriptParser.T__18);
                this.state = 151;
                this.match(GIScriptParser.T__13);
                this.state = 152;
                localContext._t = this.builtinType();
                this.state = 153;
                this.match(GIScriptParser.T__17);
                }
                break;
            case GIScriptParser.T__19:
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 155;
                this.match(GIScriptParser.T__19);
                this.state = 156;
                this.match(GIScriptParser.T__13);
                this.state = 157;
                localContext._k = this.builtinType();
                this.state = 158;
                this.match(GIScriptParser.T__5);
                this.state = 159;
                localContext._v = this.builtinType();
                this.state = 160;
                this.match(GIScriptParser.T__17);
                }
                break;
            default:
                throw new antlr.NoViableAltException(this);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public singleType(): SingleTypeContext {
        let localContext = new SingleTypeContext(this.context, this.state);
        this.enterRule(localContext, 16, GIScriptParser.RULE_singleType);
        try {
            this.state = 166;
            this.errorHandler.sync(this);
            switch (this.tokenStream.LA(1)) {
            case GIScriptParser.T__6:
            case GIScriptParser.T__7:
            case GIScriptParser.T__8:
            case GIScriptParser.T__9:
            case GIScriptParser.T__10:
            case GIScriptParser.T__11:
            case GIScriptParser.T__12:
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 164;
                this.builtinType();
                }
                break;
            case GIScriptParser.T__18:
            case GIScriptParser.T__19:
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 165;
                this.genericType();
                }
                break;
            default:
                throw new antlr.NoViableAltException(this);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public tuple(): TupleContext {
        let localContext = new TupleContext(this.context, this.state);
        this.enterRule(localContext, 18, GIScriptParser.RULE_tuple);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 168;
            this.match(GIScriptParser.T__1);
            this.state = 169;
            this.singleType();
            this.state = 172;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            do {
                {
                {
                this.state = 170;
                this.match(GIScriptParser.T__5);
                this.state = 171;
                this.singleType();
                }
                }
                this.state = 174;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            } while (_la === 6);
            this.state = 176;
            this.match(GIScriptParser.T__2);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public type_(): TypeContext {
        let localContext = new TypeContext(this.context, this.state);
        this.enterRule(localContext, 20, GIScriptParser.RULE_type);
        try {
            this.state = 180;
            this.errorHandler.sync(this);
            switch (this.tokenStream.LA(1)) {
            case GIScriptParser.T__6:
            case GIScriptParser.T__7:
            case GIScriptParser.T__8:
            case GIScriptParser.T__9:
            case GIScriptParser.T__10:
            case GIScriptParser.T__11:
            case GIScriptParser.T__12:
            case GIScriptParser.T__18:
            case GIScriptParser.T__19:
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 178;
                this.singleType();
                }
                break;
            case GIScriptParser.T__1:
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 179;
                this.tuple();
                }
                break;
            default:
                throw new antlr.NoViableAltException(this);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public block(): BlockContext {
        let localContext = new BlockContext(this.context, this.state);
        this.enterRule(localContext, 22, GIScriptParser.RULE_block);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 182;
            this.match(GIScriptParser.T__20);
            this.state = 186;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while ((((_la) & ~0x1F) === 0 && ((1 << _la) & 3719839620) !== 0) || ((((_la - 33)) & ~0x1F) === 0 && ((1 << (_la - 33)) & 63609) !== 0) || ((((_la - 70)) & ~0x1F) === 0 && ((1 << (_la - 70)) & 15) !== 0)) {
                {
                {
                this.state = 183;
                this.statement();
                }
                }
                this.state = 188;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 189;
            this.match(GIScriptParser.T__21);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public statement(): StatementContext {
        let localContext = new StatementContext(this.context, this.state);
        this.enterRule(localContext, 24, GIScriptParser.RULE_statement);
        try {
            this.state = 209;
            this.errorHandler.sync(this);
            switch (this.interpreter.adaptivePredict(this.tokenStream, 13, this.context) ) {
            case 1:
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 191;
                this.varDef();
                this.state = 192;
                this.match(GIScriptParser.T__22);
                }
                break;
            case 2:
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 194;
                this.expr();
                this.state = 195;
                this.match(GIScriptParser.T__22);
                }
                break;
            case 3:
                this.enterOuterAlt(localContext, 3);
                {
                this.state = 197;
                this.return_();
                this.state = 198;
                this.match(GIScriptParser.T__22);
                }
                break;
            case 4:
                this.enterOuterAlt(localContext, 4);
                {
                this.state = 200;
                this.if_();
                }
                break;
            case 5:
                this.enterOuterAlt(localContext, 5);
                {
                this.state = 201;
                this.switch_();
                }
                break;
            case 6:
                this.enterOuterAlt(localContext, 6);
                {
                this.state = 202;
                this.for_();
                }
                break;
            case 7:
                this.enterOuterAlt(localContext, 7);
                {
                this.state = 203;
                this.forEach();
                }
                break;
            case 8:
                this.enterOuterAlt(localContext, 8);
                {
                this.state = 204;
                this.while_();
                }
                break;
            case 9:
                this.enterOuterAlt(localContext, 9);
                {
                this.state = 205;
                this.block();
                }
                break;
            case 10:
                this.enterOuterAlt(localContext, 10);
                {
                this.state = 206;
                this.match(GIScriptParser.T__23);
                this.state = 207;
                this.match(GIScriptParser.T__22);
                }
                break;
            case 11:
                this.enterOuterAlt(localContext, 11);
                {
                this.state = 208;
                this.match(GIScriptParser.T__22);
                }
                break;
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public varInit(): VarInitContext {
        let localContext = new VarInitContext(this.context, this.state);
        this.enterRule(localContext, 26, GIScriptParser.RULE_varInit);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 211;
            this.match(GIScriptParser.ID);
            this.state = 214;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 25) {
                {
                this.state = 212;
                this.match(GIScriptParser.T__24);
                this.state = 213;
                this.initializer();
                }
            }

            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public varDef(): VarDefContext {
        let localContext = new VarDefContext(this.context, this.state);
        this.enterRule(localContext, 28, GIScriptParser.RULE_varDef);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 218;
            this.errorHandler.sync(this);
            switch (this.tokenStream.LA(1)) {
            case GIScriptParser.T__1:
            case GIScriptParser.T__6:
            case GIScriptParser.T__7:
            case GIScriptParser.T__8:
            case GIScriptParser.T__9:
            case GIScriptParser.T__10:
            case GIScriptParser.T__11:
            case GIScriptParser.T__12:
            case GIScriptParser.T__18:
            case GIScriptParser.T__19:
                {
                this.state = 216;
                this.type_();
                }
                break;
            case GIScriptParser.T__25:
                {
                this.state = 217;
                this.match(GIScriptParser.T__25);
                }
                break;
            default:
                throw new antlr.NoViableAltException(this);
            }
            this.state = 220;
            this.varInit();
            this.state = 225;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 6) {
                {
                {
                this.state = 221;
                this.match(GIScriptParser.T__5);
                this.state = 222;
                this.varInit();
                }
                }
                this.state = 227;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public return_(): ReturnContext {
        let localContext = new ReturnContext(this.context, this.state);
        this.enterRule(localContext, 30, GIScriptParser.RULE_return);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 228;
            this.match(GIScriptParser.T__26);
            this.state = 230;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if ((((_la) & ~0x1F) === 0 && ((1 << _la) & 1589124) !== 0) || ((((_la - 36)) & ~0x1F) === 0 && ((1 << (_la - 36)) & 7951) !== 0) || ((((_la - 70)) & ~0x1F) === 0 && ((1 << (_la - 70)) & 15) !== 0)) {
                {
                this.state = 229;
                this.expr();
                }
            }

            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public if_(): IfContext {
        let localContext = new IfContext(this.context, this.state);
        this.enterRule(localContext, 32, GIScriptParser.RULE_if);
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 232;
            this.match(GIScriptParser.T__27);
            this.state = 233;
            this.match(GIScriptParser.T__1);
            this.state = 234;
            this.expr();
            this.state = 235;
            this.match(GIScriptParser.T__2);
            this.state = 236;
            localContext._then = this.statement();
            this.state = 239;
            this.errorHandler.sync(this);
            switch (this.interpreter.adaptivePredict(this.tokenStream, 18, this.context) ) {
            case 1:
                {
                this.state = 237;
                this.match(GIScriptParser.T__28);
                this.state = 238;
                localContext._else_ = this.statement();
                }
                break;
            }
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public while_(): WhileContext {
        let localContext = new WhileContext(this.context, this.state);
        this.enterRule(localContext, 34, GIScriptParser.RULE_while);
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 241;
            this.match(GIScriptParser.T__29);
            this.state = 242;
            this.match(GIScriptParser.T__1);
            this.state = 243;
            this.expr();
            this.state = 244;
            this.match(GIScriptParser.T__2);
            this.state = 245;
            this.statement();
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public forInit(): ForInitContext {
        let localContext = new ForInitContext(this.context, this.state);
        this.enterRule(localContext, 36, GIScriptParser.RULE_forInit);
        try {
            this.state = 249;
            this.errorHandler.sync(this);
            switch (this.interpreter.adaptivePredict(this.tokenStream, 19, this.context) ) {
            case 1:
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 247;
                this.varDef();
                }
                break;
            case 2:
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 248;
                this.expr();
                }
                break;
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public for_(): ForContext {
        let localContext = new ForContext(this.context, this.state);
        this.enterRule(localContext, 38, GIScriptParser.RULE_for);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 251;
            this.match(GIScriptParser.T__30);
            this.state = 252;
            this.match(GIScriptParser.T__1);
            this.state = 254;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if ((((_la) & ~0x1F) === 0 && ((1 << _la) & 68697988) !== 0) || ((((_la - 36)) & ~0x1F) === 0 && ((1 << (_la - 36)) & 7951) !== 0) || ((((_la - 70)) & ~0x1F) === 0 && ((1 << (_la - 70)) & 15) !== 0)) {
                {
                this.state = 253;
                this.forInit();
                }
            }

            this.state = 256;
            this.match(GIScriptParser.T__22);
            this.state = 258;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if ((((_la) & ~0x1F) === 0 && ((1 << _la) & 1589124) !== 0) || ((((_la - 36)) & ~0x1F) === 0 && ((1 << (_la - 36)) & 7951) !== 0) || ((((_la - 70)) & ~0x1F) === 0 && ((1 << (_la - 70)) & 15) !== 0)) {
                {
                this.state = 257;
                localContext._cond = this.expr();
                }
            }

            this.state = 260;
            this.match(GIScriptParser.T__22);
            this.state = 262;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if ((((_la) & ~0x1F) === 0 && ((1 << _la) & 1589124) !== 0) || ((((_la - 36)) & ~0x1F) === 0 && ((1 << (_la - 36)) & 7951) !== 0) || ((((_la - 70)) & ~0x1F) === 0 && ((1 << (_la - 70)) & 15) !== 0)) {
                {
                this.state = 261;
                localContext._it = this.expr();
                }
            }

            this.state = 264;
            this.match(GIScriptParser.T__2);
            this.state = 265;
            this.statement();
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public forEach(): ForEachContext {
        let localContext = new ForEachContext(this.context, this.state);
        this.enterRule(localContext, 40, GIScriptParser.RULE_forEach);
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 267;
            this.match(GIScriptParser.T__30);
            this.state = 268;
            this.match(GIScriptParser.T__1);
            this.state = 271;
            this.errorHandler.sync(this);
            switch (this.tokenStream.LA(1)) {
            case GIScriptParser.T__1:
            case GIScriptParser.T__6:
            case GIScriptParser.T__7:
            case GIScriptParser.T__8:
            case GIScriptParser.T__9:
            case GIScriptParser.T__10:
            case GIScriptParser.T__11:
            case GIScriptParser.T__12:
            case GIScriptParser.T__18:
            case GIScriptParser.T__19:
                {
                this.state = 269;
                this.type_();
                }
                break;
            case GIScriptParser.T__25:
                {
                this.state = 270;
                this.match(GIScriptParser.T__25);
                }
                break;
            default:
                throw new antlr.NoViableAltException(this);
            }
            this.state = 273;
            this.match(GIScriptParser.ID);
            this.state = 274;
            this.match(GIScriptParser.T__31);
            this.state = 275;
            this.assignment();
            this.state = 276;
            this.match(GIScriptParser.T__2);
            this.state = 277;
            this.statement();
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public switch_(): SwitchContext {
        let localContext = new SwitchContext(this.context, this.state);
        this.enterRule(localContext, 42, GIScriptParser.RULE_switch);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 279;
            this.match(GIScriptParser.T__32);
            this.state = 280;
            this.match(GIScriptParser.T__1);
            this.state = 281;
            this.expr();
            this.state = 282;
            this.match(GIScriptParser.T__2);
            this.state = 283;
            this.match(GIScriptParser.T__20);
            this.state = 287;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 34) {
                {
                {
                this.state = 284;
                this.case_();
                }
                }
                this.state = 289;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 291;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 35) {
                {
                this.state = 290;
                this.default_();
                }
            }

            this.state = 293;
            this.match(GIScriptParser.T__21);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public case_(): CaseContext {
        let localContext = new CaseContext(this.context, this.state);
        this.enterRule(localContext, 44, GIScriptParser.RULE_case);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 295;
            this.match(GIScriptParser.T__33);
            this.state = 296;
            _la = this.tokenStream.LA(1);
            if(!(_la === 70 || _la === 72)) {
            this.errorHandler.recoverInline(this);
            }
            else {
                this.errorHandler.reportMatch(this);
                this.consume();
            }
            this.state = 297;
            this.match(GIScriptParser.T__31);
            this.state = 301;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while ((((_la) & ~0x1F) === 0 && ((1 << _la) & 3719839620) !== 0) || ((((_la - 33)) & ~0x1F) === 0 && ((1 << (_la - 33)) & 63609) !== 0) || ((((_la - 70)) & ~0x1F) === 0 && ((1 << (_la - 70)) & 15) !== 0)) {
                {
                {
                this.state = 298;
                this.statement();
                }
                }
                this.state = 303;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public default_(): DefaultContext {
        let localContext = new DefaultContext(this.context, this.state);
        this.enterRule(localContext, 46, GIScriptParser.RULE_default);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 304;
            this.match(GIScriptParser.T__34);
            this.state = 305;
            this.match(GIScriptParser.T__31);
            this.state = 309;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while ((((_la) & ~0x1F) === 0 && ((1 << _la) & 3719839620) !== 0) || ((((_la - 33)) & ~0x1F) === 0 && ((1 << (_la - 33)) & 63609) !== 0) || ((((_la - 70)) & ~0x1F) === 0 && ((1 << (_la - 70)) & 15) !== 0)) {
                {
                {
                this.state = 306;
                this.statement();
                }
                }
                this.state = 311;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public initializer(): InitializerContext {
        let localContext = new InitializerContext(this.context, this.state);
        this.enterRule(localContext, 48, GIScriptParser.RULE_initializer);
        try {
            this.state = 314;
            this.errorHandler.sync(this);
            switch (this.tokenStream.LA(1)) {
            case GIScriptParser.T__20:
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 312;
                this.initializerList();
                }
                break;
            case GIScriptParser.T__1:
            case GIScriptParser.T__6:
            case GIScriptParser.T__7:
            case GIScriptParser.T__8:
            case GIScriptParser.T__9:
            case GIScriptParser.T__10:
            case GIScriptParser.T__11:
            case GIScriptParser.T__12:
            case GIScriptParser.T__18:
            case GIScriptParser.T__19:
            case GIScriptParser.T__35:
            case GIScriptParser.T__36:
            case GIScriptParser.T__37:
            case GIScriptParser.T__38:
            case GIScriptParser.T__43:
            case GIScriptParser.T__44:
            case GIScriptParser.T__45:
            case GIScriptParser.T__46:
            case GIScriptParser.T__47:
            case GIScriptParser.INT_DEF:
            case GIScriptParser.FLOAT_DEF:
            case GIScriptParser.STRING_DEF:
            case GIScriptParser.ID:
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 313;
                this.assignment();
                }
                break;
            default:
                throw new antlr.NoViableAltException(this);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public initializerList(): InitializerListContext {
        let localContext = new InitializerListContext(this.context, this.state);
        this.enterRule(localContext, 50, GIScriptParser.RULE_initializerList);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 316;
            this.match(GIScriptParser.T__20);
            this.state = 325;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if ((((_la) & ~0x1F) === 0 && ((1 << _la) & 3686276) !== 0) || ((((_la - 36)) & ~0x1F) === 0 && ((1 << (_la - 36)) & 7951) !== 0) || ((((_la - 70)) & ~0x1F) === 0 && ((1 << (_la - 70)) & 15) !== 0)) {
                {
                this.state = 317;
                this.initializer();
                this.state = 322;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
                while (_la === 6) {
                    {
                    {
                    this.state = 318;
                    this.match(GIScriptParser.T__5);
                    this.state = 319;
                    this.initializer();
                    }
                    }
                    this.state = 324;
                    this.errorHandler.sync(this);
                    _la = this.tokenStream.LA(1);
                }
                }
            }

            this.state = 327;
            this.match(GIScriptParser.T__21);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public primary(): PrimaryContext {
        let localContext = new PrimaryContext(this.context, this.state);
        this.enterRule(localContext, 52, GIScriptParser.RULE_primary);
        let _la: number;
        try {
            this.state = 341;
            this.errorHandler.sync(this);
            switch (this.tokenStream.LA(1)) {
            case GIScriptParser.INT_DEF:
                localContext = new IntegerLiteralContext(localContext);
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 329;
                this.match(GIScriptParser.INT_DEF);
                }
                break;
            case GIScriptParser.FLOAT_DEF:
                localContext = new FloatLiteralContext(localContext);
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 330;
                this.match(GIScriptParser.FLOAT_DEF);
                }
                break;
            case GIScriptParser.STRING_DEF:
                localContext = new StringLiteralContext(localContext);
                this.enterOuterAlt(localContext, 3);
                {
                this.state = 331;
                this.match(GIScriptParser.STRING_DEF);
                }
                break;
            case GIScriptParser.T__35:
            case GIScriptParser.T__36:
            case GIScriptParser.T__37:
            case GIScriptParser.T__38:
                localContext = new KeywordLiteralContext(localContext);
                this.enterOuterAlt(localContext, 4);
                {
                this.state = 332;
                _la = this.tokenStream.LA(1);
                if(!(((((_la - 36)) & ~0x1F) === 0 && ((1 << (_la - 36)) & 15) !== 0))) {
                this.errorHandler.recoverInline(this);
                }
                else {
                    this.errorHandler.reportMatch(this);
                    this.consume();
                }
                }
                break;
            case GIScriptParser.ID:
                localContext = new IdentifierLiteralContext(localContext);
                this.enterOuterAlt(localContext, 5);
                {
                this.state = 333;
                this.match(GIScriptParser.ID);
                }
                break;
            case GIScriptParser.T__1:
                localContext = new ParenExpressionContext(localContext);
                this.enterOuterAlt(localContext, 6);
                {
                this.state = 334;
                this.match(GIScriptParser.T__1);
                this.state = 335;
                this.expr();
                this.state = 336;
                this.match(GIScriptParser.T__2);
                }
                break;
            case GIScriptParser.T__6:
            case GIScriptParser.T__7:
            case GIScriptParser.T__8:
            case GIScriptParser.T__9:
            case GIScriptParser.T__10:
            case GIScriptParser.T__11:
            case GIScriptParser.T__12:
            case GIScriptParser.T__18:
            case GIScriptParser.T__19:
                localContext = new TypeInitializerContext(localContext);
                this.enterOuterAlt(localContext, 7);
                {
                this.state = 338;
                this.singleType();
                this.state = 339;
                this.initializerList();
                }
                break;
            default:
                throw new antlr.NoViableAltException(this);
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public argumentList(): ArgumentListContext {
        let localContext = new ArgumentListContext(this.context, this.state);
        this.enterRule(localContext, 54, GIScriptParser.RULE_argumentList);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 343;
            this.assignment();
            this.state = 348;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 6) {
                {
                {
                this.state = 344;
                this.match(GIScriptParser.T__5);
                this.state = 345;
                this.assignment();
                }
                }
                this.state = 350;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public memberAccess(): MemberAccessContext {
        let localContext = new MemberAccessContext(this.context, this.state);
        this.enterRule(localContext, 56, GIScriptParser.RULE_memberAccess);
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 357;
            this.errorHandler.sync(this);
            switch (this.tokenStream.LA(1)) {
            case GIScriptParser.T__39:
                {
                this.state = 351;
                this.match(GIScriptParser.T__39);
                this.state = 352;
                this.expr();
                this.state = 353;
                this.match(GIScriptParser.T__40);
                }
                break;
            case GIScriptParser.T__41:
                {
                this.state = 355;
                this.match(GIScriptParser.T__41);
                this.state = 356;
                this.match(GIScriptParser.ID);
                }
                break;
            default:
                throw new antlr.NoViableAltException(this);
            }
            this.state = 361;
            this.errorHandler.sync(this);
            switch (this.interpreter.adaptivePredict(this.tokenStream, 34, this.context) ) {
            case 1:
                {
                this.state = 359;
                this.match(GIScriptParser.T__42);
                this.state = 360;
                this.singleType();
                }
                break;
            }
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public functionCall(): FunctionCallContext {
        let localContext = new FunctionCallContext(this.context, this.state);
        this.enterRule(localContext, 58, GIScriptParser.RULE_functionCall);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 363;
            this.match(GIScriptParser.T__1);
            this.state = 365;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if ((((_la) & ~0x1F) === 0 && ((1 << _la) & 1589124) !== 0) || ((((_la - 36)) & ~0x1F) === 0 && ((1 << (_la - 36)) & 7951) !== 0) || ((((_la - 70)) & ~0x1F) === 0 && ((1 << (_la - 70)) & 15) !== 0)) {
                {
                this.state = 364;
                this.argumentList();
                }
            }

            this.state = 367;
            this.match(GIScriptParser.T__2);
            this.state = 370;
            this.errorHandler.sync(this);
            switch (this.interpreter.adaptivePredict(this.tokenStream, 36, this.context) ) {
            case 1:
                {
                this.state = 368;
                this.match(GIScriptParser.T__42);
                this.state = 369;
                this.type_();
                }
                break;
            }
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public increment(): IncrementContext {
        let localContext = new IncrementContext(this.context, this.state);
        this.enterRule(localContext, 60, GIScriptParser.RULE_increment);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 372;
            _la = this.tokenStream.LA(1);
            if(!(_la === 44 || _la === 45)) {
            this.errorHandler.recoverInline(this);
            }
            else {
                this.errorHandler.reportMatch(this);
                this.consume();
            }
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public postfix(): PostfixContext {
        let localContext = new PostfixContext(this.context, this.state);
        this.enterRule(localContext, 62, GIScriptParser.RULE_postfix);
        try {
            let alternative: number;
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 374;
            this.primary();
            this.state = 380;
            this.errorHandler.sync(this);
            alternative = this.interpreter.adaptivePredict(this.tokenStream, 38, this.context);
            while (alternative !== 2 && alternative !== antlr.ATN.INVALID_ALT_NUMBER) {
                if (alternative === 1) {
                    {
                    this.state = 378;
                    this.errorHandler.sync(this);
                    switch (this.tokenStream.LA(1)) {
                    case GIScriptParser.T__39:
                    case GIScriptParser.T__41:
                        {
                        this.state = 375;
                        this.memberAccess();
                        }
                        break;
                    case GIScriptParser.T__1:
                        {
                        this.state = 376;
                        this.functionCall();
                        }
                        break;
                    case GIScriptParser.T__43:
                    case GIScriptParser.T__44:
                        {
                        this.state = 377;
                        this.increment();
                        }
                        break;
                    default:
                        throw new antlr.NoViableAltException(this);
                    }
                    }
                }
                this.state = 382;
                this.errorHandler.sync(this);
                alternative = this.interpreter.adaptivePredict(this.tokenStream, 38, this.context);
            }
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public cast(): CastContext {
        let localContext = new CastContext(this.context, this.state);
        this.enterRule(localContext, 64, GIScriptParser.RULE_cast);
        try {
            this.state = 389;
            this.errorHandler.sync(this);
            switch (this.interpreter.adaptivePredict(this.tokenStream, 39, this.context) ) {
            case 1:
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 383;
                this.match(GIScriptParser.T__1);
                this.state = 384;
                this.singleType();
                this.state = 385;
                this.match(GIScriptParser.T__2);
                this.state = 386;
                this.cast();
                }
                break;
            case 2:
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 388;
                this.unary();
                }
                break;
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public unary(): UnaryContext {
        let localContext = new UnaryContext(this.context, this.state);
        this.enterRule(localContext, 66, GIScriptParser.RULE_unary);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 394;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 44 || _la === 45) {
                {
                {
                this.state = 391;
                this.increment();
                }
                }
                this.state = 396;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            this.state = 401;
            this.errorHandler.sync(this);
            switch (this.interpreter.adaptivePredict(this.tokenStream, 41, this.context) ) {
            case 1:
                {
                this.state = 397;
                this.postfix();
                }
                break;
            case 2:
                {
                this.state = 398;
                localContext._op = this.tokenStream.LT(1);
                _la = this.tokenStream.LA(1);
                if(!(((((_la - 46)) & ~0x1F) === 0 && ((1 << (_la - 46)) & 7) !== 0))) {
                    localContext._op = this.errorHandler.recoverInline(this);
                }
                else {
                    this.errorHandler.reportMatch(this);
                    this.consume();
                }
                this.state = 399;
                this.cast();
                }
                break;
            case 3:
                {
                this.state = 400;
                this.primary();
                }
                break;
            }
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }

    public multiplicative(): MultiplicativeContext;
    public multiplicative(_p: number): MultiplicativeContext;
    public multiplicative(_p?: number): MultiplicativeContext {
        if (_p === undefined) {
            _p = 0;
        }

        let parentContext = this.context;
        let parentState = this.state;
        let localContext = new MultiplicativeContext(this.context, parentState);
        let previousContext = localContext;
        let _startState = 68;
        this.enterRecursionRule(localContext, 68, GIScriptParser.RULE_multiplicative, _p);
        let _la: number;
        try {
            let alternative: number;
            this.enterOuterAlt(localContext, 1);
            {
            {
            this.state = 404;
            this.cast();
            }
            this.context!.stop = this.tokenStream.LT(-1);
            this.state = 411;
            this.errorHandler.sync(this);
            alternative = this.interpreter.adaptivePredict(this.tokenStream, 42, this.context);
            while (alternative !== 2 && alternative !== antlr.ATN.INVALID_ALT_NUMBER) {
                if (alternative === 1) {
                    if (this.parseListeners != null) {
                        this.triggerExitRuleEvent();
                    }
                    previousContext = localContext;
                    {
                    {
                    localContext = new MultiplicativeContext(parentContext, parentState);
                    this.pushNewRecursionContext(localContext, _startState, GIScriptParser.RULE_multiplicative);
                    this.state = 406;
                    if (!(this.precpred(this.context, 2))) {
                        throw this.createFailedPredicateException("this.precpred(this.context, 2)");
                    }
                    this.state = 407;
                    localContext._op = this.tokenStream.LT(1);
                    _la = this.tokenStream.LA(1);
                    if(!(((((_la - 49)) & ~0x1F) === 0 && ((1 << (_la - 49)) & 7) !== 0))) {
                        localContext._op = this.errorHandler.recoverInline(this);
                    }
                    else {
                        this.errorHandler.reportMatch(this);
                        this.consume();
                    }
                    this.state = 408;
                    this.cast();
                    }
                    }
                }
                this.state = 413;
                this.errorHandler.sync(this);
                alternative = this.interpreter.adaptivePredict(this.tokenStream, 42, this.context);
            }
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.unrollRecursionContexts(parentContext);
        }
        return localContext;
    }

    public additive(): AdditiveContext;
    public additive(_p: number): AdditiveContext;
    public additive(_p?: number): AdditiveContext {
        if (_p === undefined) {
            _p = 0;
        }

        let parentContext = this.context;
        let parentState = this.state;
        let localContext = new AdditiveContext(this.context, parentState);
        let previousContext = localContext;
        let _startState = 70;
        this.enterRecursionRule(localContext, 70, GIScriptParser.RULE_additive, _p);
        let _la: number;
        try {
            let alternative: number;
            this.enterOuterAlt(localContext, 1);
            {
            {
            this.state = 415;
            this.multiplicative(0);
            }
            this.context!.stop = this.tokenStream.LT(-1);
            this.state = 422;
            this.errorHandler.sync(this);
            alternative = this.interpreter.adaptivePredict(this.tokenStream, 43, this.context);
            while (alternative !== 2 && alternative !== antlr.ATN.INVALID_ALT_NUMBER) {
                if (alternative === 1) {
                    if (this.parseListeners != null) {
                        this.triggerExitRuleEvent();
                    }
                    previousContext = localContext;
                    {
                    {
                    localContext = new AdditiveContext(parentContext, parentState);
                    this.pushNewRecursionContext(localContext, _startState, GIScriptParser.RULE_additive);
                    this.state = 417;
                    if (!(this.precpred(this.context, 2))) {
                        throw this.createFailedPredicateException("this.precpred(this.context, 2)");
                    }
                    this.state = 418;
                    localContext._op = this.tokenStream.LT(1);
                    _la = this.tokenStream.LA(1);
                    if(!(_la === 46 || _la === 52)) {
                        localContext._op = this.errorHandler.recoverInline(this);
                    }
                    else {
                        this.errorHandler.reportMatch(this);
                        this.consume();
                    }
                    this.state = 419;
                    this.multiplicative(0);
                    }
                    }
                }
                this.state = 424;
                this.errorHandler.sync(this);
                alternative = this.interpreter.adaptivePredict(this.tokenStream, 43, this.context);
            }
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.unrollRecursionContexts(parentContext);
        }
        return localContext;
    }

    public shift(): ShiftContext;
    public shift(_p: number): ShiftContext;
    public shift(_p?: number): ShiftContext {
        if (_p === undefined) {
            _p = 0;
        }

        let parentContext = this.context;
        let parentState = this.state;
        let localContext = new ShiftContext(this.context, parentState);
        let previousContext = localContext;
        let _startState = 72;
        this.enterRecursionRule(localContext, 72, GIScriptParser.RULE_shift, _p);
        let _la: number;
        try {
            let alternative: number;
            this.enterOuterAlt(localContext, 1);
            {
            {
            this.state = 426;
            this.additive(0);
            }
            this.context!.stop = this.tokenStream.LT(-1);
            this.state = 433;
            this.errorHandler.sync(this);
            alternative = this.interpreter.adaptivePredict(this.tokenStream, 44, this.context);
            while (alternative !== 2 && alternative !== antlr.ATN.INVALID_ALT_NUMBER) {
                if (alternative === 1) {
                    if (this.parseListeners != null) {
                        this.triggerExitRuleEvent();
                    }
                    previousContext = localContext;
                    {
                    {
                    localContext = new ShiftContext(parentContext, parentState);
                    this.pushNewRecursionContext(localContext, _startState, GIScriptParser.RULE_shift);
                    this.state = 428;
                    if (!(this.precpred(this.context, 2))) {
                        throw this.createFailedPredicateException("this.precpred(this.context, 2)");
                    }
                    this.state = 429;
                    localContext._op = this.tokenStream.LT(1);
                    _la = this.tokenStream.LA(1);
                    if(!(((((_la - 53)) & ~0x1F) === 0 && ((1 << (_la - 53)) & 7) !== 0))) {
                        localContext._op = this.errorHandler.recoverInline(this);
                    }
                    else {
                        this.errorHandler.reportMatch(this);
                        this.consume();
                    }
                    this.state = 430;
                    this.additive(0);
                    }
                    }
                }
                this.state = 435;
                this.errorHandler.sync(this);
                alternative = this.interpreter.adaptivePredict(this.tokenStream, 44, this.context);
            }
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.unrollRecursionContexts(parentContext);
        }
        return localContext;
    }

    public relational(): RelationalContext;
    public relational(_p: number): RelationalContext;
    public relational(_p?: number): RelationalContext {
        if (_p === undefined) {
            _p = 0;
        }

        let parentContext = this.context;
        let parentState = this.state;
        let localContext = new RelationalContext(this.context, parentState);
        let previousContext = localContext;
        let _startState = 74;
        this.enterRecursionRule(localContext, 74, GIScriptParser.RULE_relational, _p);
        let _la: number;
        try {
            let alternative: number;
            this.enterOuterAlt(localContext, 1);
            {
            {
            this.state = 437;
            this.shift(0);
            }
            this.context!.stop = this.tokenStream.LT(-1);
            this.state = 444;
            this.errorHandler.sync(this);
            alternative = this.interpreter.adaptivePredict(this.tokenStream, 45, this.context);
            while (alternative !== 2 && alternative !== antlr.ATN.INVALID_ALT_NUMBER) {
                if (alternative === 1) {
                    if (this.parseListeners != null) {
                        this.triggerExitRuleEvent();
                    }
                    previousContext = localContext;
                    {
                    {
                    localContext = new RelationalContext(parentContext, parentState);
                    this.pushNewRecursionContext(localContext, _startState, GIScriptParser.RULE_relational);
                    this.state = 439;
                    if (!(this.precpred(this.context, 2))) {
                        throw this.createFailedPredicateException("this.precpred(this.context, 2)");
                    }
                    this.state = 440;
                    localContext._op = this.tokenStream.LT(1);
                    _la = this.tokenStream.LA(1);
                    if(!(_la === 14 || _la === 18 || _la === 56 || _la === 57)) {
                        localContext._op = this.errorHandler.recoverInline(this);
                    }
                    else {
                        this.errorHandler.reportMatch(this);
                        this.consume();
                    }
                    this.state = 441;
                    this.shift(0);
                    }
                    }
                }
                this.state = 446;
                this.errorHandler.sync(this);
                alternative = this.interpreter.adaptivePredict(this.tokenStream, 45, this.context);
            }
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.unrollRecursionContexts(parentContext);
        }
        return localContext;
    }

    public equality(): EqualityContext;
    public equality(_p: number): EqualityContext;
    public equality(_p?: number): EqualityContext {
        if (_p === undefined) {
            _p = 0;
        }

        let parentContext = this.context;
        let parentState = this.state;
        let localContext = new EqualityContext(this.context, parentState);
        let previousContext = localContext;
        let _startState = 76;
        this.enterRecursionRule(localContext, 76, GIScriptParser.RULE_equality, _p);
        let _la: number;
        try {
            let alternative: number;
            this.enterOuterAlt(localContext, 1);
            {
            {
            this.state = 448;
            this.relational(0);
            }
            this.context!.stop = this.tokenStream.LT(-1);
            this.state = 455;
            this.errorHandler.sync(this);
            alternative = this.interpreter.adaptivePredict(this.tokenStream, 46, this.context);
            while (alternative !== 2 && alternative !== antlr.ATN.INVALID_ALT_NUMBER) {
                if (alternative === 1) {
                    if (this.parseListeners != null) {
                        this.triggerExitRuleEvent();
                    }
                    previousContext = localContext;
                    {
                    {
                    localContext = new EqualityContext(parentContext, parentState);
                    this.pushNewRecursionContext(localContext, _startState, GIScriptParser.RULE_equality);
                    this.state = 450;
                    if (!(this.precpred(this.context, 2))) {
                        throw this.createFailedPredicateException("this.precpred(this.context, 2)");
                    }
                    this.state = 451;
                    localContext._op = this.tokenStream.LT(1);
                    _la = this.tokenStream.LA(1);
                    if(!(_la === 58 || _la === 59)) {
                        localContext._op = this.errorHandler.recoverInline(this);
                    }
                    else {
                        this.errorHandler.reportMatch(this);
                        this.consume();
                    }
                    this.state = 452;
                    this.relational(0);
                    }
                    }
                }
                this.state = 457;
                this.errorHandler.sync(this);
                alternative = this.interpreter.adaptivePredict(this.tokenStream, 46, this.context);
            }
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.unrollRecursionContexts(parentContext);
        }
        return localContext;
    }

    public and(): AndContext;
    public and(_p: number): AndContext;
    public and(_p?: number): AndContext {
        if (_p === undefined) {
            _p = 0;
        }

        let parentContext = this.context;
        let parentState = this.state;
        let localContext = new AndContext(this.context, parentState);
        let previousContext = localContext;
        let _startState = 78;
        this.enterRecursionRule(localContext, 78, GIScriptParser.RULE_and, _p);
        try {
            let alternative: number;
            this.enterOuterAlt(localContext, 1);
            {
            {
            this.state = 459;
            this.equality(0);
            }
            this.context!.stop = this.tokenStream.LT(-1);
            this.state = 466;
            this.errorHandler.sync(this);
            alternative = this.interpreter.adaptivePredict(this.tokenStream, 47, this.context);
            while (alternative !== 2 && alternative !== antlr.ATN.INVALID_ALT_NUMBER) {
                if (alternative === 1) {
                    if (this.parseListeners != null) {
                        this.triggerExitRuleEvent();
                    }
                    previousContext = localContext;
                    {
                    {
                    localContext = new AndContext(parentContext, parentState);
                    this.pushNewRecursionContext(localContext, _startState, GIScriptParser.RULE_and);
                    this.state = 461;
                    if (!(this.precpred(this.context, 2))) {
                        throw this.createFailedPredicateException("this.precpred(this.context, 2)");
                    }
                    this.state = 462;
                    this.match(GIScriptParser.T__59);
                    this.state = 463;
                    this.equality(0);
                    }
                    }
                }
                this.state = 468;
                this.errorHandler.sync(this);
                alternative = this.interpreter.adaptivePredict(this.tokenStream, 47, this.context);
            }
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.unrollRecursionContexts(parentContext);
        }
        return localContext;
    }

    public xor(): XorContext;
    public xor(_p: number): XorContext;
    public xor(_p?: number): XorContext {
        if (_p === undefined) {
            _p = 0;
        }

        let parentContext = this.context;
        let parentState = this.state;
        let localContext = new XorContext(this.context, parentState);
        let previousContext = localContext;
        let _startState = 80;
        this.enterRecursionRule(localContext, 80, GIScriptParser.RULE_xor, _p);
        try {
            let alternative: number;
            this.enterOuterAlt(localContext, 1);
            {
            {
            this.state = 470;
            this.and(0);
            }
            this.context!.stop = this.tokenStream.LT(-1);
            this.state = 477;
            this.errorHandler.sync(this);
            alternative = this.interpreter.adaptivePredict(this.tokenStream, 48, this.context);
            while (alternative !== 2 && alternative !== antlr.ATN.INVALID_ALT_NUMBER) {
                if (alternative === 1) {
                    if (this.parseListeners != null) {
                        this.triggerExitRuleEvent();
                    }
                    previousContext = localContext;
                    {
                    {
                    localContext = new XorContext(parentContext, parentState);
                    this.pushNewRecursionContext(localContext, _startState, GIScriptParser.RULE_xor);
                    this.state = 472;
                    if (!(this.precpred(this.context, 2))) {
                        throw this.createFailedPredicateException("this.precpred(this.context, 2)");
                    }
                    this.state = 473;
                    this.match(GIScriptParser.T__60);
                    this.state = 474;
                    this.and(0);
                    }
                    }
                }
                this.state = 479;
                this.errorHandler.sync(this);
                alternative = this.interpreter.adaptivePredict(this.tokenStream, 48, this.context);
            }
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.unrollRecursionContexts(parentContext);
        }
        return localContext;
    }

    public or(): OrContext;
    public or(_p: number): OrContext;
    public or(_p?: number): OrContext {
        if (_p === undefined) {
            _p = 0;
        }

        let parentContext = this.context;
        let parentState = this.state;
        let localContext = new OrContext(this.context, parentState);
        let previousContext = localContext;
        let _startState = 82;
        this.enterRecursionRule(localContext, 82, GIScriptParser.RULE_or, _p);
        try {
            let alternative: number;
            this.enterOuterAlt(localContext, 1);
            {
            {
            this.state = 481;
            this.xor(0);
            }
            this.context!.stop = this.tokenStream.LT(-1);
            this.state = 488;
            this.errorHandler.sync(this);
            alternative = this.interpreter.adaptivePredict(this.tokenStream, 49, this.context);
            while (alternative !== 2 && alternative !== antlr.ATN.INVALID_ALT_NUMBER) {
                if (alternative === 1) {
                    if (this.parseListeners != null) {
                        this.triggerExitRuleEvent();
                    }
                    previousContext = localContext;
                    {
                    {
                    localContext = new OrContext(parentContext, parentState);
                    this.pushNewRecursionContext(localContext, _startState, GIScriptParser.RULE_or);
                    this.state = 483;
                    if (!(this.precpred(this.context, 2))) {
                        throw this.createFailedPredicateException("this.precpred(this.context, 2)");
                    }
                    this.state = 484;
                    this.match(GIScriptParser.T__61);
                    this.state = 485;
                    this.xor(0);
                    }
                    }
                }
                this.state = 490;
                this.errorHandler.sync(this);
                alternative = this.interpreter.adaptivePredict(this.tokenStream, 49, this.context);
            }
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.unrollRecursionContexts(parentContext);
        }
        return localContext;
    }

    public logicalAnd(): LogicalAndContext;
    public logicalAnd(_p: number): LogicalAndContext;
    public logicalAnd(_p?: number): LogicalAndContext {
        if (_p === undefined) {
            _p = 0;
        }

        let parentContext = this.context;
        let parentState = this.state;
        let localContext = new LogicalAndContext(this.context, parentState);
        let previousContext = localContext;
        let _startState = 84;
        this.enterRecursionRule(localContext, 84, GIScriptParser.RULE_logicalAnd, _p);
        try {
            let alternative: number;
            this.enterOuterAlt(localContext, 1);
            {
            {
            this.state = 492;
            this.or(0);
            }
            this.context!.stop = this.tokenStream.LT(-1);
            this.state = 499;
            this.errorHandler.sync(this);
            alternative = this.interpreter.adaptivePredict(this.tokenStream, 50, this.context);
            while (alternative !== 2 && alternative !== antlr.ATN.INVALID_ALT_NUMBER) {
                if (alternative === 1) {
                    if (this.parseListeners != null) {
                        this.triggerExitRuleEvent();
                    }
                    previousContext = localContext;
                    {
                    {
                    localContext = new LogicalAndContext(parentContext, parentState);
                    this.pushNewRecursionContext(localContext, _startState, GIScriptParser.RULE_logicalAnd);
                    this.state = 494;
                    if (!(this.precpred(this.context, 2))) {
                        throw this.createFailedPredicateException("this.precpred(this.context, 2)");
                    }
                    this.state = 495;
                    this.match(GIScriptParser.T__62);
                    this.state = 496;
                    this.or(0);
                    }
                    }
                }
                this.state = 501;
                this.errorHandler.sync(this);
                alternative = this.interpreter.adaptivePredict(this.tokenStream, 50, this.context);
            }
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.unrollRecursionContexts(parentContext);
        }
        return localContext;
    }

    public logicalOr(): LogicalOrContext;
    public logicalOr(_p: number): LogicalOrContext;
    public logicalOr(_p?: number): LogicalOrContext {
        if (_p === undefined) {
            _p = 0;
        }

        let parentContext = this.context;
        let parentState = this.state;
        let localContext = new LogicalOrContext(this.context, parentState);
        let previousContext = localContext;
        let _startState = 86;
        this.enterRecursionRule(localContext, 86, GIScriptParser.RULE_logicalOr, _p);
        try {
            let alternative: number;
            this.enterOuterAlt(localContext, 1);
            {
            {
            this.state = 503;
            this.logicalAnd(0);
            }
            this.context!.stop = this.tokenStream.LT(-1);
            this.state = 510;
            this.errorHandler.sync(this);
            alternative = this.interpreter.adaptivePredict(this.tokenStream, 51, this.context);
            while (alternative !== 2 && alternative !== antlr.ATN.INVALID_ALT_NUMBER) {
                if (alternative === 1) {
                    if (this.parseListeners != null) {
                        this.triggerExitRuleEvent();
                    }
                    previousContext = localContext;
                    {
                    {
                    localContext = new LogicalOrContext(parentContext, parentState);
                    this.pushNewRecursionContext(localContext, _startState, GIScriptParser.RULE_logicalOr);
                    this.state = 505;
                    if (!(this.precpred(this.context, 2))) {
                        throw this.createFailedPredicateException("this.precpred(this.context, 2)");
                    }
                    this.state = 506;
                    this.match(GIScriptParser.T__63);
                    this.state = 507;
                    this.logicalAnd(0);
                    }
                    }
                }
                this.state = 512;
                this.errorHandler.sync(this);
                alternative = this.interpreter.adaptivePredict(this.tokenStream, 51, this.context);
            }
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.unrollRecursionContexts(parentContext);
        }
        return localContext;
    }
    public conditional(): ConditionalContext {
        let localContext = new ConditionalContext(this.context, this.state);
        this.enterRule(localContext, 88, GIScriptParser.RULE_conditional);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 513;
            this.logicalOr(0);
            this.state = 519;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            if (_la === 65) {
                {
                this.state = 514;
                this.match(GIScriptParser.T__64);
                this.state = 515;
                this.expr();
                this.state = 516;
                this.match(GIScriptParser.T__31);
                this.state = 517;
                this.conditional();
                }
            }

            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public assignment(): AssignmentContext {
        let localContext = new AssignmentContext(this.context, this.state);
        this.enterRule(localContext, 90, GIScriptParser.RULE_assignment);
        let _la: number;
        try {
            this.state = 526;
            this.errorHandler.sync(this);
            switch (this.interpreter.adaptivePredict(this.tokenStream, 53, this.context) ) {
            case 1:
                this.enterOuterAlt(localContext, 1);
                {
                this.state = 521;
                this.conditional();
                }
                break;
            case 2:
                this.enterOuterAlt(localContext, 2);
                {
                this.state = 522;
                this.unary();
                this.state = 523;
                localContext._op = this.tokenStream.LT(1);
                _la = this.tokenStream.LA(1);
                if(!(_la === 25 || ((((_la - 66)) & ~0x1F) === 0 && ((1 << (_la - 66)) & 15) !== 0))) {
                    localContext._op = this.errorHandler.recoverInline(this);
                }
                else {
                    this.errorHandler.reportMatch(this);
                    this.consume();
                }
                this.state = 524;
                this.initializer();
                }
                break;
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }
    public expr(): ExprContext {
        let localContext = new ExprContext(this.context, this.state);
        this.enterRule(localContext, 92, GIScriptParser.RULE_expr);
        let _la: number;
        try {
            this.enterOuterAlt(localContext, 1);
            {
            this.state = 528;
            this.assignment();
            this.state = 533;
            this.errorHandler.sync(this);
            _la = this.tokenStream.LA(1);
            while (_la === 6) {
                {
                {
                this.state = 529;
                this.match(GIScriptParser.T__5);
                this.state = 530;
                this.assignment();
                }
                }
                this.state = 535;
                this.errorHandler.sync(this);
                _la = this.tokenStream.LA(1);
            }
            }
        }
        catch (re) {
            if (re instanceof antlr.RecognitionException) {
                this.errorHandler.reportError(this, re);
                this.errorHandler.recover(this, re);
            } else {
                throw re;
            }
        }
        finally {
            this.exitRule();
        }
        return localContext;
    }

    public override sempred(localContext: antlr.ParserRuleContext | null, ruleIndex: number, predIndex: number): boolean {
        switch (ruleIndex) {
        case 34:
            return this.multiplicative_sempred(localContext as MultiplicativeContext, predIndex);
        case 35:
            return this.additive_sempred(localContext as AdditiveContext, predIndex);
        case 36:
            return this.shift_sempred(localContext as ShiftContext, predIndex);
        case 37:
            return this.relational_sempred(localContext as RelationalContext, predIndex);
        case 38:
            return this.equality_sempred(localContext as EqualityContext, predIndex);
        case 39:
            return this.and_sempred(localContext as AndContext, predIndex);
        case 40:
            return this.xor_sempred(localContext as XorContext, predIndex);
        case 41:
            return this.or_sempred(localContext as OrContext, predIndex);
        case 42:
            return this.logicalAnd_sempred(localContext as LogicalAndContext, predIndex);
        case 43:
            return this.logicalOr_sempred(localContext as LogicalOrContext, predIndex);
        }
        return true;
    }
    private multiplicative_sempred(localContext: MultiplicativeContext | null, predIndex: number): boolean {
        switch (predIndex) {
        case 0:
            return this.precpred(this.context, 2);
        }
        return true;
    }
    private additive_sempred(localContext: AdditiveContext | null, predIndex: number): boolean {
        switch (predIndex) {
        case 1:
            return this.precpred(this.context, 2);
        }
        return true;
    }
    private shift_sempred(localContext: ShiftContext | null, predIndex: number): boolean {
        switch (predIndex) {
        case 2:
            return this.precpred(this.context, 2);
        }
        return true;
    }
    private relational_sempred(localContext: RelationalContext | null, predIndex: number): boolean {
        switch (predIndex) {
        case 3:
            return this.precpred(this.context, 2);
        }
        return true;
    }
    private equality_sempred(localContext: EqualityContext | null, predIndex: number): boolean {
        switch (predIndex) {
        case 4:
            return this.precpred(this.context, 2);
        }
        return true;
    }
    private and_sempred(localContext: AndContext | null, predIndex: number): boolean {
        switch (predIndex) {
        case 5:
            return this.precpred(this.context, 2);
        }
        return true;
    }
    private xor_sempred(localContext: XorContext | null, predIndex: number): boolean {
        switch (predIndex) {
        case 6:
            return this.precpred(this.context, 2);
        }
        return true;
    }
    private or_sempred(localContext: OrContext | null, predIndex: number): boolean {
        switch (predIndex) {
        case 7:
            return this.precpred(this.context, 2);
        }
        return true;
    }
    private logicalAnd_sempred(localContext: LogicalAndContext | null, predIndex: number): boolean {
        switch (predIndex) {
        case 8:
            return this.precpred(this.context, 2);
        }
        return true;
    }
    private logicalOr_sempred(localContext: LogicalOrContext | null, predIndex: number): boolean {
        switch (predIndex) {
        case 9:
            return this.precpred(this.context, 2);
        }
        return true;
    }

    public static readonly _serializedATN: number[] = [
        4,1,76,537,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,4,7,4,2,5,7,5,2,6,7,
        6,2,7,7,7,2,8,7,8,2,9,7,9,2,10,7,10,2,11,7,11,2,12,7,12,2,13,7,13,
        2,14,7,14,2,15,7,15,2,16,7,16,2,17,7,17,2,18,7,18,2,19,7,19,2,20,
        7,20,2,21,7,21,2,22,7,22,2,23,7,23,2,24,7,24,2,25,7,25,2,26,7,26,
        2,27,7,27,2,28,7,28,2,29,7,29,2,30,7,30,2,31,7,31,2,32,7,32,2,33,
        7,33,2,34,7,34,2,35,7,35,2,36,7,36,2,37,7,37,2,38,7,38,2,39,7,39,
        2,40,7,40,2,41,7,41,2,42,7,42,2,43,7,43,2,44,7,44,2,45,7,45,2,46,
        7,46,1,0,1,0,5,0,97,8,0,10,0,12,0,100,9,0,1,1,1,1,1,1,1,1,3,1,106,
        8,1,1,1,1,1,1,1,1,2,1,2,3,2,113,8,2,1,2,1,2,1,2,3,2,118,8,2,1,2,
        1,2,1,3,3,3,123,8,3,1,3,1,3,1,3,1,4,1,4,1,4,5,4,131,8,4,10,4,12,
        4,134,9,4,1,5,1,5,1,5,1,6,1,6,1,6,1,6,1,6,1,6,1,6,1,6,1,6,1,6,3,
        6,149,8,6,1,7,1,7,1,7,1,7,1,7,1,7,1,7,1,7,1,7,1,7,1,7,1,7,3,7,163,
        8,7,1,8,1,8,3,8,167,8,8,1,9,1,9,1,9,1,9,4,9,173,8,9,11,9,12,9,174,
        1,9,1,9,1,10,1,10,3,10,181,8,10,1,11,1,11,5,11,185,8,11,10,11,12,
        11,188,9,11,1,11,1,11,1,12,1,12,1,12,1,12,1,12,1,12,1,12,1,12,1,
        12,1,12,1,12,1,12,1,12,1,12,1,12,1,12,1,12,1,12,3,12,210,8,12,1,
        13,1,13,1,13,3,13,215,8,13,1,14,1,14,3,14,219,8,14,1,14,1,14,1,14,
        5,14,224,8,14,10,14,12,14,227,9,14,1,15,1,15,3,15,231,8,15,1,16,
        1,16,1,16,1,16,1,16,1,16,1,16,3,16,240,8,16,1,17,1,17,1,17,1,17,
        1,17,1,17,1,18,1,18,3,18,250,8,18,1,19,1,19,1,19,3,19,255,8,19,1,
        19,1,19,3,19,259,8,19,1,19,1,19,3,19,263,8,19,1,19,1,19,1,19,1,20,
        1,20,1,20,1,20,3,20,272,8,20,1,20,1,20,1,20,1,20,1,20,1,20,1,21,
        1,21,1,21,1,21,1,21,1,21,5,21,286,8,21,10,21,12,21,289,9,21,1,21,
        3,21,292,8,21,1,21,1,21,1,22,1,22,1,22,1,22,5,22,300,8,22,10,22,
        12,22,303,9,22,1,23,1,23,1,23,5,23,308,8,23,10,23,12,23,311,9,23,
        1,24,1,24,3,24,315,8,24,1,25,1,25,1,25,1,25,5,25,321,8,25,10,25,
        12,25,324,9,25,3,25,326,8,25,1,25,1,25,1,26,1,26,1,26,1,26,1,26,
        1,26,1,26,1,26,1,26,1,26,1,26,1,26,3,26,342,8,26,1,27,1,27,1,27,
        5,27,347,8,27,10,27,12,27,350,9,27,1,28,1,28,1,28,1,28,1,28,1,28,
        3,28,358,8,28,1,28,1,28,3,28,362,8,28,1,29,1,29,3,29,366,8,29,1,
        29,1,29,1,29,3,29,371,8,29,1,30,1,30,1,31,1,31,1,31,1,31,5,31,379,
        8,31,10,31,12,31,382,9,31,1,32,1,32,1,32,1,32,1,32,1,32,3,32,390,
        8,32,1,33,5,33,393,8,33,10,33,12,33,396,9,33,1,33,1,33,1,33,1,33,
        3,33,402,8,33,1,34,1,34,1,34,1,34,1,34,1,34,5,34,410,8,34,10,34,
        12,34,413,9,34,1,35,1,35,1,35,1,35,1,35,1,35,5,35,421,8,35,10,35,
        12,35,424,9,35,1,36,1,36,1,36,1,36,1,36,1,36,5,36,432,8,36,10,36,
        12,36,435,9,36,1,37,1,37,1,37,1,37,1,37,1,37,5,37,443,8,37,10,37,
        12,37,446,9,37,1,38,1,38,1,38,1,38,1,38,1,38,5,38,454,8,38,10,38,
        12,38,457,9,38,1,39,1,39,1,39,1,39,1,39,1,39,5,39,465,8,39,10,39,
        12,39,468,9,39,1,40,1,40,1,40,1,40,1,40,1,40,5,40,476,8,40,10,40,
        12,40,479,9,40,1,41,1,41,1,41,1,41,1,41,1,41,5,41,487,8,41,10,41,
        12,41,490,9,41,1,42,1,42,1,42,1,42,1,42,1,42,5,42,498,8,42,10,42,
        12,42,501,9,42,1,43,1,43,1,43,1,43,1,43,1,43,5,43,509,8,43,10,43,
        12,43,512,9,43,1,44,1,44,1,44,1,44,1,44,1,44,3,44,520,8,44,1,45,
        1,45,1,45,1,45,1,45,3,45,527,8,45,1,46,1,46,1,46,5,46,532,8,46,10,
        46,12,46,535,9,46,1,46,0,10,68,70,72,74,76,78,80,82,84,86,47,0,2,
        4,6,8,10,12,14,16,18,20,22,24,26,28,30,32,34,36,38,40,42,44,46,48,
        50,52,54,56,58,60,62,64,66,68,70,72,74,76,78,80,82,84,86,88,90,92,
        0,11,2,0,11,11,15,17,2,0,70,70,72,72,1,0,36,39,1,0,44,45,1,0,46,
        48,1,0,49,51,2,0,46,46,52,52,1,0,53,55,3,0,14,14,18,18,56,57,1,0,
        58,59,2,0,25,25,66,69,565,0,98,1,0,0,0,2,101,1,0,0,0,4,112,1,0,0,
        0,6,122,1,0,0,0,8,127,1,0,0,0,10,135,1,0,0,0,12,148,1,0,0,0,14,162,
        1,0,0,0,16,166,1,0,0,0,18,168,1,0,0,0,20,180,1,0,0,0,22,182,1,0,
        0,0,24,209,1,0,0,0,26,211,1,0,0,0,28,218,1,0,0,0,30,228,1,0,0,0,
        32,232,1,0,0,0,34,241,1,0,0,0,36,249,1,0,0,0,38,251,1,0,0,0,40,267,
        1,0,0,0,42,279,1,0,0,0,44,295,1,0,0,0,46,304,1,0,0,0,48,314,1,0,
        0,0,50,316,1,0,0,0,52,341,1,0,0,0,54,343,1,0,0,0,56,357,1,0,0,0,
        58,363,1,0,0,0,60,372,1,0,0,0,62,374,1,0,0,0,64,389,1,0,0,0,66,394,
        1,0,0,0,68,403,1,0,0,0,70,414,1,0,0,0,72,425,1,0,0,0,74,436,1,0,
        0,0,76,447,1,0,0,0,78,458,1,0,0,0,80,469,1,0,0,0,82,480,1,0,0,0,
        84,491,1,0,0,0,86,502,1,0,0,0,88,513,1,0,0,0,90,526,1,0,0,0,92,528,
        1,0,0,0,94,97,3,2,1,0,95,97,3,6,3,0,96,94,1,0,0,0,96,95,1,0,0,0,
        97,100,1,0,0,0,98,96,1,0,0,0,98,99,1,0,0,0,99,1,1,0,0,0,100,98,1,
        0,0,0,101,102,5,1,0,0,102,103,5,73,0,0,103,105,5,2,0,0,104,106,3,
        8,4,0,105,104,1,0,0,0,105,106,1,0,0,0,106,107,1,0,0,0,107,108,5,
        3,0,0,108,109,3,22,11,0,109,3,1,0,0,0,110,113,5,4,0,0,111,113,3,
        20,10,0,112,110,1,0,0,0,112,111,1,0,0,0,113,114,1,0,0,0,114,115,
        5,73,0,0,115,117,5,2,0,0,116,118,3,8,4,0,117,116,1,0,0,0,117,118,
        1,0,0,0,118,119,1,0,0,0,119,120,5,3,0,0,120,5,1,0,0,0,121,123,5,
        5,0,0,122,121,1,0,0,0,122,123,1,0,0,0,123,124,1,0,0,0,124,125,3,
        4,2,0,125,126,3,22,11,0,126,7,1,0,0,0,127,132,3,10,5,0,128,129,5,
        6,0,0,129,131,3,10,5,0,130,128,1,0,0,0,131,134,1,0,0,0,132,130,1,
        0,0,0,132,133,1,0,0,0,133,9,1,0,0,0,134,132,1,0,0,0,135,136,3,20,
        10,0,136,137,5,73,0,0,137,11,1,0,0,0,138,149,5,7,0,0,139,149,5,8,
        0,0,140,149,5,9,0,0,141,149,5,10,0,0,142,149,5,11,0,0,143,149,5,
        12,0,0,144,145,5,13,0,0,145,146,5,14,0,0,146,147,7,0,0,0,147,149,
        5,18,0,0,148,138,1,0,0,0,148,139,1,0,0,0,148,140,1,0,0,0,148,141,
        1,0,0,0,148,142,1,0,0,0,148,143,1,0,0,0,148,144,1,0,0,0,149,13,1,
        0,0,0,150,151,5,19,0,0,151,152,5,14,0,0,152,153,3,12,6,0,153,154,
        5,18,0,0,154,163,1,0,0,0,155,156,5,20,0,0,156,157,5,14,0,0,157,158,
        3,12,6,0,158,159,5,6,0,0,159,160,3,12,6,0,160,161,5,18,0,0,161,163,
        1,0,0,0,162,150,1,0,0,0,162,155,1,0,0,0,163,15,1,0,0,0,164,167,3,
        12,6,0,165,167,3,14,7,0,166,164,1,0,0,0,166,165,1,0,0,0,167,17,1,
        0,0,0,168,169,5,2,0,0,169,172,3,16,8,0,170,171,5,6,0,0,171,173,3,
        16,8,0,172,170,1,0,0,0,173,174,1,0,0,0,174,172,1,0,0,0,174,175,1,
        0,0,0,175,176,1,0,0,0,176,177,5,3,0,0,177,19,1,0,0,0,178,181,3,16,
        8,0,179,181,3,18,9,0,180,178,1,0,0,0,180,179,1,0,0,0,181,21,1,0,
        0,0,182,186,5,21,0,0,183,185,3,24,12,0,184,183,1,0,0,0,185,188,1,
        0,0,0,186,184,1,0,0,0,186,187,1,0,0,0,187,189,1,0,0,0,188,186,1,
        0,0,0,189,190,5,22,0,0,190,23,1,0,0,0,191,192,3,28,14,0,192,193,
        5,23,0,0,193,210,1,0,0,0,194,195,3,92,46,0,195,196,5,23,0,0,196,
        210,1,0,0,0,197,198,3,30,15,0,198,199,5,23,0,0,199,210,1,0,0,0,200,
        210,3,32,16,0,201,210,3,42,21,0,202,210,3,38,19,0,203,210,3,40,20,
        0,204,210,3,34,17,0,205,210,3,22,11,0,206,207,5,24,0,0,207,210,5,
        23,0,0,208,210,5,23,0,0,209,191,1,0,0,0,209,194,1,0,0,0,209,197,
        1,0,0,0,209,200,1,0,0,0,209,201,1,0,0,0,209,202,1,0,0,0,209,203,
        1,0,0,0,209,204,1,0,0,0,209,205,1,0,0,0,209,206,1,0,0,0,209,208,
        1,0,0,0,210,25,1,0,0,0,211,214,5,73,0,0,212,213,5,25,0,0,213,215,
        3,48,24,0,214,212,1,0,0,0,214,215,1,0,0,0,215,27,1,0,0,0,216,219,
        3,20,10,0,217,219,5,26,0,0,218,216,1,0,0,0,218,217,1,0,0,0,219,220,
        1,0,0,0,220,225,3,26,13,0,221,222,5,6,0,0,222,224,3,26,13,0,223,
        221,1,0,0,0,224,227,1,0,0,0,225,223,1,0,0,0,225,226,1,0,0,0,226,
        29,1,0,0,0,227,225,1,0,0,0,228,230,5,27,0,0,229,231,3,92,46,0,230,
        229,1,0,0,0,230,231,1,0,0,0,231,31,1,0,0,0,232,233,5,28,0,0,233,
        234,5,2,0,0,234,235,3,92,46,0,235,236,5,3,0,0,236,239,3,24,12,0,
        237,238,5,29,0,0,238,240,3,24,12,0,239,237,1,0,0,0,239,240,1,0,0,
        0,240,33,1,0,0,0,241,242,5,30,0,0,242,243,5,2,0,0,243,244,3,92,46,
        0,244,245,5,3,0,0,245,246,3,24,12,0,246,35,1,0,0,0,247,250,3,28,
        14,0,248,250,3,92,46,0,249,247,1,0,0,0,249,248,1,0,0,0,250,37,1,
        0,0,0,251,252,5,31,0,0,252,254,5,2,0,0,253,255,3,36,18,0,254,253,
        1,0,0,0,254,255,1,0,0,0,255,256,1,0,0,0,256,258,5,23,0,0,257,259,
        3,92,46,0,258,257,1,0,0,0,258,259,1,0,0,0,259,260,1,0,0,0,260,262,
        5,23,0,0,261,263,3,92,46,0,262,261,1,0,0,0,262,263,1,0,0,0,263,264,
        1,0,0,0,264,265,5,3,0,0,265,266,3,24,12,0,266,39,1,0,0,0,267,268,
        5,31,0,0,268,271,5,2,0,0,269,272,3,20,10,0,270,272,5,26,0,0,271,
        269,1,0,0,0,271,270,1,0,0,0,272,273,1,0,0,0,273,274,5,73,0,0,274,
        275,5,32,0,0,275,276,3,90,45,0,276,277,5,3,0,0,277,278,3,24,12,0,
        278,41,1,0,0,0,279,280,5,33,0,0,280,281,5,2,0,0,281,282,3,92,46,
        0,282,283,5,3,0,0,283,287,5,21,0,0,284,286,3,44,22,0,285,284,1,0,
        0,0,286,289,1,0,0,0,287,285,1,0,0,0,287,288,1,0,0,0,288,291,1,0,
        0,0,289,287,1,0,0,0,290,292,3,46,23,0,291,290,1,0,0,0,291,292,1,
        0,0,0,292,293,1,0,0,0,293,294,5,22,0,0,294,43,1,0,0,0,295,296,5,
        34,0,0,296,297,7,1,0,0,297,301,5,32,0,0,298,300,3,24,12,0,299,298,
        1,0,0,0,300,303,1,0,0,0,301,299,1,0,0,0,301,302,1,0,0,0,302,45,1,
        0,0,0,303,301,1,0,0,0,304,305,5,35,0,0,305,309,5,32,0,0,306,308,
        3,24,12,0,307,306,1,0,0,0,308,311,1,0,0,0,309,307,1,0,0,0,309,310,
        1,0,0,0,310,47,1,0,0,0,311,309,1,0,0,0,312,315,3,50,25,0,313,315,
        3,90,45,0,314,312,1,0,0,0,314,313,1,0,0,0,315,49,1,0,0,0,316,325,
        5,21,0,0,317,322,3,48,24,0,318,319,5,6,0,0,319,321,3,48,24,0,320,
        318,1,0,0,0,321,324,1,0,0,0,322,320,1,0,0,0,322,323,1,0,0,0,323,
        326,1,0,0,0,324,322,1,0,0,0,325,317,1,0,0,0,325,326,1,0,0,0,326,
        327,1,0,0,0,327,328,5,22,0,0,328,51,1,0,0,0,329,342,5,70,0,0,330,
        342,5,71,0,0,331,342,5,72,0,0,332,342,7,2,0,0,333,342,5,73,0,0,334,
        335,5,2,0,0,335,336,3,92,46,0,336,337,5,3,0,0,337,342,1,0,0,0,338,
        339,3,16,8,0,339,340,3,50,25,0,340,342,1,0,0,0,341,329,1,0,0,0,341,
        330,1,0,0,0,341,331,1,0,0,0,341,332,1,0,0,0,341,333,1,0,0,0,341,
        334,1,0,0,0,341,338,1,0,0,0,342,53,1,0,0,0,343,348,3,90,45,0,344,
        345,5,6,0,0,345,347,3,90,45,0,346,344,1,0,0,0,347,350,1,0,0,0,348,
        346,1,0,0,0,348,349,1,0,0,0,349,55,1,0,0,0,350,348,1,0,0,0,351,352,
        5,40,0,0,352,353,3,92,46,0,353,354,5,41,0,0,354,358,1,0,0,0,355,
        356,5,42,0,0,356,358,5,73,0,0,357,351,1,0,0,0,357,355,1,0,0,0,358,
        361,1,0,0,0,359,360,5,43,0,0,360,362,3,16,8,0,361,359,1,0,0,0,361,
        362,1,0,0,0,362,57,1,0,0,0,363,365,5,2,0,0,364,366,3,54,27,0,365,
        364,1,0,0,0,365,366,1,0,0,0,366,367,1,0,0,0,367,370,5,3,0,0,368,
        369,5,43,0,0,369,371,3,20,10,0,370,368,1,0,0,0,370,371,1,0,0,0,371,
        59,1,0,0,0,372,373,7,3,0,0,373,61,1,0,0,0,374,380,3,52,26,0,375,
        379,3,56,28,0,376,379,3,58,29,0,377,379,3,60,30,0,378,375,1,0,0,
        0,378,376,1,0,0,0,378,377,1,0,0,0,379,382,1,0,0,0,380,378,1,0,0,
        0,380,381,1,0,0,0,381,63,1,0,0,0,382,380,1,0,0,0,383,384,5,2,0,0,
        384,385,3,16,8,0,385,386,5,3,0,0,386,387,3,64,32,0,387,390,1,0,0,
        0,388,390,3,66,33,0,389,383,1,0,0,0,389,388,1,0,0,0,390,65,1,0,0,
        0,391,393,3,60,30,0,392,391,1,0,0,0,393,396,1,0,0,0,394,392,1,0,
        0,0,394,395,1,0,0,0,395,401,1,0,0,0,396,394,1,0,0,0,397,402,3,62,
        31,0,398,399,7,4,0,0,399,402,3,64,32,0,400,402,3,52,26,0,401,397,
        1,0,0,0,401,398,1,0,0,0,401,400,1,0,0,0,402,67,1,0,0,0,403,404,6,
        34,-1,0,404,405,3,64,32,0,405,411,1,0,0,0,406,407,10,2,0,0,407,408,
        7,5,0,0,408,410,3,64,32,0,409,406,1,0,0,0,410,413,1,0,0,0,411,409,
        1,0,0,0,411,412,1,0,0,0,412,69,1,0,0,0,413,411,1,0,0,0,414,415,6,
        35,-1,0,415,416,3,68,34,0,416,422,1,0,0,0,417,418,10,2,0,0,418,419,
        7,6,0,0,419,421,3,68,34,0,420,417,1,0,0,0,421,424,1,0,0,0,422,420,
        1,0,0,0,422,423,1,0,0,0,423,71,1,0,0,0,424,422,1,0,0,0,425,426,6,
        36,-1,0,426,427,3,70,35,0,427,433,1,0,0,0,428,429,10,2,0,0,429,430,
        7,7,0,0,430,432,3,70,35,0,431,428,1,0,0,0,432,435,1,0,0,0,433,431,
        1,0,0,0,433,434,1,0,0,0,434,73,1,0,0,0,435,433,1,0,0,0,436,437,6,
        37,-1,0,437,438,3,72,36,0,438,444,1,0,0,0,439,440,10,2,0,0,440,441,
        7,8,0,0,441,443,3,72,36,0,442,439,1,0,0,0,443,446,1,0,0,0,444,442,
        1,0,0,0,444,445,1,0,0,0,445,75,1,0,0,0,446,444,1,0,0,0,447,448,6,
        38,-1,0,448,449,3,74,37,0,449,455,1,0,0,0,450,451,10,2,0,0,451,452,
        7,9,0,0,452,454,3,74,37,0,453,450,1,0,0,0,454,457,1,0,0,0,455,453,
        1,0,0,0,455,456,1,0,0,0,456,77,1,0,0,0,457,455,1,0,0,0,458,459,6,
        39,-1,0,459,460,3,76,38,0,460,466,1,0,0,0,461,462,10,2,0,0,462,463,
        5,60,0,0,463,465,3,76,38,0,464,461,1,0,0,0,465,468,1,0,0,0,466,464,
        1,0,0,0,466,467,1,0,0,0,467,79,1,0,0,0,468,466,1,0,0,0,469,470,6,
        40,-1,0,470,471,3,78,39,0,471,477,1,0,0,0,472,473,10,2,0,0,473,474,
        5,61,0,0,474,476,3,78,39,0,475,472,1,0,0,0,476,479,1,0,0,0,477,475,
        1,0,0,0,477,478,1,0,0,0,478,81,1,0,0,0,479,477,1,0,0,0,480,481,6,
        41,-1,0,481,482,3,80,40,0,482,488,1,0,0,0,483,484,10,2,0,0,484,485,
        5,62,0,0,485,487,3,80,40,0,486,483,1,0,0,0,487,490,1,0,0,0,488,486,
        1,0,0,0,488,489,1,0,0,0,489,83,1,0,0,0,490,488,1,0,0,0,491,492,6,
        42,-1,0,492,493,3,82,41,0,493,499,1,0,0,0,494,495,10,2,0,0,495,496,
        5,63,0,0,496,498,3,82,41,0,497,494,1,0,0,0,498,501,1,0,0,0,499,497,
        1,0,0,0,499,500,1,0,0,0,500,85,1,0,0,0,501,499,1,0,0,0,502,503,6,
        43,-1,0,503,504,3,84,42,0,504,510,1,0,0,0,505,506,10,2,0,0,506,507,
        5,64,0,0,507,509,3,84,42,0,508,505,1,0,0,0,509,512,1,0,0,0,510,508,
        1,0,0,0,510,511,1,0,0,0,511,87,1,0,0,0,512,510,1,0,0,0,513,519,3,
        86,43,0,514,515,5,65,0,0,515,516,3,92,46,0,516,517,5,32,0,0,517,
        518,3,88,44,0,518,520,1,0,0,0,519,514,1,0,0,0,519,520,1,0,0,0,520,
        89,1,0,0,0,521,527,3,88,44,0,522,523,3,66,33,0,523,524,7,10,0,0,
        524,525,3,48,24,0,525,527,1,0,0,0,526,521,1,0,0,0,526,522,1,0,0,
        0,527,91,1,0,0,0,528,533,3,90,45,0,529,530,5,6,0,0,530,532,3,90,
        45,0,531,529,1,0,0,0,532,535,1,0,0,0,533,531,1,0,0,0,533,534,1,0,
        0,0,534,93,1,0,0,0,535,533,1,0,0,0,55,96,98,105,112,117,122,132,
        148,162,166,174,180,186,209,214,218,225,230,239,249,254,258,262,
        271,287,291,301,309,314,322,325,341,348,357,361,365,370,378,380,
        389,394,401,411,422,433,444,455,466,477,488,499,510,519,526,533
    ];

    private static __ATN: antlr.ATN;
    public static get _ATN(): antlr.ATN {
        if (!GIScriptParser.__ATN) {
            GIScriptParser.__ATN = new antlr.ATNDeserializer().deserialize(GIScriptParser._serializedATN);
        }

        return GIScriptParser.__ATN;
    }


    private static readonly vocabulary = new antlr.Vocabulary(GIScriptParser.literalNames, GIScriptParser.symbolicNames, []);

    public override get vocabulary(): antlr.Vocabulary {
        return GIScriptParser.vocabulary;
    }

    private static readonly decisionsToDFA = GIScriptParser._ATN.decisionToState.map( (ds: antlr.DecisionState, index: number) => new antlr.DFA(ds, index) );
}

export class ProgramContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public event(): EventContext[];
    public event(i: number): EventContext | null;
    public event(i?: number): EventContext[] | EventContext | null {
        if (i === undefined) {
            return this.getRuleContexts(EventContext);
        }

        return this.getRuleContext(i, EventContext);
    }
    public function_(): FunctionContext[];
    public function_(i: number): FunctionContext | null;
    public function_(i?: number): FunctionContext[] | FunctionContext | null {
        if (i === undefined) {
            return this.getRuleContexts(FunctionContext);
        }

        return this.getRuleContext(i, FunctionContext);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_program;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterProgram) {
             listener.enterProgram(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitProgram) {
             listener.exitProgram(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitProgram) {
            return visitor.visitProgram(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class EventContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public ID(): antlr.TerminalNode {
        return this.getToken(GIScriptParser.ID, 0)!;
    }
    public block(): BlockContext {
        return this.getRuleContext(0, BlockContext)!;
    }
    public parameterList(): ParameterListContext | null {
        return this.getRuleContext(0, ParameterListContext);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_event;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterEvent) {
             listener.enterEvent(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitEvent) {
             listener.exitEvent(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitEvent) {
            return visitor.visitEvent(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class FunctionSignContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public ID(): antlr.TerminalNode {
        return this.getToken(GIScriptParser.ID, 0)!;
    }
    public type(): TypeContext | null {
        return this.getRuleContext(0, TypeContext);
    }
    public parameterList(): ParameterListContext | null {
        return this.getRuleContext(0, ParameterListContext);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_functionSign;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterFunctionSign) {
             listener.enterFunctionSign(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitFunctionSign) {
             listener.exitFunctionSign(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitFunctionSign) {
            return visitor.visitFunctionSign(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class FunctionContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public functionSign(): FunctionSignContext {
        return this.getRuleContext(0, FunctionSignContext)!;
    }
    public block(): BlockContext {
        return this.getRuleContext(0, BlockContext)!;
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_function;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterFunction) {
             listener.enterFunction(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitFunction) {
             listener.exitFunction(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitFunction) {
            return visitor.visitFunction(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class ParameterListContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public parameter(): ParameterContext[];
    public parameter(i: number): ParameterContext | null;
    public parameter(i?: number): ParameterContext[] | ParameterContext | null {
        if (i === undefined) {
            return this.getRuleContexts(ParameterContext);
        }

        return this.getRuleContext(i, ParameterContext);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_parameterList;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterParameterList) {
             listener.enterParameterList(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitParameterList) {
             listener.exitParameterList(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitParameterList) {
            return visitor.visitParameterList(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class ParameterContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public type(): TypeContext {
        return this.getRuleContext(0, TypeContext)!;
    }
    public ID(): antlr.TerminalNode {
        return this.getToken(GIScriptParser.ID, 0)!;
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_parameter;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterParameter) {
             listener.enterParameter(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitParameter) {
             listener.exitParameter(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitParameter) {
            return visitor.visitParameter(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class BuiltinTypeContext extends antlr.ParserRuleContext {
    public _con?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_builtinType;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterBuiltinType) {
             listener.enterBuiltinType(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitBuiltinType) {
             listener.exitBuiltinType(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitBuiltinType) {
            return visitor.visitBuiltinType(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class GenericTypeContext extends antlr.ParserRuleContext {
    public _t?: BuiltinTypeContext;
    public _k?: BuiltinTypeContext;
    public _v?: BuiltinTypeContext;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public builtinType(): BuiltinTypeContext[];
    public builtinType(i: number): BuiltinTypeContext | null;
    public builtinType(i?: number): BuiltinTypeContext[] | BuiltinTypeContext | null {
        if (i === undefined) {
            return this.getRuleContexts(BuiltinTypeContext);
        }

        return this.getRuleContext(i, BuiltinTypeContext);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_genericType;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterGenericType) {
             listener.enterGenericType(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitGenericType) {
             listener.exitGenericType(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitGenericType) {
            return visitor.visitGenericType(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class SingleTypeContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public builtinType(): BuiltinTypeContext | null {
        return this.getRuleContext(0, BuiltinTypeContext);
    }
    public genericType(): GenericTypeContext | null {
        return this.getRuleContext(0, GenericTypeContext);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_singleType;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterSingleType) {
             listener.enterSingleType(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitSingleType) {
             listener.exitSingleType(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitSingleType) {
            return visitor.visitSingleType(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class TupleContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public singleType(): SingleTypeContext[];
    public singleType(i: number): SingleTypeContext | null;
    public singleType(i?: number): SingleTypeContext[] | SingleTypeContext | null {
        if (i === undefined) {
            return this.getRuleContexts(SingleTypeContext);
        }

        return this.getRuleContext(i, SingleTypeContext);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_tuple;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterTuple) {
             listener.enterTuple(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitTuple) {
             listener.exitTuple(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitTuple) {
            return visitor.visitTuple(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class TypeContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public singleType(): SingleTypeContext | null {
        return this.getRuleContext(0, SingleTypeContext);
    }
    public tuple(): TupleContext | null {
        return this.getRuleContext(0, TupleContext);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_type;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterType) {
             listener.enterType(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitType) {
             listener.exitType(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitType) {
            return visitor.visitType(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class BlockContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public statement(): StatementContext[];
    public statement(i: number): StatementContext | null;
    public statement(i?: number): StatementContext[] | StatementContext | null {
        if (i === undefined) {
            return this.getRuleContexts(StatementContext);
        }

        return this.getRuleContext(i, StatementContext);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_block;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterBlock) {
             listener.enterBlock(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitBlock) {
             listener.exitBlock(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitBlock) {
            return visitor.visitBlock(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class StatementContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public varDef(): VarDefContext | null {
        return this.getRuleContext(0, VarDefContext);
    }
    public expr(): ExprContext | null {
        return this.getRuleContext(0, ExprContext);
    }
    public return(): ReturnContext | null {
        return this.getRuleContext(0, ReturnContext);
    }
    public if(): IfContext | null {
        return this.getRuleContext(0, IfContext);
    }
    public switch(): SwitchContext | null {
        return this.getRuleContext(0, SwitchContext);
    }
    public for(): ForContext | null {
        return this.getRuleContext(0, ForContext);
    }
    public forEach(): ForEachContext | null {
        return this.getRuleContext(0, ForEachContext);
    }
    public while(): WhileContext | null {
        return this.getRuleContext(0, WhileContext);
    }
    public block(): BlockContext | null {
        return this.getRuleContext(0, BlockContext);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_statement;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterStatement) {
             listener.enterStatement(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitStatement) {
             listener.exitStatement(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitStatement) {
            return visitor.visitStatement(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class VarInitContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public ID(): antlr.TerminalNode {
        return this.getToken(GIScriptParser.ID, 0)!;
    }
    public initializer(): InitializerContext | null {
        return this.getRuleContext(0, InitializerContext);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_varInit;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterVarInit) {
             listener.enterVarInit(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitVarInit) {
             listener.exitVarInit(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitVarInit) {
            return visitor.visitVarInit(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class VarDefContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public varInit(): VarInitContext[];
    public varInit(i: number): VarInitContext | null;
    public varInit(i?: number): VarInitContext[] | VarInitContext | null {
        if (i === undefined) {
            return this.getRuleContexts(VarInitContext);
        }

        return this.getRuleContext(i, VarInitContext);
    }
    public type(): TypeContext | null {
        return this.getRuleContext(0, TypeContext);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_varDef;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterVarDef) {
             listener.enterVarDef(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitVarDef) {
             listener.exitVarDef(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitVarDef) {
            return visitor.visitVarDef(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class ReturnContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public expr(): ExprContext | null {
        return this.getRuleContext(0, ExprContext);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_return;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterReturn) {
             listener.enterReturn(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitReturn) {
             listener.exitReturn(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitReturn) {
            return visitor.visitReturn(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class IfContext extends antlr.ParserRuleContext {
    public _then?: StatementContext;
    public _else_?: StatementContext;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public expr(): ExprContext {
        return this.getRuleContext(0, ExprContext)!;
    }
    public statement(): StatementContext[];
    public statement(i: number): StatementContext | null;
    public statement(i?: number): StatementContext[] | StatementContext | null {
        if (i === undefined) {
            return this.getRuleContexts(StatementContext);
        }

        return this.getRuleContext(i, StatementContext);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_if;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterIf) {
             listener.enterIf(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitIf) {
             listener.exitIf(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitIf) {
            return visitor.visitIf(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class WhileContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public expr(): ExprContext {
        return this.getRuleContext(0, ExprContext)!;
    }
    public statement(): StatementContext {
        return this.getRuleContext(0, StatementContext)!;
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_while;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterWhile) {
             listener.enterWhile(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitWhile) {
             listener.exitWhile(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitWhile) {
            return visitor.visitWhile(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class ForInitContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public varDef(): VarDefContext | null {
        return this.getRuleContext(0, VarDefContext);
    }
    public expr(): ExprContext | null {
        return this.getRuleContext(0, ExprContext);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_forInit;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterForInit) {
             listener.enterForInit(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitForInit) {
             listener.exitForInit(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitForInit) {
            return visitor.visitForInit(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class ForContext extends antlr.ParserRuleContext {
    public _cond?: ExprContext;
    public _it?: ExprContext;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public statement(): StatementContext {
        return this.getRuleContext(0, StatementContext)!;
    }
    public forInit(): ForInitContext | null {
        return this.getRuleContext(0, ForInitContext);
    }
    public expr(): ExprContext[];
    public expr(i: number): ExprContext | null;
    public expr(i?: number): ExprContext[] | ExprContext | null {
        if (i === undefined) {
            return this.getRuleContexts(ExprContext);
        }

        return this.getRuleContext(i, ExprContext);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_for;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterFor) {
             listener.enterFor(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitFor) {
             listener.exitFor(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitFor) {
            return visitor.visitFor(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class ForEachContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public ID(): antlr.TerminalNode {
        return this.getToken(GIScriptParser.ID, 0)!;
    }
    public assignment(): AssignmentContext {
        return this.getRuleContext(0, AssignmentContext)!;
    }
    public statement(): StatementContext {
        return this.getRuleContext(0, StatementContext)!;
    }
    public type(): TypeContext | null {
        return this.getRuleContext(0, TypeContext);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_forEach;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterForEach) {
             listener.enterForEach(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitForEach) {
             listener.exitForEach(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitForEach) {
            return visitor.visitForEach(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class SwitchContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public expr(): ExprContext {
        return this.getRuleContext(0, ExprContext)!;
    }
    public case_(): CaseContext[];
    public case_(i: number): CaseContext | null;
    public case_(i?: number): CaseContext[] | CaseContext | null {
        if (i === undefined) {
            return this.getRuleContexts(CaseContext);
        }

        return this.getRuleContext(i, CaseContext);
    }
    public default(): DefaultContext | null {
        return this.getRuleContext(0, DefaultContext);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_switch;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterSwitch) {
             listener.enterSwitch(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitSwitch) {
             listener.exitSwitch(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitSwitch) {
            return visitor.visitSwitch(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class CaseContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public INT_DEF(): antlr.TerminalNode | null {
        return this.getToken(GIScriptParser.INT_DEF, 0);
    }
    public STRING_DEF(): antlr.TerminalNode | null {
        return this.getToken(GIScriptParser.STRING_DEF, 0);
    }
    public statement(): StatementContext[];
    public statement(i: number): StatementContext | null;
    public statement(i?: number): StatementContext[] | StatementContext | null {
        if (i === undefined) {
            return this.getRuleContexts(StatementContext);
        }

        return this.getRuleContext(i, StatementContext);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_case;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterCase) {
             listener.enterCase(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitCase) {
             listener.exitCase(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitCase) {
            return visitor.visitCase(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class DefaultContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public statement(): StatementContext[];
    public statement(i: number): StatementContext | null;
    public statement(i?: number): StatementContext[] | StatementContext | null {
        if (i === undefined) {
            return this.getRuleContexts(StatementContext);
        }

        return this.getRuleContext(i, StatementContext);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_default;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterDefault) {
             listener.enterDefault(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitDefault) {
             listener.exitDefault(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitDefault) {
            return visitor.visitDefault(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class InitializerContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public initializerList(): InitializerListContext | null {
        return this.getRuleContext(0, InitializerListContext);
    }
    public assignment(): AssignmentContext | null {
        return this.getRuleContext(0, AssignmentContext);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_initializer;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterInitializer) {
             listener.enterInitializer(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitInitializer) {
             listener.exitInitializer(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitInitializer) {
            return visitor.visitInitializer(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class InitializerListContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public initializer(): InitializerContext[];
    public initializer(i: number): InitializerContext | null;
    public initializer(i?: number): InitializerContext[] | InitializerContext | null {
        if (i === undefined) {
            return this.getRuleContexts(InitializerContext);
        }

        return this.getRuleContext(i, InitializerContext);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_initializerList;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterInitializerList) {
             listener.enterInitializerList(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitInitializerList) {
             listener.exitInitializerList(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitInitializerList) {
            return visitor.visitInitializerList(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class PrimaryContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_primary;
    }
    public override copyFrom(ctx: PrimaryContext): void {
        super.copyFrom(ctx);
    }
}
export class IntegerLiteralContext extends PrimaryContext {
    public constructor(ctx: PrimaryContext) {
        super(ctx.parent, ctx.invokingState);
        super.copyFrom(ctx);
    }
    public INT_DEF(): antlr.TerminalNode {
        return this.getToken(GIScriptParser.INT_DEF, 0)!;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterIntegerLiteral) {
             listener.enterIntegerLiteral(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitIntegerLiteral) {
             listener.exitIntegerLiteral(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitIntegerLiteral) {
            return visitor.visitIntegerLiteral(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}
export class FloatLiteralContext extends PrimaryContext {
    public constructor(ctx: PrimaryContext) {
        super(ctx.parent, ctx.invokingState);
        super.copyFrom(ctx);
    }
    public FLOAT_DEF(): antlr.TerminalNode {
        return this.getToken(GIScriptParser.FLOAT_DEF, 0)!;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterFloatLiteral) {
             listener.enterFloatLiteral(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitFloatLiteral) {
             listener.exitFloatLiteral(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitFloatLiteral) {
            return visitor.visitFloatLiteral(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}
export class StringLiteralContext extends PrimaryContext {
    public constructor(ctx: PrimaryContext) {
        super(ctx.parent, ctx.invokingState);
        super.copyFrom(ctx);
    }
    public STRING_DEF(): antlr.TerminalNode {
        return this.getToken(GIScriptParser.STRING_DEF, 0)!;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterStringLiteral) {
             listener.enterStringLiteral(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitStringLiteral) {
             listener.exitStringLiteral(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitStringLiteral) {
            return visitor.visitStringLiteral(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}
export class KeywordLiteralContext extends PrimaryContext {
    public constructor(ctx: PrimaryContext) {
        super(ctx.parent, ctx.invokingState);
        super.copyFrom(ctx);
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterKeywordLiteral) {
             listener.enterKeywordLiteral(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitKeywordLiteral) {
             listener.exitKeywordLiteral(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitKeywordLiteral) {
            return visitor.visitKeywordLiteral(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}
export class IdentifierLiteralContext extends PrimaryContext {
    public constructor(ctx: PrimaryContext) {
        super(ctx.parent, ctx.invokingState);
        super.copyFrom(ctx);
    }
    public ID(): antlr.TerminalNode {
        return this.getToken(GIScriptParser.ID, 0)!;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterIdentifierLiteral) {
             listener.enterIdentifierLiteral(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitIdentifierLiteral) {
             listener.exitIdentifierLiteral(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitIdentifierLiteral) {
            return visitor.visitIdentifierLiteral(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}
export class ParenExpressionContext extends PrimaryContext {
    public constructor(ctx: PrimaryContext) {
        super(ctx.parent, ctx.invokingState);
        super.copyFrom(ctx);
    }
    public expr(): ExprContext {
        return this.getRuleContext(0, ExprContext)!;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterParenExpression) {
             listener.enterParenExpression(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitParenExpression) {
             listener.exitParenExpression(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitParenExpression) {
            return visitor.visitParenExpression(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}
export class TypeInitializerContext extends PrimaryContext {
    public constructor(ctx: PrimaryContext) {
        super(ctx.parent, ctx.invokingState);
        super.copyFrom(ctx);
    }
    public singleType(): SingleTypeContext {
        return this.getRuleContext(0, SingleTypeContext)!;
    }
    public initializerList(): InitializerListContext {
        return this.getRuleContext(0, InitializerListContext)!;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterTypeInitializer) {
             listener.enterTypeInitializer(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitTypeInitializer) {
             listener.exitTypeInitializer(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitTypeInitializer) {
            return visitor.visitTypeInitializer(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class ArgumentListContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public assignment(): AssignmentContext[];
    public assignment(i: number): AssignmentContext | null;
    public assignment(i?: number): AssignmentContext[] | AssignmentContext | null {
        if (i === undefined) {
            return this.getRuleContexts(AssignmentContext);
        }

        return this.getRuleContext(i, AssignmentContext);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_argumentList;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterArgumentList) {
             listener.enterArgumentList(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitArgumentList) {
             listener.exitArgumentList(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitArgumentList) {
            return visitor.visitArgumentList(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class MemberAccessContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public expr(): ExprContext | null {
        return this.getRuleContext(0, ExprContext);
    }
    public ID(): antlr.TerminalNode | null {
        return this.getToken(GIScriptParser.ID, 0);
    }
    public singleType(): SingleTypeContext | null {
        return this.getRuleContext(0, SingleTypeContext);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_memberAccess;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterMemberAccess) {
             listener.enterMemberAccess(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitMemberAccess) {
             listener.exitMemberAccess(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitMemberAccess) {
            return visitor.visitMemberAccess(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class FunctionCallContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public argumentList(): ArgumentListContext | null {
        return this.getRuleContext(0, ArgumentListContext);
    }
    public type(): TypeContext | null {
        return this.getRuleContext(0, TypeContext);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_functionCall;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterFunctionCall) {
             listener.enterFunctionCall(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitFunctionCall) {
             listener.exitFunctionCall(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitFunctionCall) {
            return visitor.visitFunctionCall(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class IncrementContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_increment;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterIncrement) {
             listener.enterIncrement(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitIncrement) {
             listener.exitIncrement(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitIncrement) {
            return visitor.visitIncrement(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class PostfixContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public primary(): PrimaryContext {
        return this.getRuleContext(0, PrimaryContext)!;
    }
    public memberAccess(): MemberAccessContext[];
    public memberAccess(i: number): MemberAccessContext | null;
    public memberAccess(i?: number): MemberAccessContext[] | MemberAccessContext | null {
        if (i === undefined) {
            return this.getRuleContexts(MemberAccessContext);
        }

        return this.getRuleContext(i, MemberAccessContext);
    }
    public functionCall(): FunctionCallContext[];
    public functionCall(i: number): FunctionCallContext | null;
    public functionCall(i?: number): FunctionCallContext[] | FunctionCallContext | null {
        if (i === undefined) {
            return this.getRuleContexts(FunctionCallContext);
        }

        return this.getRuleContext(i, FunctionCallContext);
    }
    public increment(): IncrementContext[];
    public increment(i: number): IncrementContext | null;
    public increment(i?: number): IncrementContext[] | IncrementContext | null {
        if (i === undefined) {
            return this.getRuleContexts(IncrementContext);
        }

        return this.getRuleContext(i, IncrementContext);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_postfix;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterPostfix) {
             listener.enterPostfix(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitPostfix) {
             listener.exitPostfix(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitPostfix) {
            return visitor.visitPostfix(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class CastContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public singleType(): SingleTypeContext | null {
        return this.getRuleContext(0, SingleTypeContext);
    }
    public cast(): CastContext | null {
        return this.getRuleContext(0, CastContext);
    }
    public unary(): UnaryContext | null {
        return this.getRuleContext(0, UnaryContext);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_cast;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterCast) {
             listener.enterCast(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitCast) {
             listener.exitCast(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitCast) {
            return visitor.visitCast(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class UnaryContext extends antlr.ParserRuleContext {
    public _op?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public postfix(): PostfixContext | null {
        return this.getRuleContext(0, PostfixContext);
    }
    public cast(): CastContext | null {
        return this.getRuleContext(0, CastContext);
    }
    public primary(): PrimaryContext | null {
        return this.getRuleContext(0, PrimaryContext);
    }
    public increment(): IncrementContext[];
    public increment(i: number): IncrementContext | null;
    public increment(i?: number): IncrementContext[] | IncrementContext | null {
        if (i === undefined) {
            return this.getRuleContexts(IncrementContext);
        }

        return this.getRuleContext(i, IncrementContext);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_unary;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterUnary) {
             listener.enterUnary(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitUnary) {
             listener.exitUnary(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitUnary) {
            return visitor.visitUnary(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class MultiplicativeContext extends antlr.ParserRuleContext {
    public _op?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public cast(): CastContext {
        return this.getRuleContext(0, CastContext)!;
    }
    public multiplicative(): MultiplicativeContext | null {
        return this.getRuleContext(0, MultiplicativeContext);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_multiplicative;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterMultiplicative) {
             listener.enterMultiplicative(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitMultiplicative) {
             listener.exitMultiplicative(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitMultiplicative) {
            return visitor.visitMultiplicative(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class AdditiveContext extends antlr.ParserRuleContext {
    public _op?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public multiplicative(): MultiplicativeContext {
        return this.getRuleContext(0, MultiplicativeContext)!;
    }
    public additive(): AdditiveContext | null {
        return this.getRuleContext(0, AdditiveContext);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_additive;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterAdditive) {
             listener.enterAdditive(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitAdditive) {
             listener.exitAdditive(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitAdditive) {
            return visitor.visitAdditive(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class ShiftContext extends antlr.ParserRuleContext {
    public _op?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public additive(): AdditiveContext {
        return this.getRuleContext(0, AdditiveContext)!;
    }
    public shift(): ShiftContext | null {
        return this.getRuleContext(0, ShiftContext);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_shift;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterShift) {
             listener.enterShift(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitShift) {
             listener.exitShift(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitShift) {
            return visitor.visitShift(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class RelationalContext extends antlr.ParserRuleContext {
    public _op?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public shift(): ShiftContext {
        return this.getRuleContext(0, ShiftContext)!;
    }
    public relational(): RelationalContext | null {
        return this.getRuleContext(0, RelationalContext);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_relational;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterRelational) {
             listener.enterRelational(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitRelational) {
             listener.exitRelational(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitRelational) {
            return visitor.visitRelational(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class EqualityContext extends antlr.ParserRuleContext {
    public _op?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public relational(): RelationalContext {
        return this.getRuleContext(0, RelationalContext)!;
    }
    public equality(): EqualityContext | null {
        return this.getRuleContext(0, EqualityContext);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_equality;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterEquality) {
             listener.enterEquality(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitEquality) {
             listener.exitEquality(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitEquality) {
            return visitor.visitEquality(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class AndContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public equality(): EqualityContext {
        return this.getRuleContext(0, EqualityContext)!;
    }
    public and(): AndContext | null {
        return this.getRuleContext(0, AndContext);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_and;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterAnd) {
             listener.enterAnd(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitAnd) {
             listener.exitAnd(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitAnd) {
            return visitor.visitAnd(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class XorContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public and(): AndContext {
        return this.getRuleContext(0, AndContext)!;
    }
    public xor(): XorContext | null {
        return this.getRuleContext(0, XorContext);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_xor;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterXor) {
             listener.enterXor(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitXor) {
             listener.exitXor(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitXor) {
            return visitor.visitXor(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class OrContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public xor(): XorContext {
        return this.getRuleContext(0, XorContext)!;
    }
    public or(): OrContext | null {
        return this.getRuleContext(0, OrContext);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_or;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterOr) {
             listener.enterOr(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitOr) {
             listener.exitOr(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitOr) {
            return visitor.visitOr(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class LogicalAndContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public or(): OrContext {
        return this.getRuleContext(0, OrContext)!;
    }
    public logicalAnd(): LogicalAndContext | null {
        return this.getRuleContext(0, LogicalAndContext);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_logicalAnd;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterLogicalAnd) {
             listener.enterLogicalAnd(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitLogicalAnd) {
             listener.exitLogicalAnd(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitLogicalAnd) {
            return visitor.visitLogicalAnd(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class LogicalOrContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public logicalAnd(): LogicalAndContext {
        return this.getRuleContext(0, LogicalAndContext)!;
    }
    public logicalOr(): LogicalOrContext | null {
        return this.getRuleContext(0, LogicalOrContext);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_logicalOr;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterLogicalOr) {
             listener.enterLogicalOr(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitLogicalOr) {
             listener.exitLogicalOr(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitLogicalOr) {
            return visitor.visitLogicalOr(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class ConditionalContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public logicalOr(): LogicalOrContext {
        return this.getRuleContext(0, LogicalOrContext)!;
    }
    public expr(): ExprContext | null {
        return this.getRuleContext(0, ExprContext);
    }
    public conditional(): ConditionalContext | null {
        return this.getRuleContext(0, ConditionalContext);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_conditional;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterConditional) {
             listener.enterConditional(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitConditional) {
             listener.exitConditional(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitConditional) {
            return visitor.visitConditional(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class AssignmentContext extends antlr.ParserRuleContext {
    public _op?: Token | null;
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public conditional(): ConditionalContext | null {
        return this.getRuleContext(0, ConditionalContext);
    }
    public unary(): UnaryContext | null {
        return this.getRuleContext(0, UnaryContext);
    }
    public initializer(): InitializerContext | null {
        return this.getRuleContext(0, InitializerContext);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_assignment;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterAssignment) {
             listener.enterAssignment(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitAssignment) {
             listener.exitAssignment(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitAssignment) {
            return visitor.visitAssignment(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}


export class ExprContext extends antlr.ParserRuleContext {
    public constructor(parent: antlr.ParserRuleContext | null, invokingState: number) {
        super(parent, invokingState);
    }
    public assignment(): AssignmentContext[];
    public assignment(i: number): AssignmentContext | null;
    public assignment(i?: number): AssignmentContext[] | AssignmentContext | null {
        if (i === undefined) {
            return this.getRuleContexts(AssignmentContext);
        }

        return this.getRuleContext(i, AssignmentContext);
    }
    public override get ruleIndex(): number {
        return GIScriptParser.RULE_expr;
    }
    public override enterRule(listener: GIScriptListener): void {
        if(listener.enterExpr) {
             listener.enterExpr(this);
        }
    }
    public override exitRule(listener: GIScriptListener): void {
        if(listener.exitExpr) {
             listener.exitExpr(this);
        }
    }
    public override accept<Result>(visitor: GIScriptVisitor<Result>): Result | null {
        if (visitor.visitExpr) {
            return visitor.visitExpr(this);
        } else {
            return visitor.visitChildren(this);
        }
    }
}
