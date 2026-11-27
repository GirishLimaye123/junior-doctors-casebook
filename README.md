# Junior Doctors' Clinic: casebook

A small Next.js site for the home medicine class. Students log in, see each week's case, watch the videos, take the quizzes and upload photos of their paper case files. The teacher unlocks answers after class and sees scores and uploads.

## Setup on Vercel
1. Create a Vercel project from this repo (framework: Next.js).
2. Add a **Blob** store to the project (Storage → Blob). This adds `BLOB_READ_WRITE_TOKEN` automatically.
3. Add environment variables:
   - `USERS`: JSON of logins, e.g. `{"ari":{"password":"...","name":"Ari","role":"student"},"girish":{"password":"...","name":"Girish","role":"teacher"}}`
   - `SESSION_SECRET`: any long random string
4. Deploy. Then log in as the teacher and upload the case video(s) in the Teacher view.

## Adding a new case
Add a block to `content/cases.js` (copy an existing one) and redeploy. Anything with `afterUnlock: true` stays hidden until the teacher presses "Unlock answer".
