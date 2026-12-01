(line_comment) @comment
(block_comment) @comment
(include) @keyword.directive

(keyword) @keyword
(identifier) @variable
(wildcard) @variable
(upper_identifier) @constructor

((upper_identifier) @type.builtin
  (#any-of? @type.builtin "Int" "Float" "Char" "Void" "Dual" "Skip" "Close" "Wait"
    "Bool" "String"))

(source_file (keyword) @_declaration . (upper_identifier) @type
  (#any-of? @_declaration "type" "data"))

[
  (string)
  (multiline_string)
  (character)
] @string

(escape) @string.escape
(number) @number
(operator) @operator

["(" ")" "[" "]" "]'" "{" "}"] @punctuation.bracket
["," ":"] @punctuation.delimiter
