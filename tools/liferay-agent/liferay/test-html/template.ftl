<section class="section">
	<div class="container">
		<div class="row">
			<#list Row.getSiblings() as Row>
				<div class="col">
					<div class="card radius shadow-sm">
						<h2>${Row.H2.getData()}</h2>
						<p>${Row.P.getData()}</p>
						<p>${Row.P2.getData()}</p>
						<div>
							<a href="#" class="btn btn-primary">${Row.BtnPrimary.getData()}</a>
						</div>
					</div>
				</div>
			</#list>
		</div>
	</div>
</section>
