<div class="vf-root">
	<div>
		<div class="vf-accordion vf-accordion--on-dark">
			<#list VfAccordionOnDark.getSiblings() as VfAccordionOnDark>
				<div class="vf-accordion__item">
					<h3 class="vf-accordion__heading">
						<button type="button" class="vf-accordion__trigger" id="vf-acc-1-0-t" aria-expanded="true" aria-controls="vf-acc-1-0-p">
							<span class="vf-accordion__label-group">
								<span class="vf-accordion__text">
									<span class="vf-accordion__title">${VfAccordionOnDark.VfAccordionTitle.getData()}</span>
								</span>
							</span>
							<span class="vf-accordion__chevron" aria-hidden="true"></span>
						</button>
					</h3>
					<div class="vf-accordion__panel" id="vf-acc-1-0-p" role="region" aria-labelledby="vf-acc-1-0-t">${VfAccordionOnDark.VfAccordionPanel.getData()}</div>
				</div>
			</#list>
		</div>
	</div>
</div>
