import { useMutation } from '@tanstack/react-query';
import { submitContact } from '../api/contact';

// Handles the contact form submission.
// Gives components: mutate, isPending, isSuccess, isError — no manual state needed.
export function useContact() {
  return useMutation({
    mutationFn: submitContact,
  });
}
