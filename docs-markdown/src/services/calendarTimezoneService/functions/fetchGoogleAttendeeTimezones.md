[**Cadence Desk Technical Documentation**](../../../../README.md)

***

[Cadence Desk Technical Documentation](../../../../modules.md) / [src/services/calendarTimezoneService](../README.md) / fetchGoogleAttendeeTimezones

# Function: fetchGoogleAttendeeTimezones()

> **fetchGoogleAttendeeTimezones**(`accessToken`, `attendeeEmails`): `Promise`\<`Record`\<`string`, `string`\>\>

Defined in: [src/services/calendarTimezoneService.ts:74](https://github.com/BabatF-PM/cadence-desk/blob/5e397fc8c6723c8c03181a96b59c8da0ca219350/src/services/calendarTimezoneService.ts#L74)

Fetches calendar timezone mappings for Google Calendar attendees.

## Parameters

### accessToken

`string`

### attendeeEmails

`string`[]

## Returns

`Promise`\<`Record`\<`string`, `string`\>\>
