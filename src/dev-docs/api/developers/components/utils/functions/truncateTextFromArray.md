[**Documentation**](../../../../README.md)

***

[Documentation](../../../../README.md) / [developers/components/utils](../README.md) / truncateTextFromArray

# Function: truncateTextFromArray()

> **truncateTextFromArray**(`textArray`, `maxLength`, `ellipsis`): `string`

Defined in: [src/developers/components/utils.ts:37](https://github.com/euaED/docs-zh-cn/blob/30337107e6af81d2894038819aa60a56efb8f7aa/src/developers/components/utils.ts#L37)

Truncate a combined string from an array of text to a specified length.

## Parameters

### textArray

`string`[]

The array of strings to combine and truncate.

### maxLength

`number`

The maximum allowed length of the resulting string.

### ellipsis

`string` = `'...'`

The string to append to truncated text, defaulting to '...'.

## Returns

`string`

The truncated string with ellipsis if truncation occurs.
