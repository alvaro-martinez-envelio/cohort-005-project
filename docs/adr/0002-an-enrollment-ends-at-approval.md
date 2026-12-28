# An Enrollment ends when the Refund Request is approved

The buyer keeps their Enrollment while their Refund Request is Open and loses it the moment a Platform Admin approves it, not when the money is sent.

## Considered Options

- **When the request is raised**: rejected, because a buyer whose request is declined would have been locked out for nothing.
- **When the money is sent**: rejected, because a payment that fails would leave the buyer with both an Enrollment and an Approved Refund Request, and it would tie the Enrollment to money movement that is handled separately.
