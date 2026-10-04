# Tech stack

- Language: TypeScript (workspace currently 5.8.x)
- UI framework: Angular 19
- Promo architecture: Mixed patterns across promos (legacy NgModule + routing modules and newer Routes files with loadComponent)
- Styling: SCSS (global partial system in src/scss plus component-level SCSS)
- API: REST-style backend integration through feature services and mapping utilities
- HTTP client: Angular HttpClient in app/feature services
- Reactive layer: RxJS 7 with Observable-based service state
- Internationalization: @ngx-translate/core
- Testing: Karma + Jasmine (service/component specs)
- Build and tooling: Angular CLI scripts (ng serve, ng build, ng lint, ng test)
- Package manager: npm
