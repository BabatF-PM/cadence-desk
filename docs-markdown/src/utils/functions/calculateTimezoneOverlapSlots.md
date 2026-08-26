[**Cadence Desk Technical Documentation**](../../../README.md)

***

[Cadence Desk Technical Documentation](../../../modules.md) / [src/utils](../README.md) / calculateTimezoneOverlapSlots

# Function: calculateTimezoneOverlapSlots()

> **calculateTimezoneOverlapSlots**(`attendees`, `baseDateOrFreeBusy?`, `durationMinutes?`, `freeBusyResults?`, `isExplicitUserTrigger?`): [`ProposedSlot`](../interfaces/ProposedSlot.md)[]

Defined in: [src/utils.ts:465](https://github.com/BabatF-PM/cadence-desk/blob/5e397fc8c6723c8c03181a96b59c8da0ca219350/src/utils.ts#L465)

Calculates timezone-overlap slots for a list of attendees.

## Parameters

### attendees

[`Attendee`](../interfaces/Attendee.md)[]

List of attendees with timezones

### baseDateOrFreeBusy?

`any`

### durationMinutes?

`number` = `30`

Preferred meeting duration (e.g., 30, 45, 60)

### freeBusyResults?

`Record`\<`string`, \{ `busyBlocks`: `object`[]; \}\>

### isExplicitUserTrigger?

`boolean` = `false`

## Returns

[`ProposedSlot`](../interfaces/ProposedSlot.md)[]

Array of the top 3 best proposed slots
