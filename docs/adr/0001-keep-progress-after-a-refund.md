# Keep Progress after a Refund

When a Refund Request is approved, the learner loses access to the course, unless their own purchase or a team seat they claimed still entitles them to it. We keep their Progress indefinitely, along with their ratings and comments. The limit on how much a learner can watch before asking for a Refund is measured from Progress, so deleting it would let someone watch up to the limit, get a Refund, buy again and repeat until they had seen the whole course for free.

## Considered Options

- **Delete Progress on approval**: a clean break, but it can't be undone, it resets the watch limit, and a learner who buys again has to start over.
- **Keep Progress for a fixed time, then delete it**: only delays the same loophole, and needs a scheduled cleanup we don't otherwise have.

## Consequences

- Progress without access is expected. It is not orphaned data to clean up.
- A learner who buys again resumes where they left off, but what they watched before still counts towards the limit, so they may have little or no room for another Refund.
- Deleting personal data at a learner's request is a separate process, and has to account for the watch limit.
