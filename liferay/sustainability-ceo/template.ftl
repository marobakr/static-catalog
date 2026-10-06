<div id="sustainability-2026" class="sustainability-hero" aria-labelledby="sustainability-hero-title">
	<div class="sustainability-wave sustainability-wave-top" aria-hidden="true" style="background-image: url('${Wavetop.getData()}');">
	</div>
	<section id="sustainability-hero-panel" class="sustainability-hero-panel">
		<img class="sustainability-hero-background" src="${Herobackground.getData()}" alt="Hero background" aria-hidden="true">
		<div class="container sustainability-hero-content">
			<div class="sustainability-hero-copy">
				<h2 class="stroked-Year-Text h2-3x mb-3 font-weight-bold" style="font-family: vodafone; cursor: auto;" data-cursor="auto">${Heroeyebrow.getData()}</h2>
				<h1 id="sustainability-hero-title">${Herotitle.getData()}</h1>
				<#list Heroquote.getSiblings() as Heroquote>
					<p>${Heroquote.getData()}</p>
				</#list>
			</div>
			<div class="sustainability-hero-art" aria-hidden="true">
				<img src="${Heroart.getData()}" alt="Hero art">
			</div>
		</div>
	</section>
	<div class="sustainability-wave sustainability-wave-bottom" aria-hidden="true" style="background-image: url('${Wavebottom.getData()}');">
	</div>
</div>
