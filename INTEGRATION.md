# SAN website: integration API

For the ATS / Career Connect AI team. Base URL: `https://<website-domain>/api/integration`

Every request needs this header. The key is shared privately. Keep it on your server, never in browser code.

```
X-API-Key: <key>
```

## Get job applications

`GET /applications?since=2026-12-24T00:00:00.000Z`

Returns up to 100 applications received after `since` (leave it out to start from the first), oldest first.

```json
{
  "ok": true,
  "applications": [
    { "id": "665f...", "receivedAt": "2026-12-24T09:12:00.000Z", "name": "...", "email": "...", "phone": "...", "details": { }, "hasResume": true }
  ],
  "next": "2026-12-24T09:12:00.000Z",
  "more": false
}
```

Save `next` and send it as `since` next time. If `more` is `true`, call again right away.

## Download a resume

`GET /applications/{id}/resume`

## Add or update a job on the website

`POST /jobs` with JSON. Sending the same `externalId` again updates that job.

```json
{ "externalId": "ATS-1024", "title": "CAD Engineer", "field": "Automotive", "client": "", "location": "Coimbatore",
  "experience": "3-5 Years", "employmentType": "Full time", "description": "...", "closesAt": "2027-01-31", "active": true }
```

`externalId`, `title` and `field` are required. `externalId` may use letters, numbers, `-` and `_`.

## Remove a job

`DELETE /jobs/{externalId}`

## Errors

`400` wrong data, `401` wrong key, `404` not found, `429` too many failed calls, `503` integration is off or the database is down.
