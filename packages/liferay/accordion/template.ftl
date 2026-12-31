<div class="vf-root">
	<div>
		<div class="flex flex-col gap-1 overflow-clip font-[family-name:var(--vf-font-family)] rounded-[24px] bg-[var(--vf-color-surface-elevated-dark)] vf-accordion--on-dark">
			<#list VfAccordionOnDark.getSiblings() as VfAccordionOnDark>
				<div class="box-border overflow-clip px-6 py-4 rounded-[24px] bg-transparent text-[color:var(--vf-color-text-on-dark)]" data-vf-accordion-item>
					<h3 class="m-0">
						<button type="button" class="m-0 flex w-full cursor-pointer items-center gap-4 border-0 bg-transparent p-0 text-start [font:inherit] text-inherit focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[color:var(--vf-color-focus)] vf-accordion__trigger" data-vf-accordion-trigger id="vf-acc-1-0-t" aria-expanded="true" aria-controls="vf-acc-1-0-p">
							<span class="flex min-w-0 flex-1 flex-col gap-0.5">
								<span class="flex items-center gap-2">
									<span class="text-base font-medium leading-[1.15] text-[color:var(--vf-color-text-on-dark)]">${VfAccordionOnDark.VfAccordionTitle.getData()}</span>
								</span>
							</span>
							<span class="vf-accordion__chevron" aria-hidden="true"></span>
						</button>
					</h3>
					<div class="pt-4 text-sm font-normal leading-[1.15] text-[color:var(--vf-color-neutral-400)] [&amp;[hidden]]:hidden" id="vf-acc-1-0-p" role="region" aria-labelledby="vf-acc-1-0-t">${VfAccordionOnDark.VfAccordionPanel.getData()}</div>
				</div>
			</#list>
		</div>
	</div>
</div>
