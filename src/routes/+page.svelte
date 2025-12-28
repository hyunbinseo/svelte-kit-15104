<script lang="ts">
	import { PublicSchema } from './form';
	import { submitEmail } from './form.remote';
</script>

<form
	{...submitEmail.preflight(PublicSchema)}
	onchange={(e) => {
		// difference in fieldset disabled attribute
		// only disabled in async + submit with enter
		console.log(e.currentTarget);
		submitEmail.validate({ preflightOnly: true });
	}}
>
	<fieldset disabled={!!submitEmail.pending}>
		<label>
			<span>Email</span>
			<input {...submitEmail.fields.email.as('email')} />
		</label>
		<ul>
			{#each submitEmail.fields.email.issues() as issue}
				<li>{issue.message}</li>
			{/each}
		</ul>
		<button>Submit</button>
	</fieldset>
</form>
