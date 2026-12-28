<section id="sherkety-partners" aria-labelledby="sherkety-partners-title" data-node-id="3699:57655">
	<div class="container text-center">
		<h2 id="sherkety-partners-title" class="font-bold h4-3x mb-4" data-node-id="3699:57657">${Partnerstitle.getData()}</h2>
		<div class="row justify-content-center align-items-center mb-4" data-node-id="3699:57658">
			<#list Partnerlogo.getSiblings() as Partnerlogo>
				<img class="col-12 col-md-4 img-fluid d-block mx-auto py-2 mb-3" src="${Partnerlogo.getData()}" alt="Partner" data-node-id="3699:57660" style="max-height: 105px;">
			</#list>
			<div class="col-12 col-md-4 d-flex align-items-center justify-content-center py-2 mb-3">
				<p class="font-bold h4-2x text-danger mb-0" data-node-id="3718:2038">${Morepartners.getData()}</p>
			</div>
		</div>
	</div>
</section>
