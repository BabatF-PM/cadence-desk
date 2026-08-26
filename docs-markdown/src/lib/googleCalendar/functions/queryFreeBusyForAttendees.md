[**Cadence Desk Technical Documentation**](../../../../README.md)

***

[Cadence Desk Technical Documentation](../../../../modules.md) / [src/lib/googleCalendar](../README.md) / queryFreeBusyForAttendees

# Function: queryFreeBusyForAttendees()

> **queryFreeBusyForAttendees**(`accessTokenOrAttendees`, `emailsOrDates?`, `timeMin?`, `timeMax?`): `Promise`\<`Record`\<`string`, [`FreeBusyResult`](../interfaces/FreeBusyResult.md)\>\>

Defined in: [src/lib/googleCalendar.ts:66](https://github.com/BabatF-PM/cadence-desk/blob/5e397fc8c6723c8c03181a96b59c8da0ca219350/src/lib/googleCalendar.ts#L66)

Queries Google Calendar Free/Busy API for a list of attendee email addresses.
Resilient against private calendars, missing permissions, or network failures.

## Parameters

### accessTokenOrAttendees

`string` \| `any`[]

### emailsOrDates?

`any`

### timeMin?

`Date`

Start of range date

### timeMax?

`Date`

End of range date

## Returns

`Promise`\<`Record`\<`string`, [`FreeBusyResult`](../interfaces/FreeBusyResult.md)\>\>

Map of email to FreeBusyResult
