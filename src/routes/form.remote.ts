import { form } from '$app/server';
import { PublicSchema } from './form';

export const submitEmail = form(PublicSchema, async (data) => {
	await new Promise((resolve) => setTimeout(resolve, 10_000));
	console.log(data);
});
