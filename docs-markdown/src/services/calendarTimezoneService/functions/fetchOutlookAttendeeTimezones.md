[**Cadence Desk Technical Documentation**](../../../../README.md)

***

[Cadence Desk Technical Documentation](../../../../modules.md) / [src/services/calendarTimezoneService](../README.md) / fetchOutlookAttendeeTimezones

# Function: fetchOutlookAttendeeTimezones()

> **fetchOutlookAttendeeTimezones**(`accessToken`, `attendeeEmails`, `meetingStartTime?`, `meetingEndTime?`): `Promise`\<`Record`\<`string`, `string`\>\>

Defined in: [src/services/calendarTimezoneService.ts:32](https://github.com/BabatF-PM/cadence-desk/blob/5e397fc8c6723c8c03181a96b59c8da0ca219350/src/services/calendarTimezoneService.ts#L32)

Fetches mailbox working hours and timezones for Microsoft Graph attendees.

## Parameters

### accessToken

`string`

### attendeeEmails

`string`[]

### meetingStartTime?

`string`

### meetingEndTime?

`string`

## Returns

`Promise`\<`Record`\<`string`, `string`\>\>
