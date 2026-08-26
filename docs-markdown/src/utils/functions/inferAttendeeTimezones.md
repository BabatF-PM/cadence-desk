[**Cadence Desk Technical Documentation**](../../../README.md)

***

[Cadence Desk Technical Documentation](../../../modules.md) / [src/utils](../README.md) / inferAttendeeTimezones

# Function: inferAttendeeTimezones()

> **inferAttendeeTimezones**(`transcript`, `attendees`, `userProfiles?`, `hostTzOverride?`, `calendarTimezones?`): [`Attendee`](../interfaces/Attendee.md)[]

Defined in: [src/utils.ts:300](https://github.com/BabatF-PM/cadence-desk/blob/5e397fc8c6723c8c03181a96b59c8da0ca219350/src/utils.ts#L300)

Agent Chronos timezone resolution algorithm:
1. Google Calendar Free/Busy / Primary Calendar Timezone (if available)
2. Explicit timezone text in transcript
3. Timestamp-based relative calculation relative to host baseline
4. Fallback to saved Attendee Profiles
5. Fallback to existing or host timezone

## Parameters

### transcript

`string`

### attendees

[`Attendee`](../interfaces/Attendee.md)[]

### userProfiles?

`any`[] = `[]`

### hostTzOverride?

`string`

### calendarTimezones?

`Record`\<`string`, `string`\>

## Returns

[`Attendee`](../interfaces/Attendee.md)[]
