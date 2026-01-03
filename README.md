# GIScript Language Support for VS Code

This extension provides rich language support for GIScript programming language.

## Features

- **Syntax Highlighting**: Full support for GIScript syntax
- **IntelliSense**: Smart code completion and suggestions
- **Code Formatting**: Automatic code formatting with customizable options
- **Snippets**: Useful code snippets for common patterns
- **Error Checking**: Real-time syntax error detection
- **Symbol Navigation**: Go to definition, find references

## Installation

1. Open VS Code
2. Press `Ctrl+P` or `Cmd+P`
3. Type `ext install giscript-language`
4. Press Enter

## Usage

### Basic Features

- Open any `.gis` file to activate the extension
- Use `Ctrl+Space` for code completion
- Use `Shift+Alt+F` to format the current document
- Right-click and select "Format Document" for formatting options

### Configuration

Add these settings to your VS Code settings.json:

```json
{
  "giscript.format.enabled": true,
  "giscript.format.indentSize": 4,
  "giscript.diagnostics.enabled": true,
  "giscript.completion.enabled": true
}