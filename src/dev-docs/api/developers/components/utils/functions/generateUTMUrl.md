[**Documentation**](../../../../README.md)

***

[Documentation](../../../../README.md) / [developers/components/utils](../README.md) / generateUTMUrl

# Function: generateUTMUrl()

> **generateUTMUrl**(`baseUrl`, `page`, `utmSource`, `utmMedium`): `string`

Defined in: [src/developers/components/utils.ts:9](https://github.com/euaED/docs-zh-cn/blob/30337107e6af81d2894038819aa60a56efb8f7aa/src/developers/components/utils.ts#L9)

Generate a UTM-encoded URL for tracking purposes.

## Parameters

### baseUrl

`string`

The base URL to append UTM parameters to.

### page

`string` = `'/developers/'`

The page path to be used for the UTM campaign.

### utmSource

`string` = `'partnership'`

The UTM source parameter.

### utmMedium

`string` = `'vuejs'`

The UTM medium parameter.

## Returns

`string`

The full URL with UTM parameters.
