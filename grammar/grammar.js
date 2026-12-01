const decimal = /[0-9](_*[0-9])*/;
const exponent = /_*[eE][+-]?[0-9](_*[0-9])*/;

module.exports = grammar({
    name: "freest",

    extras: (_) => [/[ \t\r\n\f\v]/],
    word: ($) => $.identifier,

    rules: {
        source_file: ($) => repeat($._item),

        _item: ($) =>
            choice(
                $.parenthesized,
                $.bracketed,
                $.braced,
                $.line_comment,
                $.block_comment,
                $.include,
                $.keyword,
                $.identifier,
                $.upper_identifier,
                $.wildcard,
                $.number,
                $.string,
                $.multiline_string,
                $.character,
                $.operator,
                ",",
                ":",
            ),

        parenthesized: ($) => seq("(", repeat($._item), ")"),
        bracketed: ($) => seq("[", repeat($._item), choice("]", "]'")),
        braced: ($) => seq("{", repeat($._item), "}"),

        line_comment: (_) => token(seq("--", /[^\n]*/)),
        block_comment: ($) =>
            seq(
                "{-",
                repeat(
                    choice(
                        $.block_comment,
                        token.immediate(/[^{}-]+/),
                        token.immediate(/[{}-]/),
                    ),
                ),
                token.immediate("-}"),
            ),
        include: (_) => token(/\{-[#][ \t]*INCLUDE[ \t]*"[^"\r\n]*"[ \t]*#-\}/),

        keyword: (_) =>
            choice(
                "module",
                "where",
                "import",
                "data",
                "type",
                "let",
                "in",
                "mutual",
                "case",
                "of",
                "if",
                "then",
                "else",
                "forall",
                "exists",
                "rec",
                "channel",
                "select",
                "select_",
                "sendType",
                "receiveType",
            ),

        identifier: (_) => /[a-z][a-zA-Z0-9_']*/,
        upper_identifier: (_) => /[A-Z][a-zA-Z0-9_']*/,
        wildcard: (_) => /_[a-zA-Z0-9_']*/,

        number: (_) =>
            token(
                choice(
                    decimal,
                    seq(/_*/, decimal, ".", decimal, optional(exponent)),
                    seq(/_*/, decimal, exponent),
                ),
            ),

        string: ($) =>
            seq(
                '"',
                repeat(choice(token.immediate(/[^"\\\r\n]+/), $.escape)),
                token.immediate('"'),
            ),
        multiline_string: ($) =>
            seq(
                '"""',
                repeat(
                    choice(
                        token.immediate(/[^"\\]+/),
                        token.immediate('""'),
                        token.immediate('"'),
                        $.escape,
                    ),
                ),
                token.immediate('"""'),
            ),
        character: ($) =>
            seq(
                "'",
                choice(token.immediate(/[^'\\\x00-\x1f\x7f]/), $.escape),
                token.immediate("'"),
            ),

        escape: (_) =>
            token.immediate(
                seq(
                    "\\",
                    choice(
                        /[abfnrtv\\'"&]/,
                        /\^[@-_]/,
                        /x[0-9a-fA-F]+/,
                        /o[0-7]+/,
                        /[0-9]+/,
                        /NUL|SOH|STX|ETX|EOT|ENQ|ACK|BEL|BS|HT|LF|VT|FF|CR|SO|SI|DLE|DC[1-4]|NAK|SYN|ETB|CAN|EM|SUB|ESC|FS|GS|RS|US|SP|DEL/,
                        /[ \t\r\n\f\v]+\\/,
                    ),
                ),
            ),

        operator: (_) =>
            token(
                choice(
                    "\\",
                    "->",
                    "=",
                    ".",
                    "@",
                    "#",
                    "|",
                    "::'",
                    "::",
                    ";",
                    "$",
                    "||",
                    "&&",
                    "|>",
                    "+",
                    "+.",
                    "++'",
                    "++",
                    "-",
                    "-.",
                    "*",
                    "*.",
                    "**",
                    "/",
                    "/.",
                    "^",
                    ">",
                    "<",
                    ">.",
                    "<.",
                    ">=",
                    "<=",
                    ">=.",
                    "<=.",
                    "==",
                    "/=",
                    "!",
                    "?",
                    "&",
                ),
            ),
    },
});
