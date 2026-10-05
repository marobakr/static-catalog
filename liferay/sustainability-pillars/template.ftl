<section id="sustainability-pillars" class="sustainability-pillars" aria-labelledby="sustainability-pillars-title">
	<div class="sustainability-pillars-background" aria-hidden="true" style="background-image: url('${Pillarsbackground.getData()}');">
	</div>
	<h2 class="stroked-Year-Text h2-3x mb-3 font-weight-bold text-center" style="font-family: vodafone; cursor: auto;" data-cursor="auto">${Pillarslabel.getData()}</h2>
	<div class="sustainability-pillars-container">
		<div class="sustainability-pillars-intro">
			<h3>${Pillarstitle.getData()}</h3>
			<p>${Pillarsdescription.getData()}</p>
		</div>
		<div class="sustainability-pillar-list">
			<#list SustainabilityPillar.getSiblings() as SustainabilityPillar>
				<article class="sustainability-pillar-card">
					<div class="sustainability-pillar-image">
						<img src="${SustainabilityPillar.Pillarimage.getData()}" alt="People connected through technology">
					</div>
					<div class="sustainability-pillar-card-body">
						<h4>${SustainabilityPillar.Pillartitle.getData()}</h4>
						<p>${SustainabilityPillar.Pillardescription.getData()}</p>
						<a class="sustainability-pillar-arrow" href="${SustainabilityPillar.PillarlinkUrl.getData()}" aria-label="${SustainabilityPillar.Pillarlink.getData()}">
							<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" style="display:block">
								<path d="M9 5l7 7-7 7" stroke="#E60000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
							</svg>
						</a>
					</div>
				</article>
			</#list>
		</div>
	</div>
</section>
