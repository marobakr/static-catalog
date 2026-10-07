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
						<a class="sustainability-pillar-arrow" href="${SustainabilityPillar.PillarlinkUrl.getData()}">${SustainabilityPillar.Pillarlink.getData()}</a>
					</div>
				</article>
			</#list>
		</div>
	</div>
</section>
