[**Cadence Desk Technical Documentation**](../../../../README.md)

***

[Cadence Desk Technical Documentation](../../../../modules.md) / [src/services/aiAssistantService](../README.md) / ActiveMeetingContext

# Interface: ActiveMeetingContext

Defined in: [src/services/aiAssistantService.ts:3](https://github.com/BabatF-PM/cadence-desk/blob/5e397fc8c6723c8c03181a96b59c8da0ca219350/src/services/aiAssistantService.ts#L3)

## Properties

### attendees?

> `optional` **attendees?**: `object`[]

Defined in: [src/services/aiAssistantService.ts:6](https://github.com/BabatF-PM/cadence-desk/blob/5e397fc8c6723c8c03181a96b59c8da0ca219350/src/services/aiAssistantService.ts#L6)

#### locationOrTimezone

> **locationOrTimezone**: `string`

#### name

> **name**: `string`

***

### extractedTasks?

> `optional` **extractedTasks?**: `object`[]

Defined in: [src/services/aiAssistantService.ts:5](https://github.com/BabatF-PM/cadence-desk/blob/5e397fc8c6723c8c03181a96b59c8da0ca219350/src/services/aiAssistantService.ts#L5)

#### assignee

> **assignee**: `string`

#### deadline?

> `optional` **deadline?**: `string`

#### priority?

> `optional` **priority?**: `string`

#### task

> **task**: `string`

***

### proposedSlots?

> `optional` **proposedSlots?**: `object`[]

Defined in: [src/services/aiAssistantService.ts:7](https://github.com/BabatF-PM/cadence-desk/blob/5e397fc8c6723c8c03181a96b59c8da0ca219350/src/services/aiAssistantService.ts#L7)

#### score

> **score**: `number`

#### slot

> **slot**: `string`

#### type

> **type**: `"Conflict"` \| `"Gold"` \| `"Silver"` \| `"Bronze"`

***

### rawTranscript?

> `optional` **rawTranscript?**: `string`

Defined in: [src/services/aiAssistantService.ts:4](https://github.com/BabatF-PM/cadence-desk/blob/5e397fc8c6723c8c03181a96b59c8da0ca219350/src/services/aiAssistantService.ts#L4)
