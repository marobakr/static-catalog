<section id="sustainability-assurance" class="sustainability-assurance" aria-labelledby="sustainability-assurance-title">
	<h2 class="stroked-Year-Text h2-3x mb-3 font-weight-bold text-center" style="font-family: vodafone; cursor: auto;" data-cursor="auto">${Assurancelabel.getData()}</h2>
	<div class="sustainability-assurance-container">
		<div class="sustainability-assurance-card">
			<div class="sustainability-assurance-image">
				<img src="${Assuranceimage.getData()}" alt="A person taking a photo of a mountain landscape">
			</div>
			<div class="sustainability-assurance-copy">
				<h3>${Assurancetitle.getData()}</h3>
				<p>
					<span>${Assurancedescription.getData()}</span>
					<span class="sustainability-assurance-links">
						<#list SustainabilityAssuranceLinks.getSiblings() as SustainabilityAssuranceLinks>
							<span class="sustainability-assurance-link">
								<a href="${SustainabilityAssuranceLinks.AssurancelinkUrl.getData()}">${SustainabilityAssuranceLinks.Assurancelink.getData()}</a>
							</span>
						</#list>
					</span>
				</p>
				<a class="sustainability-assurance-button" href="${AssurancectaUrl.getData()}" target="_blank" rel="noopener">${Assurancecta.getData()}</a>
			</div>
		</div>
	</div>
</section>
