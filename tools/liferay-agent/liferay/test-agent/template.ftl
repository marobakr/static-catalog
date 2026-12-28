<section id="test-agent" class="section">
	<div class="container">
		<div class="row">
			<#list Row.getSiblings() as Row>
				<div class="col">
					<div class="card radius shadow-sm">
						<h2>${Row.H2.getData()}</h2>
						<div class="paragraphs">
							<#list Row.P.getSiblings() as P>
								<p>${P.getData()}</p>
							</#list>
						</div>
						<div>
							<a href="test1.html" class="btn btn-primary">${Row.BtnPrimary.getData()}</a>
						</div>
					</div>
				</div>
			</#list>
		</div>
	</div>
</section>
