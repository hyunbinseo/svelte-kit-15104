import { email, object, pipe, string } from 'valibot';

export const PublicSchema = object({ email: pipe(string(), email()) });
