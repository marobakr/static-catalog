<section id="sherkety-about" class="bg-aluminium radius px-4 py-4" aria-labelledby="sherkety-about-title" data-node-id="3724:2161">
	<div class="container text-center">
		<div class="mb-5 about-intro">
			<h2 id="sherkety-about-title" class="font-bold h4-3x mb-4" data-node-id="3724:2163">${AboutTitle.getData()}</h2>
			<p class="font-regular h4-2x mb-0" data-node-id="3724:2164">${AboutDescription.getData()}</p>
		</div>
		<div class="mb-4 about-benefits">
			<h2 class="font-bold h4-3x mb-4" data-node-id="3724:2166">${BenefitsTitle.getData()}</h2>
			<p class="font-regular h4-2x mb-4" data-node-id="3724:2167">${BenefitsDescription.getData()}</p>
			<div class="row justify-content-center benefit-card">
				<#list BenefitCard.getSiblings() as BenefitCard>
					<div class="col-12 col-md-4 d-flex flex-column align-items-center justify-content-center py-2 mb-3">
						<img class="mb-3" src="${BenefitCard.Icon.getData()}" alt="Mobile Number" style="width: 75px; height: 75px;">
						<h3 class="font-bold h4-2x mb-2" data-node-id="3724:2172">${BenefitCard.Title.getData()}</h3>
						<p class="font-regular mb-0" data-node-id="3724:2174">${BenefitCard.Description.getData()}</p>
					</div>
				</#list>
			</div>
		</div>
	</div>
</section>
