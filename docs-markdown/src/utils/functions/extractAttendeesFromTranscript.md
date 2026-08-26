[**Cadence Desk Technical Documentation**](../../../README.md)

***

[Cadence Desk Technical Documentation](../../../modules.md) / [src/utils](../README.md) / extractAttendeesFromTranscript

# Function: extractAttendeesFromTranscript()

> **extractAttendeesFromTranscript**(`text`, `userProfiles?`, `hostTzOverride?`): `Promise`\<[`Attendee`](../interfaces/Attendee.md)[]\>

Defined in: [src/utils.ts:896](https://github.com/BabatF-PM/cadence-desk/blob/5e397fc8c6723c8c03181a96b59c8da0ca219350/src/utils.ts#L896)

Parses raw text transcripts and extracts unique speakers/attendees automatically.
Parses both header attendee blocks (e.g. "Attendees: ...", "Participants: ...") and speaker lines (e.g. "Name [10:00 AM]: ...", "Name: ...").

## Parameters

### text

`string`

### userProfiles?

`any`[] = `[]`

### hostTzOverride?

`string`

## Returns

`Promise`\<[`Attendee`](../interfaces/Attendee.md)[]\>
