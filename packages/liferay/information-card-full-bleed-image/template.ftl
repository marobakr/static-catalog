<div class="vf-root">
	<article class="relative flex aspect-[394.67/379] w-full max-w-[394px] flex-col items-start justify-end overflow-clip rounded-[24px] text-[color:var(--vf-color-text-on-dark)]">
		<div class="absolute inset-y-0 left-1/2 h-full w-auto -translate-x-1/2 aspect-[3/2]" aria-hidden="true">
			<img class="block h-full w-full object-cover" src="${VfInformationCardImage.getData()}" alt="Vf Information Card Image">
		</div>
		<div class="vf-information-card__scrim"></div>
		<div class="relative z-[1] flex w-full flex-col items-start gap-4 px-6 py-8">
			<div class="flex w-full flex-col gap-2">
				<h3 class="m-0 font-[family-name:var(--vf-font-family)] text-[18px] font-medium leading-[1.15] text-[color:var(--vf-color-text-on-dark)] [overflow-wrap:anywhere]">${VfInformationCardTitle.getData()}</h3>
				<p class="m-0 font-[family-name:var(--vf-font-family)] text-sm font-normal leading-[1.15] text-[color:var(--vf-color-text-on-dark)] opacity-80 [overflow-wrap:anywhere]">${VfInformationCardDescription.getData()}</p>
			</div>
			<a class="inline-flex items-center gap-1 self-start font-[family-name:var(--vf-font-family)] text-base font-medium leading-[1.15] text-[color:var(--vf-color-text-on-dark)] no-underline cursor-pointer focus-visible:rounded-[4px] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--vf-color-focus)] vf-information-card__cta" href="${VfInformationCardCtaUrl.getData()}">
				<span class="underline [text-underline-position:from-font] vf-information-card__cta-label">${VfInformationCardCtaLabel.getData()}</span>
				<span class="vf-information-card__cta-icon" aria-hidden="true"></span>
			</a>
		</div>
	</article>
</div>
