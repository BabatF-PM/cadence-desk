[**Cadence Desk Technical Documentation**](../../../../README.md)

***

[Cadence Desk Technical Documentation](../../../../modules.md) / [src/components/EmailConnectionManager](../README.md) / EmailConnectionManagerProps

# Interface: EmailConnectionManagerProps

Defined in: [src/components/EmailConnectionManager.tsx:22](https://github.com/BabatF-PM/cadence-desk/blob/5e397fc8c6723c8c03181a96b59c8da0ca219350/src/components/EmailConnectionManager.tsx#L22)

## Properties

### currentUserEmail

> **currentUserEmail**: `string`

Defined in: [src/components/EmailConnectionManager.tsx:26](https://github.com/BabatF-PM/cadence-desk/blob/5e397fc8c6723c8c03181a96b59c8da0ca219350/src/components/EmailConnectionManager.tsx#L26)

***

### driveUser

> **driveUser**: `any`

Defined in: [src/components/EmailConnectionManager.tsx:29](https://github.com/BabatF-PM/cadence-desk/blob/5e397fc8c6723c8c03181a96b59c8da0ca219350/src/components/EmailConnectionManager.tsx#L29)

***

### emailConnectionType

> **emailConnectionType**: `"smtp"` \| `"google"`

Defined in: [src/components/EmailConnectionManager.tsx:30](https://github.com/BabatF-PM/cadence-desk/blob/5e397fc8c6723c8c03181a96b59c8da0ca219350/src/components/EmailConnectionManager.tsx#L30)

***

### googleSignIn

> **googleSignIn**: () => `Promise`\<`any`\>

Defined in: [src/components/EmailConnectionManager.tsx:38](https://github.com/BabatF-PM/cadence-desk/blob/5e397fc8c6723c8c03181a96b59c8da0ca219350/src/components/EmailConnectionManager.tsx#L38)

#### Returns

`Promise`\<`any`\>

***

### googleSignOut

> **googleSignOut**: () => `Promise`\<`void`\>

Defined in: [src/components/EmailConnectionManager.tsx:39](https://github.com/BabatF-PM/cadence-desk/blob/5e397fc8c6723c8c03181a96b59c8da0ca219350/src/components/EmailConnectionManager.tsx#L39)

#### Returns

`Promise`\<`void`\>

***

### isAuthenticated

> **isAuthenticated**: `boolean`

Defined in: [src/components/EmailConnectionManager.tsx:23](https://github.com/BabatF-PM/cadence-desk/blob/5e397fc8c6723c8c03181a96b59c8da0ca219350/src/components/EmailConnectionManager.tsx#L23)

***

### isEmailConnected

> **isEmailConnected**: `boolean`

Defined in: [src/components/EmailConnectionManager.tsx:27](https://github.com/BabatF-PM/cadence-desk/blob/5e397fc8c6723c8c03181a96b59c8da0ca219350/src/components/EmailConnectionManager.tsx#L27)

***

### isGoogleConnected

> **isGoogleConnected**: `boolean`

Defined in: [src/components/EmailConnectionManager.tsx:28](https://github.com/BabatF-PM/cadence-desk/blob/5e397fc8c6723c8c03181a96b59c8da0ca219350/src/components/EmailConnectionManager.tsx#L28)

***

### isGuestMode?

> `optional` **isGuestMode?**: `boolean`

Defined in: [src/components/EmailConnectionManager.tsx:24](https://github.com/BabatF-PM/cadence-desk/blob/5e397fc8c6723c8c03181a96b59c8da0ca219350/src/components/EmailConnectionManager.tsx#L24)

***

### onOpenLoginModal

> **onOpenLoginModal**: () => `void`

Defined in: [src/components/EmailConnectionManager.tsx:49](https://github.com/BabatF-PM/cadence-desk/blob/5e397fc8c6723c8c03181a96b59c8da0ca219350/src/components/EmailConnectionManager.tsx#L49)

#### Returns

`void`

***

### onOpenPrivacy?

> `optional` **onOpenPrivacy?**: () => `void`

Defined in: [src/components/EmailConnectionManager.tsx:50](https://github.com/BabatF-PM/cadence-desk/blob/5e397fc8c6723c8c03181a96b59c8da0ca219350/src/components/EmailConnectionManager.tsx#L50)

#### Returns

`void`

***

### onOpenTerms?

> `optional` **onOpenTerms?**: () => `void`

Defined in: [src/components/EmailConnectionManager.tsx:51](https://github.com/BabatF-PM/cadence-desk/blob/5e397fc8c6723c8c03181a96b59c8da0ca219350/src/components/EmailConnectionManager.tsx#L51)

#### Returns

`void`

***

### setAgentLogs

> **setAgentLogs**: `Dispatch`\<`SetStateAction`\<`string`[]\>\>

Defined in: [src/components/EmailConnectionManager.tsx:48](https://github.com/BabatF-PM/cadence-desk/blob/5e397fc8c6723c8c03181a96b59c8da0ca219350/src/components/EmailConnectionManager.tsx#L48)

***

### setDriveAccessToken

> **setDriveAccessToken**: (`token`) => `void`

Defined in: [src/components/EmailConnectionManager.tsx:41](https://github.com/BabatF-PM/cadence-desk/blob/5e397fc8c6723c8c03181a96b59c8da0ca219350/src/components/EmailConnectionManager.tsx#L41)

#### Parameters

##### token

`string`

#### Returns

`void`

***

### setDriveFiles

> **setDriveFiles**: (`files`) => `void`

Defined in: [src/components/EmailConnectionManager.tsx:42](https://github.com/BabatF-PM/cadence-desk/blob/5e397fc8c6723c8c03181a96b59c8da0ca219350/src/components/EmailConnectionManager.tsx#L42)

#### Parameters

##### files

`any`[]

#### Returns

`void`

***

### setDriveUser

> **setDriveUser**: (`user`) => `void`

Defined in: [src/components/EmailConnectionManager.tsx:40](https://github.com/BabatF-PM/cadence-desk/blob/5e397fc8c6723c8c03181a96b59c8da0ca219350/src/components/EmailConnectionManager.tsx#L40)

#### Parameters

##### user

`any`

#### Returns

`void`

***

### setEmailConnectionType

> **setEmailConnectionType**: (`type`) => `void`

Defined in: [src/components/EmailConnectionManager.tsx:31](https://github.com/BabatF-PM/cadence-desk/blob/5e397fc8c6723c8c03181a96b59c8da0ca219350/src/components/EmailConnectionManager.tsx#L31)

#### Parameters

##### type

`"smtp"` \| `"google"`

#### Returns

`void`

***

### setError

> **setError**: (`msg`) => `void`

Defined in: [src/components/EmailConnectionManager.tsx:47](https://github.com/BabatF-PM/cadence-desk/blob/5e397fc8c6723c8c03181a96b59c8da0ca219350/src/components/EmailConnectionManager.tsx#L47)

#### Parameters

##### msg

`string`

#### Returns

`void`

***

### setGmailConnectionWarning

> **setGmailConnectionWarning**: (`msg`) => `void`

Defined in: [src/components/EmailConnectionManager.tsx:45](https://github.com/BabatF-PM/cadence-desk/blob/5e397fc8c6723c8c03181a96b59c8da0ca219350/src/components/EmailConnectionManager.tsx#L45)

#### Parameters

##### msg

`string`

#### Returns

`void`

***

### setPreLoginWarning

> **setPreLoginWarning**: (`msg`) => `void`

Defined in: [src/components/EmailConnectionManager.tsx:46](https://github.com/BabatF-PM/cadence-desk/blob/5e397fc8c6723c8c03181a96b59c8da0ca219350/src/components/EmailConnectionManager.tsx#L46)

#### Parameters

##### msg

`string`

#### Returns

`void`

***

### setSmtpConfig

> **setSmtpConfig**: `Dispatch`\<`SetStateAction`\<[`SmtpConfig`](SmtpConfig.md)\>\>

Defined in: [src/components/EmailConnectionManager.tsx:33](https://github.com/BabatF-PM/cadence-desk/blob/5e397fc8c6723c8c03181a96b59c8da0ca219350/src/components/EmailConnectionManager.tsx#L33)

***

### setSmtpConfigSaved

> **setSmtpConfigSaved**: (`saved`) => `void`

Defined in: [src/components/EmailConnectionManager.tsx:35](https://github.com/BabatF-PM/cadence-desk/blob/5e397fc8c6723c8c03181a96b59c8da0ca219350/src/components/EmailConnectionManager.tsx#L35)

#### Parameters

##### saved

`boolean`

#### Returns

`void`

***

### setSmtpLogs

> **setSmtpLogs**: `Dispatch`\<`SetStateAction`\<`string`[]\>\>

Defined in: [src/components/EmailConnectionManager.tsx:44](https://github.com/BabatF-PM/cadence-desk/blob/5e397fc8c6723c8c03181a96b59c8da0ca219350/src/components/EmailConnectionManager.tsx#L44)

***

### setSmtpSaveSuccessMessage

> **setSmtpSaveSuccessMessage**: (`msg`) => `void`

Defined in: [src/components/EmailConnectionManager.tsx:37](https://github.com/BabatF-PM/cadence-desk/blob/5e397fc8c6723c8c03181a96b59c8da0ca219350/src/components/EmailConnectionManager.tsx#L37)

#### Parameters

##### msg

`string`

#### Returns

`void`

***

### setSmtpStatus

> **setSmtpStatus**: (`status`) => `void`

Defined in: [src/components/EmailConnectionManager.tsx:43](https://github.com/BabatF-PM/cadence-desk/blob/5e397fc8c6723c8c03181a96b59c8da0ca219350/src/components/EmailConnectionManager.tsx#L43)

#### Parameters

##### status

`any`

#### Returns

`void`

***

### smtpConfig

> **smtpConfig**: [`SmtpConfig`](SmtpConfig.md)

Defined in: [src/components/EmailConnectionManager.tsx:32](https://github.com/BabatF-PM/cadence-desk/blob/5e397fc8c6723c8c03181a96b59c8da0ca219350/src/components/EmailConnectionManager.tsx#L32)

***

### smtpConfigSaved

> **smtpConfigSaved**: `boolean`

Defined in: [src/components/EmailConnectionManager.tsx:34](https://github.com/BabatF-PM/cadence-desk/blob/5e397fc8c6723c8c03181a96b59c8da0ca219350/src/components/EmailConnectionManager.tsx#L34)

***

### smtpSaveSuccessMessage

> **smtpSaveSuccessMessage**: `string`

Defined in: [src/components/EmailConnectionManager.tsx:36](https://github.com/BabatF-PM/cadence-desk/blob/5e397fc8c6723c8c03181a96b59c8da0ca219350/src/components/EmailConnectionManager.tsx#L36)

***

### user?

> `optional` **user?**: `object`

Defined in: [src/components/EmailConnectionManager.tsx:25](https://github.com/BabatF-PM/cadence-desk/blob/5e397fc8c6723c8c03181a96b59c8da0ca219350/src/components/EmailConnectionManager.tsx#L25)

#### email?

> `optional` **email?**: `string`

#### name?

> `optional` **name?**: `string`
