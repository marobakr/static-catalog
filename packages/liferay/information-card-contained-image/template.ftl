<div class="vf-root">
	<article class="flex w-full max-w-[394px] flex-col items-start justify-end gap-4 overflow-clip rounded-[24px] bg-[var(--vf-color-surface-transparent-dark)] p-6 text-[color:var(--vf-color-text-on-dark)]">
		<div class="aspect-[346/235] w-full overflow-hidden rounded-[16px]">
			<img class="block h-full w-full object-cover" src="${VfInformationCardImage.getData()}" alt="Vf Information Card Image">
		</div>
		<div class="flex w-full flex-col gap-2">
			<h3 class="m-0 font-[family-name:var(--vf-font-family)] text-[18px] font-medium leading-[1.15] text-[color:var(--vf-color-text-on-dark)] [overflow-wrap:anywhere]">${VfInformationCardTitle.getData()}</h3>
			<p class="m-0 font-[family-name:var(--vf-font-family)] text-sm font-normal leading-[1.15] text-[color:var(--vf-color-text-on-dark)] opacity-80 [overflow-wrap:anywhere]">${VfInformationCardDescription.getData()}</p>
		</div>
		<a class="inline-flex items-center gap-1 self-start font-[family-name:var(--vf-font-family)] text-base font-medium leading-[1.15] text-[color:var(--vf-color-text-on-dark)] no-underline cursor-pointer focus-visible:rounded-[4px] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--vf-color-focus)] vf-information-card__cta" href="${VfInformationCardCtaUrl.getData()}">
			<span class="underline [text-underline-position:from-font] vf-information-card__cta-label">${VfInformationCardCtaLabel.getData()}</span>
			<span class="vf-information-card__cta-icon" aria-hidden="true"></span>
		</a>
	</article>
</div>
