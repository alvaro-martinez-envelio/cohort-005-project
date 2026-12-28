/** A student on the roster who has lost their Enrollment but still has progress. */
export function isLapsed(student: { enrollmentId: number | null }): boolean {
  return student.enrollmentId === null;
}
