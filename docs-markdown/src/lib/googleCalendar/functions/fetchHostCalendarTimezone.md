[**Cadence Desk Technical Documentation**](../../../../README.md)

***

[Cadence Desk Technical Documentation](../../../../modules.md) / [src/lib/googleCalendar](../README.md) / fetchHostCalendarTimezone

# Function: fetchHostCalendarTimezone()

> **fetchHostCalendarTimezone**(`accessToken`): `Promise`\<`string`\>

Defined in: [src/lib/googleCalendar.ts:22](https://github.com/BabatF-PM/cadence-desk/blob/5e397fc8c6723c8c03181a96b59c8da0ca219350/src/lib/googleCalendar.ts#L22)

Queries Google Calendar Settings API to fetch the host's primary timezone setting.

## Parameters

### accessToken

`string`

Valid Google OAuth access token with calendar.readonly scope

## Returns

`Promise`\<`string`\>

Timezone string (e.g. "America/Los_Angeles") or null if failed/unavailable
