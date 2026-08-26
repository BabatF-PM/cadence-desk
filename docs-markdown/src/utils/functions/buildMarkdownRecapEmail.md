[**Cadence Desk Technical Documentation**](../../../README.md)

***

[Cadence Desk Technical Documentation](../../../modules.md) / [src/utils](../README.md) / buildMarkdownRecapEmail

# Function: buildMarkdownRecapEmail()

> **buildMarkdownRecapEmail**(`title`, `summary`, `keyTopics`, `actionItems`, `suggestedAgenda`, `selectedSlot`, `durationMinutes`, `attendees`): `string`

Defined in: [src/utils.ts:828](https://github.com/BabatF-PM/cadence-desk/blob/5e397fc8c6723c8c03181a96b59c8da0ca219350/src/utils.ts#L828)

Generates the clean markdown email body.

## Parameters

### title

`string`

### summary

`string`

### keyTopics

`string`[]

### actionItems

`object`[]

### suggestedAgenda

`string`[]

### selectedSlot

[`ProposedSlot`](../interfaces/ProposedSlot.md)

### durationMinutes

`number`

### attendees

[`Attendee`](../interfaces/Attendee.md)[]

## Returns

`string`
