# Changelog

## [2026.12.8](https://github.com/mightea/MotoManager/compare/2026.12.7...2026.12.8) (2026-12-29)


### ✏️ Miscellaneous Chores

* update pnpm, parse5 and semver to patched versions ([d5892f8](https://github.com/mightea/MotoManager/commit/d5892f8daecc29e89f617ab4b6191cae2f17cdb3))

## [2026.12.7](https://github.com/mightea/MotoManager/compare/2026.12.6...2026.12.7) (2026-12-29)


### ✨ Features

* show and enter a motorcycle's distances in miles ([9cbe58a](https://github.com/mightea/MotoManager/commit/9cbe58a925911aaea1934c73f0121010a4016f46))


### 🐛 Bug Fixes

* update es-toolkit to a version without the template injection flaw ([3c785d4](https://github.com/mightea/MotoManager/commit/3c785d4043dc6b378a24216c66b18f57ff95b7c3))

## [2026.12.6](https://github.com/mightea/MotoManager/compare/2026.12.5...2026.12.6) (2026-12-23)


### 🐛 Bug Fixes

* do not count monitors with an unknown firmware as current ([90d83d2](https://github.com/mightea/MotoManager/commit/90d83d230bf1600282b3be9d88c47879d0be74c2))

## [2026.12.5](https://github.com/mightea/MotoManager/compare/2026.12.4...2026.12.5) (2026-12-23)


### ✨ Features

* show firmware changelogs and installed versions in the admin area ([4a42ab5](https://github.com/mightea/MotoManager/commit/4a42ab55144c9db3c6abd3464e10485cac26e4f3))

## [2026.12.4](https://github.com/mightea/MotoManager/compare/2026.12.3...2026.12.4) (2026-12-23)


### ✨ Features

* fit the battery chart range to the recorded history ([78c18b2](https://github.com/mightea/MotoManager/commit/78c18b294ce0331ec1af4c64abf53118316df0f5))
* publish and withdraw monitor firmware in the admin area ([39b7869](https://github.com/mightea/MotoManager/commit/39b78691ed8bbfa35255818ef4ad1af7841eacbf))


### 🐛 Bug Fixes

* show and edit very small exchange rates ([acefd89](https://github.com/mightea/MotoManager/commit/acefd89eb9b6a11c1d693987a031c4005cb2333d))

## [2026.12.3](https://github.com/mightea/MotoManager/compare/2026.12.2...2026.12.3) (2026-12-21)


### ✨ Features

* firmware upload for battery monitors in settings ([3d4f22a](https://github.com/mightea/MotoManager/commit/3d4f22a1e1c8e9682fdf5b273fd08b086edc9132))

## [2026.12.2](https://github.com/mightea/MotoManager/compare/2026.12.1...2026.12.2) (2026-12-21)


### ✨ Features

* mark charger, running and engine starts in the battery chart ([371ab28](https://github.com/mightea/MotoManager/commit/371ab28ab528de29fdb3666d48cccb508cfdd459))
* show the battery of a moto-monitor on the motorcycle pages ([59d65d3](https://github.com/mightea/MotoManager/commit/59d65d3b0c35ce4dc921c07fb4b91fbde297eb8b))

## [2026.12.1](https://github.com/mightea/MotoManager/compare/2026.12.0...2026.12.1) (2026-12-20)


### 🐛 Bug Fixes

* serve a strict CSP and security headers, bump vulnerable deps ([865aa8f](https://github.com/mightea/MotoManager/commit/865aa8fe5a8949244975c2fd016689c19f8870c5))


### ✏️ Miscellaneous Chores

* mention motorcycles and previous owners in the API token write scope ([d067c06](https://github.com/mightea/MotoManager/commit/d067c068f3616ed05a1b4916c78ba704598df025))

## [2026.12.0](https://github.com/mightea/MotoManager/compare/2026.11.6...2026.12.0) (2026-12-04)


### ✨ Features

* add garage name filter and jump-to command bar ([e7794e8](https://github.com/mightea/MotoManager/commit/e7794e85d9226d79e128942e6274261dd8fbcc64))
* cache API reads with TanStack Query and prefetch on hover ([e370a7c](https://github.com/mightea/MotoManager/commit/e370a7cee585e74738d25c15e844f6a3b818d146))
* remove server selector from login ([ed63af9](https://github.com/mightea/MotoManager/commit/ed63af9fb23a5f76cd1628e1c8abd08bf708bd3d))


### 🐛 Bug Fixes

* keep part cards inside the screen on mobile ([6afd9a8](https://github.com/mightea/MotoManager/commit/6afd9a89862bc11cf674f982a0b42a2d11a59409))
* reload bike data once per change and show issue toasts ([2e5f62d](https://github.com/mightea/MotoManager/commit/2e5f62d153bd3e086369bad68c24e8f8e729241c))
* reload the garage after adding a bike ([fe137ce](https://github.com/mightea/MotoManager/commit/fe137cef0f593bc95054a139cd2dd1a8ef9b3c67))


### ✏️ Miscellaneous Chores

* roll calver to 2026.12.0 ([b5fc0cd](https://github.com/mightea/MotoManager/commit/b5fc0cdb840bf82739c7af2390cc69a27ede349b))

## [2026.11.6](https://github.com/mightea/MotoManager/compare/2026.11.5...2026.11.6) (2026-11-18)


### 🐛 Bug Fixes

* reject protocol-relative paths after URL normalization in safeRedirectPath ([9f1858e](https://github.com/mightea/MotoManager/commit/9f1858e104fab71cda40e322d738bdb20a1cd1b4))

## [2026.11.5](https://github.com/mightea/MotoManager/compare/2026.11.4...2026.11.5) (2026-11-15)


### ✨ Features

* support replaced odometers with total and instrument readings ([9bce959](https://github.com/mightea/MotoManager/commit/9bce959034a2f26c696312dda9c5d131cd501e46))


### 📝 Documentation

* replace the production api hostname with a placeholder ([e4c41c1](https://github.com/mightea/MotoManager/commit/e4c41c1f4444f9e166200ecdd9a7d705172e7a77))


### 👷 Continuous Integration

* fail the build when a private host name is committed ([eea8116](https://github.com/mightea/MotoManager/commit/eea81163673dec20d01fc52fc0327c715ef78324))

## [2026.11.4](https://github.com/mightea/MotoManager/compare/2026.11.3...2026.11.4) (2026-11-09)


### ✨ Features

* admin area flags outdated apps and server stats show system health ([e103b1f](https://github.com/mightea/MotoManager/commit/e103b1f40b25a1ac7d9d7bac6c2e9066ff65f5d1))
* bike page leads with its key numbers and states each fact once ([8588a92](https://github.com/mightea/MotoManager/commit/8588a92afdd99457804a2473caa64e86751b4a3b))
* change the server from the login screen ([49a44b6](https://github.com/mightea/MotoManager/commit/49a44b63b747e25e4b7d3a49678ac39a667841d0))
* flag parts as low only when used in more than three repairs ([e78edf3](https://github.com/mightea/MotoManager/commit/e78edf3d9097baae3a48a4fff32761e79e1748ff))
* garage shows what is due and keeps telemetry labels whole ([6d4cc85](https://github.com/mightea/MotoManager/commit/6d4cc851fdd7832d4620ba7d6c4686df9a4e6e34))
* give the documents and expenses pages a title and summary ([1730a2a](https://github.com/mightea/MotoManager/commit/1730a2a96c573238b7ef90e4a0ad27fa2202a1b1))
* give the stats and map pages the shared page header ([d772747](https://github.com/mightea/MotoManager/commit/d772747cd64a25e79bb0dd3f761c8fa1268e574c))
* import torque values from the model catalog and share own values there ([6102592](https://github.com/mightea/MotoManager/commit/61025929f1678324b69eaec8b8b3dd6c5eead18a))
* larger labels, text-safe status colours and a single stripe per screen ([361e5eb](https://github.com/mightea/MotoManager/commit/361e5eb0a63b9faba976611f96271b33d021f796))
* link parts to open defects ([3b0724d](https://github.com/mightea/MotoManager/commit/3b0724debb65b73024418a2e4307a1979f2244e0))
* parts pages flag low stock and share the page header ([5e5fb78](https://github.com/mightea/MotoManager/commit/5e5fb782605dd1e3326a64388b61daad6acfcd19))
* parts table, storage split view and per-bike expense shares ([a59334a](https://github.com/mightea/MotoManager/commit/a59334a7eb48d6233ae88934347d8e25c69bb965))
* realign admin and server statistics with the design proposal ([59bff8f](https://github.com/mightea/MotoManager/commit/59bff8f8309ebb3fad7708ea42ce4f102037e469))
* realign documents, expenses, statistics and map with the design proposal ([8b4a4ca](https://github.com/mightea/MotoManager/commit/8b4a4cac85a3b2c5da6a8bd25a5a2e9df65636a5))
* realign garage, bike pages and workshop data with the design proposal ([2956fa2](https://github.com/mightea/MotoManager/commit/2956fa2089f88a67bf946adb816e916cb1f916ca))
* realign parts, part detail and storage locations with the design proposal ([3849599](https://github.com/mightea/MotoManager/commit/3849599320c986fa4603c1a224756dffc48f8e89))
* realign settings and login with the design proposal ([12ca6dd](https://github.com/mightea/MotoManager/commit/12ca6dd00821a4e91dfe67532cc892409acc2333))
* service intervals show progress and narrow screens stop clipping ([c99f7da](https://github.com/mightea/MotoManager/commit/c99f7dac7a8b29f6ed2adfdcfd9f8e8ce2ef59f4))
* settings get a section index and compact location lists ([26a580f](https://github.com/mightea/MotoManager/commit/26a580f72c07363608c700fc95bf22edc0eee11d))
* show and set a type for documents ([139e7b4](https://github.com/mightea/MotoManager/commit/139e7b47047265e26176acdadf1677a5d8795156))
* show the number of shared torque values per model catalog entry ([9fa6978](https://github.com/mightea/MotoManager/commit/9fa6978779db2988d2ece760b3fd118829a440c4))
* show when currency rates were last updated and refresh them from the admin page ([fd605a6](https://github.com/mightea/MotoManager/commit/fd605a613544201a5b40a0e92b77f9725caa872a))


### 🐛 Bug Fixes

* keep button icons and labels on one line, allow linked page eyebrows ([686b891](https://github.com/mightea/MotoManager/commit/686b8916786e31fd8b120f71e87179ebf5227abc))
* keep numbers and seasons on one line in the map's year table ([ca75971](https://github.com/mightea/MotoManager/commit/ca75971b1f54e37a9531c0bd7c45d2d9d676eea9))
* value foreign-currency stock with the server's rates ([6d43025](https://github.com/mightea/MotoManager/commit/6d43025e58c25eb62050e32f09a976b7fea2debb))

## [2026.11.3](https://github.com/mightea/MotoManager/compare/2026.11.2...2026.11.3) (2026-11-08)


### ✨ Features

* record whether a fuel fill filled the tank and show partial fills ([5d4303c](https://github.com/mightea/MotoManager/commit/5d4303c6d8c70bcc8157d10fa0ba459d3158be35))
* show a QR code and link in settings to connect the iPhone app ([76a3dd1](https://github.com/mightea/MotoManager/commit/76a3dd1517e8c3797727fabc827e14016741e5f3))

## [2026.11.2](https://github.com/mightea/MotoManager/compare/2026.11.1...2026.11.2) (2026-11-07)


### ✨ Features

* declare universal links for part and storage-location labels ([466d689](https://github.com/mightea/MotoManager/commit/466d689e511c699c54184a9ae9af5a9fabdb430c))
* enter the odometer reading when selling a motorcycle ([b237045](https://github.com/mightea/MotoManager/commit/b237045aedfe005022e5c4fb1b6ebcbd3acd74b9))
* select the last 3, 5 or 10 years on the stats page ([c0fbcb0](https://github.com/mightea/MotoManager/commit/c0fbcb08cbbdb2824c9b0f0a719be20694b79155))

## [2026.11.1](https://github.com/mightea/MotoManager/compare/2026.11.0...2026.11.1) (2026-11-04)


### ✨ Features

* rebuild stats page with charts, cost breakdown and total cost of ownership ([8ceddbf](https://github.com/mightea/MotoManager/commit/8ceddbfc6144483c9200377b4218d316ebbec43f))


### 🐛 Bug Fixes

* divide by Road Trip's currency rate when importing fuel records ([37a91de](https://github.com/mightea/MotoManager/commit/37a91de9d536c906dbaa38b15da1a75488fbe88e))

## [2026.11.0](https://github.com/mightea/MotoManager/compare/2026.10.2...2026.11.0) (2026-11-04)


### 🐛 Bug Fixes

* load documents with a Bearer header instead of ?token= URLs ([732b46d](https://github.com/mightea/MotoManager/commit/732b46de40f0da7a16c885ad45b651fa72312d97))


### ✏️ Miscellaneous Chores

* roll calver to 2026.11.0 ([c4a8c16](https://github.com/mightea/MotoManager/commit/c4a8c165dd91ab05153976385857c40567d3740f))

## [2026.10.2](https://github.com/mightea/MotoManager/compare/2026.10.1...2026.10.2) (2026-10-21)


### ✏️ Miscellaneous Chores

* update dependencies to latest and patch vite and source-map-js vulnerabilities ([ac1105c](https://github.com/mightea/MotoManager/commit/ac1105c589efdd501652e87b571057f7a5e4057a))
* update Node to 26 in CI and the Docker image ([8374095](https://github.com/mightea/MotoManager/commit/8374095b7e959072afd0477f6c134c087478876c))

## [2026.10.1](https://github.com/mightea/MotoManager/compare/2026.10.0...2026.10.1) (2026-10-11)


### ✨ Features

* add fleet map with fuel heatmap, legs, tours and year in review ([d7195a9](https://github.com/mightea/MotoManager/commit/d7195a9c45fc3e1d1ae358bfc51bc6f069bbfa50))


### 🐛 Bug Fixes

* statistics charts no longer stretch a single year across the card ([b57cfdd](https://github.com/mightea/MotoManager/commit/b57cfdd8eea3f7b12668f5fba1f6646aea783759))
* workshop table shows full dates and all visits on the map page ([21ff362](https://github.com/mightea/MotoManager/commit/21ff362ec04858f473b6ed01cc4c2a5b4b69ac18))

## [2026.10.0](https://github.com/mightea/MotoManager/compare/2026.9.3...2026.10.0) (2026-10-09)


### ✨ Features

* formatted notes for maintenance, issues, expenses, parts and owners ([f169e21](https://github.com/mightea/MotoManager/commit/f169e217a582d2f8a8e4802685813b39feacabe0))
* formatted torque spec notes with a WYSIWYG editor ([a7df63f](https://github.com/mightea/MotoManager/commit/a7df63ff1bb80b06ef73d135ee20f8a5e2f3e3e6))


### ✏️ Miscellaneous Chores

* roll calver to 2026.10.0 ([a5b0d88](https://github.com/mightea/MotoManager/commit/a5b0d88c8a9eab3f8557f3ab55e80c7a77b5ec05))

## [2026.9.3](https://github.com/mightea/MotoManager/compare/2026.9.2...2026.9.3) (2026-09-28)


### ✨ Features

* import invoices from raw scans and photos ([5f2aa32](https://github.com/mightea/MotoManager/commit/5f2aa3288da5b3fd82147fd9621c1d36f891b9a5))
* link parts to a BMW part number and fill missing data from BMWBike ([74ecb68](https://github.com/mightea/MotoManager/commit/74ecb684a2313249610d3d9a2c55c14c24d3d3a5))


### 🐛 Bug Fixes

* save the oil type on maintenance entries ([6826317](https://github.com/mightea/MotoManager/commit/68263174a1d9754b83c2af7ac9403f2850ce16bb)), closes [#153](https://github.com/mightea/MotoManager/issues/153)


### ✏️ Miscellaneous Chores

* update dependencies ([7caf48a](https://github.com/mightea/MotoManager/commit/7caf48ad186ce961f8130278f0648ab77365943c))

## [2026.9.2](https://github.com/mightea/MotoManager/compare/2026.9.1...2026.9.2) (2026-09-24)


### ✨ Features

* import boxxerparts.de order confirmations with fitment proposals ([6171520](https://github.com/mightea/MotoManager/commit/6171520edf0072b080b36408e5b821da0234e12f))


### ✏️ Miscellaneous Chores

* update frontend dependencies and pnpm ([5e04e9e](https://github.com/mightea/MotoManager/commit/5e04e9ef9b0517b1b6b92fee15ab8cd4925f721d))

## [2026.9.1](https://github.com/mightea/MotoManager/compare/2026.9.0...2026.9.1) (2026-09-03)


### 📝 Documentation

* connector setup steps for Claude Desktop, claude.ai and the app ([b539324](https://github.com/mightea/MotoManager/commit/b539324fd1dc2adb5b7b5ccfc4307fd47ab19e33))

## [2026.9.0](https://github.com/mightea/MotoManager/compare/2026.8.5...2026.9.0) (2026-09-02)


### ✨ Features

* API-token settings page for the MCP server (KI-Zugriff) ([91c62c4](https://github.com/mightea/MotoManager/commit/91c62c44af46fdb5cb8b9887deea4c749b69f3bf))
* consent page for OAuth connector clients (MCP) ([3469fab](https://github.com/mightea/MotoManager/commit/3469fabe41500995e1748b0f67d9b056e2b793d5))


### 🐛 Bug Fixes

* bump transitive browserslist to 4.28.7 (Dependabot high alert) ([6247fa5](https://github.com/mightea/MotoManager/commit/6247fa59820b27b54852f47590a2b139513e3f9b))
* override transitive browserslist to 4.28.7+ (Dependabot high alert) ([0368ef2](https://github.com/mightea/MotoManager/commit/0368ef2df5e635bb1f35952638d1245bcf39d63f))


### ✏️ Miscellaneous Chores

* roll calver to 2026.9.0 ([531cb1b](https://github.com/mightea/MotoManager/commit/531cb1b759b771bf5fe5c105761b56d82cbdee9c))
* update dependencies to latest compatible versions ([c4a53c3](https://github.com/mightea/MotoManager/commit/c4a53c33da127547ca73c63c0643aa2f49ab3867))

## [2026.8.5](https://github.com/mightea/MotoManager/compare/2026.8.4...2026.8.5) (2026-08-31)


### ✨ Features

* admin impersonation (support mode) ([2a69c67](https://github.com/mightea/MotoManager/commit/2a69c6770e682d07140b6a7abe0768505a5c37f4))

## [2026.8.4](https://github.com/mightea/MotoManager/compare/2026.8.3...2026.8.4) (2026-08-23)


### 🐛 Bug Fixes

* show the reported ios app version in the admin user list ([f569aa7](https://github.com/mightea/MotoManager/commit/f569aa7deffc7552052d263c5a549f3b2ad9db64))

## [2026.8.3](https://github.com/mightea/MotoManager/compare/2026.8.2...2026.8.3) (2026-08-23)


### 🐛 Bug Fixes

* allow workshops as motorcycle locations ([16a1e1a](https://github.com/mightea/MotoManager/commit/16a1e1a19c01258b3a014cd0b905d12c90834201))

## [2026.8.2](https://github.com/mightea/MotoManager/compare/2026.8.1...2026.8.2) (2026-08-23)


### ✨ Features

* manage ios app upgrade requirements in the admin area ([b0bffba](https://github.com/mightea/MotoManager/commit/b0bffbaa5a0d925c5af627fa388dcf036b8ba24b))
* show each user's last ios app version in the admin panel ([012dc32](https://github.com/mightea/MotoManager/commit/012dc329079695dde7e4c6985bdbb092a7dc00b0))


### ✅ Tests

* cover storage location workshop selection ([39d8d8b](https://github.com/mightea/MotoManager/commit/39d8d8b791477eefe787218cf16b5725094b73bf))

## [2026.8.1](https://github.com/mightea/MotoManager/compare/2026.8.0...2026.8.1) (2026-08-21)


### ✨ Features

* cost parts into repairs and link consumptions back to them ([84abd48](https://github.com/mightea/MotoManager/commit/84abd48baedf8e4819dc74f55c1524db1a8c8d73))


### ♻️ Code Refactoring

* replace effect-driven state sync flagged by oxlint 1.79 ([16a7bf4](https://github.com/mightea/MotoManager/commit/16a7bf48cf0bb2635101750e2253c6aa45e10e61))

## [2026.8.0](https://github.com/mightea/MotoManager/compare/2026.7.14...2026.8.0) (2026-08-07)


### 🐛 Bug Fixes

* deliver the umami identify() that was being dropped on page load ([3080434](https://github.com/mightea/MotoManager/commit/3080434ee98bbb12f6bf8c6e5c8a3a3210213092))


### 📝 Documentation

* record why @babel/preset-typescript is held at 7 ([8a2c558](https://github.com/mightea/MotoManager/commit/8a2c558210f2fb02bb4c68c1311e2b09b8cbda20))


### ✏️ Miscellaneous Chores

* drop unused deps, align to Node 24, bump minors ([e4e1185](https://github.com/mightea/MotoManager/commit/e4e11856def9781a3c25d40e26c97875fd9cb679))
* roll calver to 2026.8.0 ([04274e2](https://github.com/mightea/MotoManager/commit/04274e2e8e6daf1d774e9142e36b5ad5c958cd3b))
* upgrade React Router to 8.3 ([7d725fe](https://github.com/mightea/MotoManager/commit/7d725fe3d131837083621088c8690eafd02d15f3))
* upgrade react-dropzone, react-easy-crop, jsdom and jest-dom ([3782662](https://github.com/mightea/MotoManager/commit/3782662abf8763c57ac481d790b384ae200eb99b))
* upgrade TypeScript to 7.0 ([964dbe0](https://github.com/mightea/MotoManager/commit/964dbe0ec6e950a39fa441a311dd8aef588fcee1))


### 👷 Continuous Integration

* upgrade pnpm, the builder image and the workflow actions ([2c216e2](https://github.com/mightea/MotoManager/commit/2c216e2137b0476ea11b510e04a4a58bbfba0500))

## [2026.7.14](https://github.com/mightea/MotoManager/compare/2026.7.13...2026.7.14) (2026-07-21)


### ✨ Features

* support manual previous owner ordering ([987d86d](https://github.com/mightea/MotoManager/commit/987d86d19392236eaa0a78f1cd35521e8eed0477))

## [2026.7.13](https://github.com/mightea/MotoManager/compare/2026.7.12...2026.7.13) (2026-07-21)


### 🐛 Bug Fixes

* harden authentication and container runtime ([3c79563](https://github.com/mightea/MotoManager/commit/3c795631f5a3709d80052fa3ad061f8a14660f52))

## [2026.7.12](https://github.com/mightea/MotoManager/compare/2026.7.11...2026.7.12) (2026-07-19)


### 🐛 Bug Fixes

* point the password change at the settings endpoint ([a22e9e2](https://github.com/mightea/MotoManager/commit/a22e9e2405ccb5d155ed932f805b4abee5d90c64))

## [2026.7.11](https://github.com/mightea/MotoManager/compare/2026.7.10...2026.7.11) (2026-07-19)


### 🐛 Bug Fixes

* serve the apple-app-site-association for iOS passkey login ([5e45190](https://github.com/mightea/MotoManager/commit/5e45190e6471752f28892c5aea98dcd3aff1bfe2))

## [2026.7.10](https://github.com/mightea/MotoManager/compare/2026.7.9...2026.7.10) (2026-07-19)


### 🐛 Bug Fixes

* enable umami web vitals and identify users with a distinct ID ([2ce41ae](https://github.com/mightea/MotoManager/commit/2ce41aeb34fff59a5e6bf3ee122e5d467934ab6b))

## [2026.7.9](https://github.com/mightea/MotoManager/compare/2026.7.8...2026.7.9) (2026-07-19)


### ✨ Features

* motorcycle details (Title/Value pairs) in Werkstattdaten ([df64df4](https://github.com/mightea/MotoManager/commit/df64df4b1c44954fe6724eaeae4b986e550a2ba7))


### 🐛 Bug Fixes

* drop the duplicate location name from printed bin labels ([f441a5d](https://github.com/mightea/MotoManager/commit/f441a5db2cea0befd1c3b5f7215e92a4951abbc3))
* force patched undici and esbuild via pnpm overrides ([62d41be](https://github.com/mightea/MotoManager/commit/62d41be5494edc88323991031612b2aa8a268e57))
* move Details above Reifendruck and slim down its empty state ([be26b0a](https://github.com/mightea/MotoManager/commit/be26b0adbd5b97e57eec480dea04769ad0642b3f))
* update vitest to 4.1.10 to match @vitest/coverage-v8 peer range ([adf6660](https://github.com/mightea/MotoManager/commit/adf66602afabf3730d878f606b27c48b52646034))

## [2026.7.8](https://github.com/mightea/MotoManager/compare/2026.7.7...2026.7.8) (2026-07-17)


### ✨ Features

* drop archived status and restyle the sold toggle ([a7a2894](https://github.com/mightea/MotoManager/commit/a7a289499422c226801b1dad5d4838739f9ac356))
* fuel additive and lead substitute checkboxes on fuel records ([c8ce203](https://github.com/mightea/MotoManager/commit/c8ce203965a4242438c6ee0173bddee545301194))
* motorcycle status (active/archived/sold) with sell flow ([68e6ee2](https://github.com/mightea/MotoManager/commit/68e6ee201676a8a423abfec9fbadd2734fc51b70))


### 🐛 Bug Fixes

* wrap long maintenance titles and descriptions ([37dbf18](https://github.com/mightea/MotoManager/commit/37dbf1861aca7c67a8f7dcd4dbd81345c4346032))


### ✏️ Miscellaneous Chores

* default dev server port to 5174 ([e544abf](https://github.com/mightea/MotoManager/commit/e544abf93c34b9311d5de34ed5faa87c6ecfeb19))
* fix all oxlint warnings ([213d1e6](https://github.com/mightea/MotoManager/commit/213d1e627806e61c0e0669686cab7c68f9edd5ff))
* stop tracking .direnv/ (already gitignored) ([9a6a21f](https://github.com/mightea/MotoManager/commit/9a6a21f70eb3380d07ddd92e16de8d3e732194ba))


### 👷 Continuous Integration

* add coverage PR reports and main-tracking badge ([7c3ff85](https://github.com/mightea/MotoManager/commit/7c3ff855ff06a6f468295b3f04bfb629e7873c64))

## [2026.7.7](https://github.com/mightea/MotoManager/compare/2026.7.6...2026.7.7) (2026-07-15)


### ✨ Features

* brake-type config and simplified brake maintenance dialog ([cee38f9](https://github.com/mightea/MotoManager/commit/cee38f9d3d2cc0216f43eb828c278916d0fa56be))
* drivetrain filtering and drum-brake component fix ([d15ea53](https://github.com/mightea/MotoManager/commit/d15ea5330aafde5c3ee6f40d9bed1a828bce3a43))
* min km/year card warning and proximity location merge ([9a7dec6](https://github.com/mightea/MotoManager/commit/9a7dec62e016ca637ae340f8e512d41393fa79d8))

## [2026.7.6](https://github.com/mightea/MotoManager/compare/2026.7.5...2026.7.6) (2026-07-14)


### ✨ Features

* add Hinterachsgetriebeöl fluid type, consolidate labels ([fc8df3e](https://github.com/mightea/MotoManager/commit/fc8df3e3d8acbd54e1b3f4b4cf0cc9e0b50386c1))
* de-duplicate locations per section in settings ([ff79b3b](https://github.com/mightea/MotoManager/commit/ff79b3b2c03669410d5ae2520034514965280119))
* pick a nearby fuel station from your location ([af6660b](https://github.com/mightea/MotoManager/commit/af6660b1e343eaf92ebcb3b74aee3438d31b5793))
* use backend coordinate matching in fuel import ([93df932](https://github.com/mightea/MotoManager/commit/93df9324a5898b959f33363676a82fb9159fa313))

## [2026.7.5](https://github.com/mightea/MotoManager/compare/2026.7.4...2026.7.5) (2026-07-13)


### ✨ Features

* show skipped backup status ([9e13cd7](https://github.com/mightea/MotoManager/commit/9e13cd75b7f61e073543dd80e00d082e42537f96))

## [2026.7.4](https://github.com/mightea/MotoManager/compare/2026.7.3...2026.7.4) (2026-07-13)


### ✨ Features

* add admin backup monitor page ([5320839](https://github.com/mightea/MotoManager/commit/5320839d95bf73dfecdab2058e852e77fbd293fc))
* show backup frontend/backend versions ([ace4272](https://github.com/mightea/MotoManager/commit/ace427245450a3d03006615166478eb22ecaf83a))

## [2026.7.3](https://github.com/mightea/MotoManager/compare/2026.7.2...2026.7.3) (2026-07-12)


### ✨ Features

* manage previous owners from the edit screen + unknown-history flag ([392f38e](https://github.com/mightea/MotoManager/commit/392f38e6898c8b8bc074900adb109a8a9a906c0b))
* show unverified badge on torque specs ([9282edb](https://github.com/mightea/MotoManager/commit/9282edb99895c021fdc1667a4673b4f2e2dcb70e))
* tire pressure configurations with sidecar support ([06271a3](https://github.com/mightea/MotoManager/commit/06271a3c723c47b839da5fbd8b68afcdfa11f697))


### 🐛 Bug Fixes

* hide unknown-history label from the summary card ([a789bae](https://github.com/mightea/MotoManager/commit/a789baef5b30e9d1653a87e68f32b5f3401e5113))
* send session token with document and preview file requests ([27309f7](https://github.com/mightea/MotoManager/commit/27309f7c2f1f2f5dc31b0c703481d21dcdaae7e3))

## [2026.7.2](https://github.com/mightea/MotoManager/compare/2026.7.1...2026.7.2) (2026-07-11)


### 🐛 Bug Fixes

* keep parent modal open when a nested dialog closes ([cbe7fa0](https://github.com/mightea/MotoManager/commit/cbe7fa0e0683a571593e6d5d474ad132d729eff4))

## [2026.7.1](https://github.com/mightea/MotoManager/compare/2026.7.0...2026.7.1) (2026-07-09)


### ✨ Features

* add compatible-parts page to the motorcycle detail ([c5d79bf](https://github.com/mightea/MotoManager/commit/c5d79bf213c4ee11ccc00e7fe8329c70eb94e46a))
* add Modellkatalog page, hierarchical pickers and VIN auto-detection ([84c306f](https://github.com/mightea/MotoManager/commit/84c306f29b26cb743b7eb024fd3a4e0eb0191285))
* add part detail page with catalog-sheet hero and printable labels ([d742049](https://github.com/mightea/MotoManager/commit/d7420491ac8de7143e9a66874accd6823230eedc))
* add parts inventory, part images and storage location QR labels ([1435419](https://github.com/mightea/MotoManager/commit/1435419019f16d27d4d256ce2c95311602ffa50b))
* decode frame numbers in the motorcycle form and fix field saving ([26f4c47](https://github.com/mightea/MotoManager/commit/26f4c47f32e6cecf9d532808b73c5c6717bae84b))
* import parts and stock from Huggett invoice PDFs ([e7a49c0](https://github.com/mightea/MotoManager/commit/e7a49c042ca3fc101e1eff1a7cc3e2a7c25b095b))
* import parts from BMWBike by URL or part number ([da505cf](https://github.com/mightea/MotoManager/commit/da505cf25625767ab62f8fa9b98944aeff8cbdc5))
* mark stock entries as used/salvaged parts ([aa0a457](https://github.com/mightea/MotoManager/commit/aa0a457e1f59cecb543d1ea11aa876b7e3efa36c))
* rework storage location pages and unify the Lagerort picker ([9ea0252](https://github.com/mightea/MotoManager/commit/9ea0252811c1e9c183b2582b3495df206b5c30ce))


### 🐛 Bug Fixes

* repair motorcycle dialog layout overflow and misalignments ([1800444](https://github.com/mightea/MotoManager/commit/1800444329a53c74632213551632a3ed6621de53))

## [2026.7.0](https://github.com/mightea/MotoManager/compare/2026.6.5...2026.7.0) (2026-07-04)


### ✨ Features

* improve webapp UX, performance, security and tooling ([3e5df6b](https://github.com/mightea/MotoManager/commit/3e5df6bb720bcfb08b5ac8d0990515458d80c9bd))


### 🐛 Bug Fixes

* focus main with preventScroll so route changes don't clip the header ([a1069b8](https://github.com/mightea/MotoManager/commit/a1069b8ab8463aaa005df362167dbacb2ea63523))


### ✏️ Miscellaneous Chores

* roll calver to 2026.7.0 ([1efc6df](https://github.com/mightea/MotoManager/commit/1efc6df01a6d26459660f6cebc39e7cfc31a8c29))

## [2026.6.5](https://github.com/mightea/MotoManager/compare/2026.6.4...2026.6.5) (2026-06-12)


### ✨ Features

* add detail skeleton, incremental history, and live form validation ([4ba71f3](https://github.com/mightea/MotoManager/commit/4ba71f337aa93dd272285c1cf65361f0ab20a116))


### 🐛 Bug Fixes

* show submit progress in all forms and dialogs ([df7d7ea](https://github.com/mightea/MotoManager/commit/df7d7ea9189ff76d9a904e869878116f08e070c3))


### ⚡ Performance Improvements

* enable react compiler ([f1ec552](https://github.com/mightea/MotoManager/commit/f1ec5520e898c2a81f797063dcba78a2099d18be))
* parallelize detail loaders and cache reference data ([8fc63a9](https://github.com/mightea/MotoManager/commit/8fc63a974ce59779c3f307ee936eb9f61cfbf70a))

## [2026.6.4](https://github.com/mightea/MotoManager/compare/2026.6.3...2026.6.4) (2026-06-10)


### ✨ Features

* track SPA route navigations and custom perf marks in Umami ([fd8e82e](https://github.com/mightea/MotoManager/commit/fd8e82ea7e4721478c9933c61b95e53aa91d79d4))


### 🐛 Bug Fixes

* prevent horizontal overflow on small iPhone viewports ([91e8697](https://github.com/mightea/MotoManager/commit/91e86979e0e5dbc6d47d28a6ad8c0e51ab4a178e))


### ✏️ Miscellaneous Chores

* update dependencies to latest ([0a68a6c](https://github.com/mightea/MotoManager/commit/0a68a6cb25e301d98fa81a9257b1685890b18399))

## [2026.6.3](https://github.com/mightea/MotoManager/compare/2026.6.2...2026.6.3) (2026-06-06)


### ✨ Features

* reverse-geocode coords-only fuel imports via Nominatim ([0eb0fe5](https://github.com/mightea/MotoManager/commit/0eb0fe519064a89524bd11cd099b18b7de6e436f))


### ✏️ Miscellaneous Chores

* opt in to React Router v8 future flags ([52b1c83](https://github.com/mightea/MotoManager/commit/52b1c835ebb6cca89a95ab92330a457020ced423))

## [2026.6.2](https://github.com/mightea/MotoManager/compare/2026.6.1...2026.6.2) (2026-06-05)


### ✨ Features

* auto-link fuel imports to existing or new locations ([dc01473](https://github.com/mightea/MotoManager/commit/dc01473d190472a2c7a4d3c36064f63455783df3))
* bulk-delete locations from the selection bar ([3bd6ff2](https://github.com/mightea/MotoManager/commit/3bd6ff2b52bd11bdf02c7d4ab7e821de018a8e09))
* bulk-select and delete multiple maintenance entries ([4c16ff7](https://github.com/mightea/MotoManager/commit/4c16ff7867be6bafc72f0ab74f220f3b02299567))


### 🐛 Bug Fixes

* run bulk deletes sequentially to avoid SQLITE_BUSY ([317c0d2](https://github.com/mightea/MotoManager/commit/317c0d22aee36dfef83fa0011a80056da7f51949))


### ✏️ Miscellaneous Chores

* bump frontend dependencies to latest versions ([dc01bdc](https://github.com/mightea/MotoManager/commit/dc01bdcf54d03598780a3435411575d87b5f9f0f))

## [2026.6.1](https://github.com/mightea/MotoManager/compare/2026.6.0...2026.6.1) (2026-06-04)


### ✨ Features

* derive a motorcycle's current location only from storage locations ([042b16d](https://github.com/mightea/MotoManager/commit/042b16d1cfdde99621975ca3706fc1b7ab140db1))
* typed location manager with map picker and bulk type assignment ([9c60823](https://github.com/mightea/MotoManager/commit/9c6082377935c610c2005fb1913192112318035f))


### 🐛 Bug Fixes

* persist maintenance location via locationId and stop toast loop ([92b4371](https://github.com/mightea/MotoManager/commit/92b43718671669d732db90aa924db6686a7e2a39))


### ✏️ Miscellaneous Chores

* bump frontend dependencies to latest versions ([5a456bf](https://github.com/mightea/MotoManager/commit/5a456bff5b1c6c87e6d15ea3d797f9071bc1eb19))

## [2026.6.0](https://github.com/mightea/MotoManager/compare/2026.5.8...2026.6.0) (2026-06-01)


### ✨ Features

* require a title on issues, make description optional ([c7f272c](https://github.com/mightea/MotoManager/commit/c7f272c2fd967137c459b2386d46ae742508eb06))
* tire pressures on the Werkstattdaten page (was Anzugsmomente) ([51060f1](https://github.com/mightea/MotoManager/commit/51060f1b6f294241b3f9bd33788946a4928d5a1c))


### 🐛 Bug Fixes

* surface tire-pressure backend errors as a banner, not a crash ([edc6797](https://github.com/mightea/MotoManager/commit/edc67976be21bd388f0c33eba5ae7ee3e6928895))


### ✏️ Miscellaneous Chores

* roll calver to 2026.6.0 ([6c05a7a](https://github.com/mightea/MotoManager/commit/6c05a7a27ca8d80d3ce20d6c56040b0f6cca355b))


### ♻️ Code Refactoring

* drop tire-pressure backend-missing fallback ([f82383d](https://github.com/mightea/MotoManager/commit/f82383d7fec5d1083714b8799db65bee5e07bebb))
* round psi pressures to whole numbers ([7508e44](https://github.com/mightea/MotoManager/commit/7508e443b5419ff04f54cb61ef6d11fd87b5f781))
* scope torque page actions per section, fix print background ([82441b7](https://github.com/mightea/MotoManager/commit/82441b7bee40f10573f26b39f8862c55a97dc4e8))

## [2026.5.8](https://github.com/mightea/MotoManager/compare/2026.5.7...2026.5.8) (2026-05-28)


### ✨ Features

* add page description to fleet expenses header row ([6729e4f](https://github.com/mightea/MotoManager/commit/6729e4f70d9ebd9e5d0664b72b5cc91298a7d93a))
* redesign — service-manual precision meets race telemetry ([e0cc22e](https://github.com/mightea/MotoManager/commit/e0cc22e52c130940ff6224832c22e1a165b903cd))


### 🐛 Bug Fixes

* broad UX cleanup — detail page, sticky offsets, chip language ([869332f](https://github.com/mightea/MotoManager/commit/869332fb5c0e74da7ad8e8522854efd77a8957f6))
* drop .menu class from DropdownMenu to stop daisyUI from inflating children ([c5cb965](https://github.com/mightea/MotoManager/commit/c5cb96537d169c5a818aab0afa5998945b0c034e))
* equalize motorcycle card header height; un-tilt veteran stamp ([e3b2f5c](https://github.com/mightea/MotoManager/commit/e3b2f5c0338fabf82ff554077f58d36b895dfc3a))
* hide desktop add-button on phones; truncate motorcycle-card location ([4ed64a5](https://github.com/mightea/MotoManager/commit/4ed64a536200a7fb1f03e4363aba2e018fe1a366))
* phone-breakpoint polish from in-browser audit ([7403661](https://github.com/mightea/MotoManager/commit/7403661e40191d0038624d86497e5be28f4e223b))
* restore floating DropdownMenu — remove `relative` from panel ([5a4c4e3](https://github.com/mightea/MotoManager/commit/5a4c4e39c794fd1915d42664fb2c762e6b97e69d))
* stable motorcycle hero across sub-tabs by computing stats in every loader ([57648ba](https://github.com/mightea/MotoManager/commit/57648ba6e38908d9b0b1116a6dc5df7096047050))
* swap mono font + beef up small uppercase labels for legibility ([ce71a03](https://github.com/mightea/MotoManager/commit/ce71a039b95afb84b6e8e09f4e216064a752608c))
* switch release-please to simple type to bypass package.json component fallback ([8647638](https://github.com/mightea/MotoManager/commit/86476388aa6e98f1150b388b322489dcdf0b3f7a))
* unify outer container across motorcycle sub-tabs to stop layout shift ([52fbf8b](https://github.com/mightea/MotoManager/commit/52fbf8b197199e39dc5d6c10afa582af923fa089))
* untangle motorcycle detail page scroll UX ([db7565d](https://github.com/mightea/MotoManager/commit/db7565dcb87b07a8fbc529bcc1422f857ce02add))


### ⏪ Reverts

* restore navigation index numerals ([d2384d5](https://github.com/mightea/MotoManager/commit/d2384d57744c09d8de413682853c995e85fda1fe))


### ✏️ Miscellaneous Chores

* bump dependencies to latest ([1f0bd63](https://github.com/mightea/MotoManager/commit/1f0bd63657d21a648dabcae7dc47197d9b36cb65))


### ♻️ Code Refactoring

* 4-band Garage Flag palette, distinct from BMW Motorsport mark ([85bfc6b](https://github.com/mightea/MotoManager/commit/85bfc6bd858827f5904fd42dcfaa2799789a3f91))
* align expenses and statistics page widths with documents ([c6b7f2e](https://github.com/mightea/MotoManager/commit/c6b7f2e562ca3d992e973a9815ba656b54e915ec))
* align fleet expenses page with the new design vocabulary ([e128e85](https://github.com/mightea/MotoManager/commit/e128e85c27db2452c3cc5b9ba17a67642097a25e))
* align fleet statistics page with the new design vocabulary ([2c21e00](https://github.com/mightea/MotoManager/commit/2c21e009878140cc05d68a15465e60315fb59e20))
* align torque-spec row title and description with system patterns ([f75fd7a](https://github.com/mightea/MotoManager/commit/f75fd7a43ad1d909b522116b52b283dfc1ca6403))
* apply service-manual style consistently across all pages ([c6bdbfd](https://github.com/mightea/MotoManager/commit/c6bdbfde39c40afa7d9d50b7551f187cee76226d))
* bring attention chips into the new design vocabulary ([108f268](https://github.com/mightea/MotoManager/commit/108f268ca831b04f132afc32a3582893b7d19f74))
* bring DropdownMenu into the new design vocabulary ([6d83276](https://github.com/mightea/MotoManager/commit/6d832767845bfa4e633acbfcc0d92a0a6437fd5d))
* bring maintenance list into the new design vocabulary ([53818db](https://github.com/mightea/MotoManager/commit/53818dbe5c4eaa8e31cf83dccb4657d14b1a9cdb))
* bring torque-specs page into the new design vocabulary ([82672e9](https://github.com/mightea/MotoManager/commit/82672e9659027dcaa398a12570691a711af095f6))
* compact expense card with description-first heading ([96525d1](https://github.com/mightea/MotoManager/commit/96525d1a19ab6871c48ffc7287d18c808cafc820))
* dial color tokens to canonical Dakar palette ([ce70fcd](https://github.com/mightea/MotoManager/commit/ce70fcd2e8e1045f7d24da28044fb0e7e9a55656))
* drop § section markings and nav index numerals ([fabae3b](https://github.com/mightea/MotoManager/commit/fabae3bc7115b9d7f558edbab9ece9fc69d92e0b))
* drop back button from statistics page ([92ac375](https://github.com/mightea/MotoManager/commit/92ac3752873ca8b89cad70bfd4725f529248637c))
* drop leading numerals from CardHeading titles ([de17204](https://github.com/mightea/MotoManager/commit/de17204fbeb8fc5d357a270f424727e8d7d5d550))
* drop title block on motorcycle documents page ([f1a92a9](https://github.com/mightea/MotoManager/commit/f1a92a94740fd4f8bccafdec7b8048fc421dd6a6))
* refine maintenance list filters, layout, and expanded button ([672c069](https://github.com/mightea/MotoManager/commit/672c0696d532f482831c4841a040cb88f9714415))
* replace home FAB with add-button next to sort selector ([971ba02](https://github.com/mightea/MotoManager/commit/971ba0270bf205d197de87729d7681741bd7fae4))
* sharpen documents page filter chips to match the system ([75bdf06](https://github.com/mightea/MotoManager/commit/75bdf068053db6e4fc40222abaddff1022a83797))
* stack expense card edit-button above amount, tighten button height ([ca06ef5](https://github.com/mightea/MotoManager/commit/ca06ef502778ee0675becd5614792605ba1c694a))
* strip documents page title and add preview-failure fallback ([cd41fa0](https://github.com/mightea/MotoManager/commit/cd41fa00c4be99162dc8afe2fe2348a1795eb93c))
* swap expense card pencil-icon for labeled Bearbeiten button ([061bf7b](https://github.com/mightea/MotoManager/commit/061bf7b6fb3abbd4e146f9bd411e23c5f8339ef7))
* tighten documents page header spacing ([6baab27](https://github.com/mightea/MotoManager/commit/6baab270d13c37dae8287c365cb33b309f372275))


### 👷 Continuous Integration

* bump Node + pnpm to match the local toolchain ([d7e49d9](https://github.com/mightea/MotoManager/commit/d7e49d9ae9a7a4e9839240b20a93f048ec4cf134))
* drop pnpm `version:` to match package.json packageManager ([345ac4c](https://github.com/mightea/MotoManager/commit/345ac4cd8c85e83ce764950d88d51d8b1a2ba6da))

## [2026.5.7](https://github.com/mightea/MotoManager/compare/2026.5.6...2026.5.7) (2026-05-24)


### 🐛 Bug Fixes

* override release-please component to match parsed PR title ([0f283f5](https://github.com/mightea/MotoManager/commit/0f283f5fb4d1d496f41eafecc29f96149e8ceb01))

## [2026.5.6](https://github.com/mightea/MotoManager/compare/2026.5.5...2026.5.6) (2026-05-24)


### 👷 Continuous Integration

* pin release-please-action to v4.4.1 ([46b7f7a](https://github.com/mightea/MotoManager/commit/46b7f7a42777fbeaf21ac781d8b2bbfde70603ad))

## [2026.5.5](https://github.com/mightea/MotoManager/compare/2026.5.4...2026.5.5) (2026-05-24)


### ✨ Features

* enable umami performance metrics tracking ([7b8735a](https://github.com/mightea/MotoManager/commit/7b8735a7a4cdcb29960132cc62856290a3da2c1c))


### 🐛 Bug Fixes

* ensure motorcycle picker shows user bikes when assigning public doc ([e63e448](https://github.com/mightea/MotoManager/commit/e63e448487cbcab5c9b6dac63e73dfcd3acca86a))
* make document private checkbox visible in edit form ([b3a8790](https://github.com/mightea/MotoManager/commit/b3a8790aa468a250939cf9801712ef94a6e171e1))
* refresh maintenance form state per record and enlarge description ([91d029b](https://github.com/mightea/MotoManager/commit/91d029bc7fae8b2dc9823859bd38ad83268f5dc8))
* remount maintenance form on every dialog open ([c73062c](https://github.com/mightea/MotoManager/commit/c73062c107339a17b476416b4c1cb93950750943))
* remount shared-expense form on every dialog open ([e377226](https://github.com/mightea/MotoManager/commit/e3772268610504817ef8e02d8240aa96a48da466))
* restore torque-specs import button and reorder action buttons ([f4975c8](https://github.com/mightea/MotoManager/commit/f4975c8fa60f23c4b418adae519176ed729667bb))
* revert to default release-please group title pattern ([05ad596](https://github.com/mightea/MotoManager/commit/05ad5962083ed915f58ad341f285564fb58501ef))
* show only assigned documents on motorcycle documents tab ([aef85d9](https://github.com/mightea/MotoManager/commit/aef85d91cd636d82bb0af848a61f458a8c057b16))


### ✏️ Miscellaneous Chores

* upgrade dependencies to latest minor/patch versions ([0d3fc34](https://github.com/mightea/MotoManager/commit/0d3fc34fe9735f13c692be4d8c4c71ca64732084))


### ♻️ Code Refactoring

* lift empty-array prop defaults to stable module constants ([06df5c4](https://github.com/mightea/MotoManager/commit/06df5c4cbbcc98f3c26d48f55203fb42cb388b7f))

## [2026.5.4](https://github.com/mightea/MotoManager/compare/2026.5.3...2026.5.4) (2026-05-16)


### 🐛 Bug Fixes

* include component in release-please group title pattern ([eeca079](https://github.com/mightea/MotoManager/commit/eeca07960ea419d99e44a8557cc788c886bd8e1d))
* only mount fuel-row map iframe when the row is expanded ([a4c5add](https://github.com/mightea/MotoManager/commit/a4c5add5faf93d8d85270ef60c5a9cb70eede795))

## [2026.5.3](https://github.com/mightea/MotoManager/compare/2026.5.2...2026.5.3) (2026-05-13)


### ✨ Features

* align Service-Intervalle card with design system kit ([d407557](https://github.com/mightea/MotoManager/commit/d407557e678cd3c09770f84f224f2d4962cbcb76))
* paginate the home page motorcycle grid ([0e14a58](https://github.com/mightea/MotoManager/commit/0e14a581a19181a8946f2244b2b5694bd877d2c9))
* tighten motorcycle card hierarchy and a11y ([4746c62](https://github.com/mightea/MotoManager/commit/4746c62da960a3444eb01ee7b518aba26e2a3e2d))
* tighten open issues card to match design kit ([0033138](https://github.com/mightea/MotoManager/commit/003313827291acc8b35dcac1dc55980980ad3371))
* tint maintenance log rows by category ([ab65aec](https://github.com/mightea/MotoManager/commit/ab65aec525752e05592af5b2481b728884df6ab8))


### 🐛 Bug Fixes

* re-inject umami tracker script in SPA mode ([1a32791](https://github.com/mightea/MotoManager/commit/1a327917a27d321c3f3987cbe2c162e5f5c34a41))
* use group title pattern for release-please aggregate PR ([8cdf947](https://github.com/mightea/MotoManager/commit/8cdf947854b5efb6a1423535b6f3331caecb9a88))


### ✏️ Miscellaneous Chores

* upgrade all dependencies to latest ([cc5421c](https://github.com/mightea/MotoManager/commit/cc5421c4751d00df0133fe27738fa0ff8ef9dc82))

## [2026.5.2](https://github.com/mightea/MotoManager/compare/2026.5.1...2026.5.2) (2026-05-11)


### 🐛 Bug Fixes

* move loading indicator to bottom edge of header ([a777896](https://github.com/mightea/MotoManager/commit/a777896e01039bb2139bd7a265bd3ba0a1f431b1))


### ♻️ Code Refactoring

* remove PWA and offline mode ([8bd2b51](https://github.com/mightea/MotoManager/commit/8bd2b516b4a505ba5b976b528e7e6a4ce75cccb6))
* switch to SPA mode ([bf77868](https://github.com/mightea/MotoManager/commit/bf77868dc6826f7efec444c3e2124f432867bf0f))

## [2026.5.1](https://github.com/mightea/MotoManager/compare/2026.5.0...2026.5.1) (2026-05-09)


### ✨ Features

* more descriptive fleet stats cards with units ([a5b07d2](https://github.com/mightea/MotoManager/commit/a5b07d285a1c2c269f8b229cbb13cb7e0d2fc40b))


### 🐛 Bug Fixes

* skip lifecycle scripts on docker prune ([711e62d](https://github.com/mightea/MotoManager/commit/711e62d77020261b70c7da451426348e9349cbb8))


### ✏️ Miscellaneous Chores

* include component in release-please pr title pattern ([505a3df](https://github.com/mightea/MotoManager/commit/505a3dfdfd7e37b9270170ebf9931ece9f99cf67))


### ♻️ Code Refactoring

* replace headless ui with daisyui across the ui ([bf440af](https://github.com/mightea/MotoManager/commit/bf440af1ac9cccd64e3814916e2143b3f58255ac))

## [2026.5.0](https://github.com/mightea/MotoManager/compare/2026.4.9...2026.5.0) (2026-05-09)


### ✨ Features

* a11y, toasts, empty states, tokens — four-phase audit follow-up ([1526eb1](https://github.com/mightea/MotoManager/commit/1526eb1fd0d3e50f12655c193447fa68ad7797c3))
* overhaul dashboard UX ([eaa1cab](https://github.com/mightea/MotoManager/commit/eaa1cab87b4d3e748d61394887d821e7d06ef0f6))


### 🐛 Bug Fixes

* keep page layout stable when sort menu opens on mobile ([826bb1e](https://github.com/mightea/MotoManager/commit/826bb1e80ecb866367871f78762ce6252dedea26))
* serialize release-please runs and rebase before push ([59beb72](https://github.com/mightea/MotoManager/commit/59beb728d280225057331c9e41c81c0eca8bd908))


### ✏️ Miscellaneous Chores

* enforce conventional commits via husky + commitlint ([ebf7d35](https://github.com/mightea/MotoManager/commit/ebf7d3592ca3313cccadf9f6e977cff438f32c45))
* forbid scope in conventional commit messages ([b840b26](https://github.com/mightea/MotoManager/commit/b840b26273720845adb9c88a1aecd7eeb64434d2))
* replace release-it with release-please ([9da4196](https://github.com/mightea/MotoManager/commit/9da41962757e714b93f9b07a9d84e837bb56753f))
* roll calver to 2026.5.0 ([a0de3b0](https://github.com/mightea/MotoManager/commit/a0de3b0c50e8a2ee2006f40eb20ea475191d2aa0))
* set explicit release-please PR title pattern ([8277872](https://github.com/mightea/MotoManager/commit/827787269574ae4c85a57b5f7deeecb24572f6c2))
* upgrade all dependencies to latest ([e01697f](https://github.com/mightea/MotoManager/commit/e01697f1d3d62f4c3d26c673bc2f9cd0706f9e76))


### ♻️ Code Refactoring

* compact stats, mobile order, stable sort menu ([d015107](https://github.com/mightea/MotoManager/commit/d01510721720a5cd3146fd7af17dc033e2339572))

## [2026.4.9](https://github.com/mightea/MotoManager/compare/2026.4.8...2026.4.9) (2026-04-16)

### Bug Fixes

* resolve fuel import 405 error by using sequential processing ([0a74586](https://github.com/mightea/MotoManager/commit/0a7458679866dafc093b896adae69589a763b13a))

## [2026.4.8](https://github.com/mightea/MotoManager/compare/2026.4.7...2026.4.8) (2026-04-16)

### Features

* identify user session with Umami ([d1f291d](https://github.com/mightea/MotoManager/commit/d1f291de6989f2e50f421de5e804c9993f3440e5))

## [2026.4.7](https://github.com/mightea/MotoManager/compare/2026.4.6...2026.4.7) (2026-04-15)

### Features

* add filtering and sorting capabilities to documents page ([287c3e5](https://github.com/mightea/MotoManager/commit/287c3e5d03eaf6f1e01e8fef62e76d61dc874cf9))
* implement production-grade Umami Analytics integration ([a7a7e4b](https://github.com/mightea/MotoManager/commit/a7a7e4bdf3826222829ae39fcb7d82af2e54704e))
* improve maintenance details, fleet expenses and location selection ([65e1937](https://github.com/mightea/MotoManager/commit/65e1937fc6eb9c0c1da15cb0d4523697bd1ece13))
* track maintenance events with Umami ([68e61bb](https://github.com/mightea/MotoManager/commit/68e61bb375b48f9ecc6f77030b2a187a5204b03a))

## [2026.4.6](https://github.com/mightea/MotoManager/compare/2026.4.5...2026.4.6) (2026-04-13)

### Features

* add dealership location and coordinates to service maintenance items ([54f075a](https://github.com/mightea/MotoManager/commit/54f075af2335c777d11753ba01135cfcee77bcc2))
* display app version in login footer ([f60157d](https://github.com/mightea/MotoManager/commit/f60157df3d9d6001b05fb38d2148dd354e8ebd06))
* implement selectable service locations from previous records ([5768514](https://github.com/mightea/MotoManager/commit/5768514a89525c6f753c34083c95ec57c1f9d3c9))
* improve maintenance form and list to show optional fields and bundled items during edit ([e9e6ad3](https://github.com/mightea/MotoManager/commit/e9e6ad353f65e93f0e8f44190309308ea9c15ae0))
* improve maintenance location management and service detail view ([4e85a0c](https://github.com/mightea/MotoManager/commit/4e85a0c1ceb573bc645118afcc1b29ba40ee14d0))
* remove make and model fields from service items and cleanup dialog props ([fbc6b56](https://github.com/mightea/MotoManager/commit/fbc6b5605af2de35ab242556f727ce642929a4fc))
* restrict optional fields to service type in maintenance form and list ([9c7298f](https://github.com/mightea/MotoManager/commit/9c7298f4841ff44622d778ff427d5112a6de7704))
* use busiestBike field for home page stats card ([86f6250](https://github.com/mightea/MotoManager/commit/86f6250a41291932e288e35d79008c75a7518065))
* use direct backend URLs for document downloads and ensure consistency ([9324a0e](https://github.com/mightea/MotoManager/commit/9324a0e92d3069bf6d50b7ffeca9227dc84d6a44))

### Bug Fixes

* ensure login/logout routes handle server-side requests and reloads ([3645436](https://github.com/mightea/MotoManager/commit/36454368992f32b72f7188ab3d864d26e2487ae4))
* ensure maintenance location dropdown shows by default when locations exist ([d1eaf62](https://github.com/mightea/MotoManager/commit/d1eaf621d6a94259a2b78150b19b0e4e0c55e4de))
* handle busiestBike as string in dashboard stats ([17a954a](https://github.com/mightea/MotoManager/commit/17a954ab85de14727e38b41d52fae47b49534ae2))
* handle capitalized property names for busiest bike stats ([ea80309](https://github.com/mightea/MotoManager/commit/ea80309702d16e826c2a5821b28cd00bd1a13af1))
* remove incorrect api prefix from backend asset urls ([c9143c5](https://github.com/mightea/MotoManager/commit/c9143c516c8fa6ca0d6b939239dbfce7b23123f3))
* resolve 404 on login reload by fixing greedy proxy and synchronizing loaders ([bd3a31c](https://github.com/mightea/MotoManager/commit/bd3a31c26a8dc99089fad0ceb7a4e947ae9ec0e3))
* support snake_case property names from backend in dashboard stats ([2611fe4](https://github.com/mightea/MotoManager/commit/2611fe4ab0440b1865ed08c7898d8572515ba001))

## [2026.4.5](https://github.com/mightea/MotoManager/compare/2026.4.4...2026.4.5) (2026-04-12)

### Bug Fixes

* ensure environment variables are truly dynamic at runtime ([056f492](https://github.com/mightea/MotoManager/commit/056f492f0796f0f1d49f225467595ad70b68a2c3))

## [2026.4.4](https://github.com/mightea/MotoManager/compare/2026.4.3...2026.4.4) (2026-04-12)

### Bug Fixes

* ensure all image paths use the public backend URL ([731d192](https://github.com/mightea/MotoManager/commit/731d19270cd8027cd417bb510691a4988c1853fd))
* implement authenticated document downloads ([6a112a0](https://github.com/mightea/MotoManager/commit/6a112a0364a7a59a2e8e7818c4a36955e9539014))

## [2026.4.3](https://github.com/mightea/MotoManager/compare/2026.4.2...2026.4.3) (2026-04-12)

### Bug Fixes

* enhance proxy stability and support internal docker networking ([7c927f0](https://github.com/mightea/MotoManager/commit/7c927f061826bf3286348af3e2ac152236485437))

## [2026.4.2](https://github.com/mightea/MotoManager/compare/2026.4.1...2026.4.2) (2026-04-12)

### Bug Fixes

* implement robust server-side proxying for all API calls to avoid production CORS issues ([68ca9d2](https://github.com/mightea/MotoManager/commit/68ca9d2b47eb29822ecbfd8ed23139545d8f4da2))

## [2026.4.1](https://github.com/mightea/MotoManager/compare/2026.4.0...2026.4.1) (2026-04-12)

### Bug Fixes

* enable absolute backend URLs and runtime environment injection ([c42cebd](https://github.com/mightea/MotoManager/commit/c42cebd32aedbc760b9a550976a68334e16755f6))

## [2026.4.0](https://github.com/mightea/MotoManager/compare/2026.3.1...2026.4.0) (2026-04-11)

### Features

* disable add motorcycle and document buttons when offline ([4f5a15a](https://github.com/mightea/MotoManager/commit/4f5a15a90817a1b053992ee6455501c81dfd9877))
* enable offline data entry for issues/maintenance with auto-sync ([6843213](https://github.com/mightea/MotoManager/commit/6843213cacd6304e42ec092be9cefbd65108a655))
* enable offline torque specs management with auto-sync ([210fd75](https://github.com/mightea/MotoManager/commit/210fd75415f2c14d0f9eb7bc9022709b8d8f86eb))
* enhance frontend UX with skeletons, refactored forms, and loading states ([0972696](https://github.com/mightea/MotoManager/commit/097269668b938c74113221a4a250d22e11591551))
* improve image cropping quality and resolution ([e46f34b](https://github.com/mightea/MotoManager/commit/e46f34b373091098286611d53fe0f84b3af31267))
* improve offline mode with auth caching and better error handling ([f46b787](https://github.com/mightea/MotoManager/commit/f46b787c629e9e4a8b5e4439c4ed1fa4917007d5))
* migrate to external backend and remove local database ([8c42f62](https://github.com/mightea/MotoManager/commit/8c42f62424c25a14e04e769a9d11504f55818bbb))
* move server statistics link to admin area ([dbf95a3](https://github.com/mightea/MotoManager/commit/dbf95a34789a176da6afe9d354b45bc67c5a59c6))
* refactor to client-side rendered SPA and offline-capable PWA ([2e3043e](https://github.com/mightea/MotoManager/commit/2e3043eb5a5776419984559fed8892feb393e130))
* show changelog only for logged in users and fix lint issues ([a7a831e](https://github.com/mightea/MotoManager/commit/a7a831e5c4ae5b65f743620ff719c0902c42f6c8))
* update home dashboard to use /home endpoint and cleanup passkey routes ([c365bc4](https://github.com/mightea/MotoManager/commit/c365bc45b8f33a2cbd4b3c236c63b0b64cb7f4a2))

### Bug Fixes

* allow passkey login without specifying a username ([7c7505d](https://github.com/mightea/MotoManager/commit/7c7505d17e7ec6e785353b280593ac0edc690261))
* correctly pass nested publicKey to simplewebauthn library ([d4b32c4](https://github.com/mightea/MotoManager/commit/d4b32c424e14125cfdd71797369fc1d0a71f2518))
* enable SSR to support server-side resource routes and fix production build ([b7addb8](https://github.com/mightea/MotoManager/commit/b7addb849a2ce21271a9f0b962ee88f0ede7f537))
* ensure offline cache is properly cleaned by using syncCache for lists ([4e69f20](https://github.com/mightea/MotoManager/commit/4e69f206a3a14c1364d0f501361467aa822b0779))
* ensure UI updates after sync and prevent duplicate entries ([e498ff6](https://github.com/mightea/MotoManager/commit/e498ff6281456d6b8c801c3ad1d18cd7b0012974))
* prevent duplicate entries during sync and ensure surgical cache updates ([4c945ce](https://github.com/mightea/MotoManager/commit/4c945ceca4daf94a4c45de7d3206fe781c141121))
* prevent white screen on reload by adding HydrateFallback and safety checks ([faaa6cf](https://github.com/mightea/MotoManager/commit/faaa6cfe90b32fc7bc928e4526fe625cbba2bddc))
* resolve passkey JSON error and refine proxy implementation ([08a184b](https://github.com/mightea/MotoManager/commit/08a184be81888c3f783026e7dbbce0a9a622f807))
* resolve passkey JSON error by using Vite proxy and relative paths ([4b61788](https://github.com/mightea/MotoManager/commit/4b617886edb9a5e13e9e4ae64ef2084fd5e32f74))
* resolve TypeError in maintenance form and improve currency handling ([a473fac](https://github.com/mightea/MotoManager/commit/a473fac7133d644e251a0ba4e3b360241a90b2ce))
* resolve TypeErrors and restore missing data in documents and statistics ([4858372](https://github.com/mightea/MotoManager/commit/4858372dbd34145b1491a9d5116f0c43a187e4d2))
* restore passkey proxy routes for local development compatibility ([6ed1f60](https://github.com/mightea/MotoManager/commit/6ed1f6000a33de6518b373b650a4c3ae9c3959ad))
* settings page recovery and improved offline logging ([6362ff9](https://github.com/mightea/MotoManager/commit/6362ff9aad11c466a8db6a4d0bca22ecb24f1c59))
* use 127.0.0.1 for proxy and add safety checks for passkey options ([7151f5d](https://github.com/mightea/MotoManager/commit/7151f5d8c6893a12e3b4769e51de237e5372ed83))

### Performance Improvements

* use server-aggregated stats and improve dashboard resilience ([f19ab5c](https://github.com/mightea/MotoManager/commit/f19ab5cb6bf64ba91581e4ebb04b6fa77a060c32))

## [2026.3.1](https://github.com/mightea/MotoManager/compare/2026.3.0...2026.3.1) (2026-03-12)

### Features

* add country code to locations and use for homepage sorting ([1cf48b8](https://github.com/mightea/MotoManager/commit/1cf48b88446b178892a49b271e0c211af015b83c))
* display changelog on new release ([583329b](https://github.com/mightea/MotoManager/commit/583329bf9e263de2ecc82fdc14e9beb1c593cf35))

### Bug Fixes

* allow saving 4-digit year as fabrication date ([7e93ef7](https://github.com/mightea/MotoManager/commit/7e93ef7a3dcdd9ce59dd9ddf2e9dbf818d736d33))
* fix badge z-index and positioning on motorcycle card ([01b0d94](https://github.com/mightea/MotoManager/commit/01b0d94a546656105d2ff19a9973d9d7536e9ac8))

## [2026.3.0](https://github.com/mightea/MotoManager/compare/2026.2.9...2026.3.0) (2026-03-09)

### Features

* add filtering to maintenance list ([d89ad64](https://github.com/mightea/MotoManager/commit/d89ad64a196dac49e63aefe3e335622671a9ab55))
* add fuel recording to maintenance history with map integration ([b88ff4d](https://github.com/mightea/MotoManager/commit/b88ff4de3106293dbbd8679102d168d6813f9ac7))
* add fuel tank size and estimated range calculation ([8bbe69f](https://github.com/mightea/MotoManager/commit/8bbe69f3dff86a19256841d26f870dbb11e717df))
* add interactive map picker and location autocomplete for fuel entries ([332ab43](https://github.com/mightea/MotoManager/commit/332ab4305a665d1824b6099071b2df9b37a4ebef))
* add RoadTrip fuel data import ([a06e820](https://github.com/mightea/MotoManager/commit/a06e82067e3cc270eff21f752898a7d8e5fcb3ca))
* automatic fuel consumption and trip calculations ([7ae2f74](https://github.com/mightea/MotoManager/commit/7ae2f742b8281cc80cb55c80201dff38de36230c))
* display dual currencies for international maintenance items ([1845207](https://github.com/mightea/MotoManager/commit/184520727b5e7475c50cc3898e0d2872373ae320))
* enable cross-user document assignment ([479fef0](https://github.com/mightea/MotoManager/commit/479fef0d0dba68b7cc72e1f521fd17c4aedeffdd))
* enhance RoadTrip import with currency and location support ([628c430](https://github.com/mightea/MotoManager/commit/628c4303c0bdd6be4e237f0ac6857acd261e4ea7))
* improve fuel entry descriptions and auto-populate metadata ([0a46a16](https://github.com/mightea/MotoManager/commit/0a46a165c5f31abfbb80cdea9a6c960d411bb6f0))
* set fuel as default type in maintenance form ([78428f4](https://github.com/mightea/MotoManager/commit/78428f42b5ac69830a131acf60538de495b17964))
* use short identifiers for fuel types and display verbose labels ([aabb961](https://github.com/mightea/MotoManager/commit/aabb96115b48d605a116ec22731c2cfd3deea9f9))

### Bug Fixes

* address PR review comments on accessibility, delete button, and transaction error handling ([7b81d8b](https://github.com/mightea/MotoManager/commit/7b81d8bc26397978d1e840e62922e93902beb6da))
* correctly format currency in RoadTrip import preview ([9b1a2a5](https://github.com/mightea/MotoManager/commit/9b1a2a5a832bc046a6af0d09f2b393d9a04f8024))
* ensure Leaflet map is removed in MapPicker cleanup ([3c20b54](https://github.com/mightea/MotoManager/commit/3c20b5429b0b8c14a26d0484947b72937df9771d))
* ensure map visibility in edit dialog and improve picker robustness ([e1fcfa7](https://github.com/mightea/MotoManager/commit/e1fcfa71432630e6135b1046260a730c1824d108))
* improve RoadTrip CSV date parsing ([49e0345](https://github.com/mightea/MotoManager/commit/49e0345197fe7b90d0e2fa97d584690caadebc3b))
* make MapPicker SSR-safe by using dynamic imports for Leaflet ([3a201a3](https://github.com/mightea/MotoManager/commit/3a201a39ac57d277992c024fef1eeb5ddfdf9b1d))
* only show normalized cost in maintenance list when available ([d66178c](https://github.com/mightea/MotoManager/commit/d66178cd9c96531f37214b0f4cb8c9e87592ce1b))
* prevent recalculateFuelConsumption from modifying descriptions ([725980f](https://github.com/mightea/MotoManager/commit/725980f9f09547b45f355ecfe277c538d503e76b))
* prevent theme flash by applying class on server-side ([bd25dfd](https://github.com/mightea/MotoManager/commit/bd25dfd97390c50d590d8a4471fc596dd172e2b9))
* resolve empty map rendering in MapPicker modal ([e012a7d](https://github.com/mightea/MotoManager/commit/e012a7d0a7b61108da310d9592c5db81e5a29ed1))
* resolve hydration crash and fix mangled action logic ([ce74e0d](https://github.com/mightea/MotoManager/commit/ce74e0d47f625fa7159d973033b6970936655997))
* restrict location autocomplete to fuel entries only ([e82bf43](https://github.com/mightea/MotoManager/commit/e82bf43f9cd48a8c376564732815c3aaf7f7b2b7))

### Performance Improvements

* optimize fuel consumption recalculation with transaction and change check ([66ae460](https://github.com/mightea/MotoManager/commit/66ae460654669f6c2b43c1716fe5f6536a458e58))

## [2026.2.9](https://github.com/mightea/MotoManager/compare/2026.2.8...2026.2.9) (2026-02-26)

### Features

* implement robust offline read-only mode for PWA ([af81bc1](https://github.com/mightea/MotoManager/commit/af81bc1ca3a27eb55fd49fdfc6328f4cd60421f3))
* remove all PWA and offline mode related code ([3d23f4e](https://github.com/mightea/MotoManager/commit/3d23f4ecfe64a388db9b69c94c44b1fa147f038e))

### Bug Fixes

* ensure previous owners list updates automatically after save ([4d7b693](https://github.com/mightea/MotoManager/commit/4d7b6936422b85e70cc4b0b5f37bae3652713fa1))
* improve Service Worker and data caching for better offline stability ([a18caf3](https://github.com/mightea/MotoManager/commit/a18caf35c433ac8464bd089a3f7000c61d951ba1))
* make useIsOffline hook SSR-safe by removing .client suffix ([2743370](https://github.com/mightea/MotoManager/commit/2743370d2a399554c13e7eead25a1f659f4cfd48))
* resolve missing imports and undefined variables ([60a7121](https://github.com/mightea/MotoManager/commit/60a712135dc6997f10c51143630f0c1b750199fa))

## [2026.2.8](https://github.com/mightea/MotoManager/compare/2026.2.7...2026.2.8) (2026-02-25)

### Features

* add ability to record and manage previous owners for motorcycles ([a102fda](https://github.com/mightea/MotoManager/commit/a102fda3ca8c42825ab886172e0deb2e97ee467e))
* implement offline support with PWA manifest, service worker, and real-time status indicator ([603096a](https://github.com/mightea/MotoManager/commit/603096a6f4aca540bd07a5d7d6754faf2cea1515))

### Bug Fixes

* add PNG icons to PWA manifest for better platform compatibility ([a4839c5](https://github.com/mightea/MotoManager/commit/a4839c500e54fad8ee27432c186552a5082672bc))
* apply PWA review feedback - cache cleanup, error handling, and SW registration ([7d1680d](https://github.com/mightea/MotoManager/commit/7d1680d8d56b1940405c784090aadb2fbce2536c))
* update tests to match new cache key and offline error behavior ([1bce1ce](https://github.com/mightea/MotoManager/commit/1bce1ce17bccc63b2a1086dea369ea4bb4b2adf5))

## [2026.2.7](https://github.com/mightea/MotoManager/compare/2026.2.6...2026.2.7) (2026-02-24)

### Features

* add optional kilometer-based maintenance intervals ([164a203](https://github.com/mightea/MotoManager/commit/164a203fd946c2d43c07bac4b0f3cf5d580778c7))
* add user-configurable maintenance intervals for fork oil, brake fluid, and coolant ([93a83a7](https://github.com/mightea/MotoManager/commit/93a83a77a22588af6b02ba5020ae348f67f57e4e))
* ensure all configured maintenance types are listed in insights even without history ([3b29c85](https://github.com/mightea/MotoManager/commit/3b29c85e1ffa39403cde1c793330bd111445a5d7))
* make maintenance intervals configurable for each user ([ad70a83](https://github.com/mightea/MotoManager/commit/ad70a83a0499e2a058c33ea74ad11e5111ece783))
* rename model year to fabrication date and support MM/YYYY format ([77f721e](https://github.com/mightea/MotoManager/commit/77f721e9812411372587699ee4b617ee0175a2e8))

### Bug Fixes

* correct kmsSinceLast calculation when odometer data is missing or invalid ([bb7cc4b](https://github.com/mightea/MotoManager/commit/bb7cc4b1080c022aa91b955e6f09d61cf197c578))
* hide maintenance intervals if no previous data exists ([ca67080](https://github.com/mightea/MotoManager/commit/ca670801fa971b46e6d13c9e00ebacfec3b7ae54))
* resolve black box issue in torque specifications print layout ([cc4b3e4](https://github.com/mightea/MotoManager/commit/cc4b3e478bb468a0eb9d27fa298154979b6179cb))
* resolve ReferenceErrors and missing imports in maintenance intervals implementation ([790e1f6](https://github.com/mightea/MotoManager/commit/790e1f6500a485a2dd75c9b959da4816c22401c7))

## [2026.2.6](https://github.com/mightea/MotoManager/compare/2026.2.5...2026.2.6) (2026-02-23)

### Features

* implement comprehensive user management in admin panel ([9561079](https://github.com/mightea/MotoManager/commit/95610796a989bf408f1c8d82d0611c3390e9e90f))
* move settings to user dropdown in header ([83e74bb](https://github.com/mightea/MotoManager/commit/83e74bbcbe878ae19395f772f90a7eb4802f2427))

### Bug Fixes

* allow user dropdown to be visible by removing overflow-hidden from header ([1d021a0](https://github.com/mightea/MotoManager/commit/1d021a004a5e613ad4cd5d29d1cc8686926222d0))
* ensure torque spec text is black when printing ([81dcd73](https://github.com/mightea/MotoManager/commit/81dcd739dbe149aec68fa6756a35c387822df63d))
* further improve print styles for torque specs to ensure visibility ([bda9b0d](https://github.com/mightea/MotoManager/commit/bda9b0d16afda8f18791bb80e06637a993ce0b46))

## [2026.2.5](https://github.com/mightea/MotoManager/compare/2026.2.4...2026.2.5) (2026-02-23)

### Features

* add delete functionality to torque specifications with confirmation dialog ([ee678ff](https://github.com/mightea/MotoManager/commit/ee678ff8c540536382481e7c11adf9c422753cb4))
* add optimized print view for torque specifications with technical motorcycle data ([05eb7ec](https://github.com/mightea/MotoManager/commit/05eb7ec67068819394eac02ab0541f200f721a4a))
* implement passkey (WebAuthn) support for faster and more secure logins ([975a0f7](https://github.com/mightea/MotoManager/commit/975a0f7961e484b9ac3228233b732eefcc477c98))
* provide category suggestions in torque spec form using existing entries ([5e336b7](https://github.com/mightea/MotoManager/commit/5e336b7a3851be0032cec512119fb01e3ecc8fdd))

### Bug Fixes

* improve torque specification print stylesheet and ignore root PNGs ([fa96fc8](https://github.com/mightea/MotoManager/commit/fa96fc8bbc0a4946484f51051c29654842053129))

## [2026.2.4](https://github.com/mightea/MotoManager/compare/2026.2.3...2026.2.4) (2026-02-22)

### Features

* add fleet statistics page with yearly development data ([d07cb3f](https://github.com/mightea/MotoManager/commit/d07cb3fa8f2af97d086a05cc59b83a3712ddf40b))
* group all maintenance and fleet data by year ([1892df4](https://github.com/mightea/MotoManager/commit/1892df4cde5ff6dec31691bbd71f7aa566ddc1e3))
* improve maintenance record descriptions in list ([79146a8](https://github.com/mightea/MotoManager/commit/79146a8576777a77227785b4191a055da73a64e2))

### Bug Fixes

* docker build by forcing corepack installation to ([60f2c1e](https://github.com/mightea/MotoManager/commit/60f2c1e8072c175e942e94d954514d5bd450c8a7))
* docker build error by installing corepack via npm ([dc72ec1](https://github.com/mightea/MotoManager/commit/dc72ec16e9b5baaed1ce98a06f047e3e70596b77))
* proper version noting in changelog by disabling recommended bump in conventional-changelog plugin ([e4708d2](https://github.com/mightea/MotoManager/commit/e4708d287ff8390e7bf4f29ffc58b41741341712))

## [2026.2.3](https://github.com/mightea/MotoManager/compare/2026.2.2...2026.2.3) (2026-02-22)

### Features

* add last login time to user management in admin panel ([1c004d8](https://github.com/mightea/MotoManager/commit/1c004d830f3093c76a311947adf12424fb6857bf))
* calculate tire age from DOT code for maintenance and insights ([54fea9c](https://github.com/mightea/MotoManager/commit/54fea9c84e12ce01a6177e9f2849e48fabfbe115))
* display app version in settings and re-apply lint fixes ([e112feb](https://github.com/mightea/MotoManager/commit/e112febbb7496f4134e3d8fe5424f0b65e21a551))

## [2026.2.1](https://github.com/mightea/MotoManager/compare/2026.2.0...2026.2.1) (2026-02-22)

### Features

* adds titles ([094cf58](https://github.com/mightea/MotoManager/commit/094cf5887b1183080e49ba789fa57964b4df20b4))
* Adjust header behavior on motorcycle detail pages, making the main header scrollable on mobile and the detail header compact on scroll. ([c76b7f0](https://github.com/mightea/MotoManager/commit/c76b7f06bf3eba00d08ebebe6417920549e59342))
* enhance UI with improved spacing, sizing, and smooth expansion animations for lists and modals. ([91513e8](https://github.com/mightea/MotoManager/commit/91513e87efa408d8de3723f697f1ceb24e6dfca2))

### Bug Fixes

* accessibility, sequential preview regeneration, and sequential DB updates ([51b56ed](https://github.com/mightea/MotoManager/commit/51b56edd412d6bd1e21368dc89ba77d1e5bc1e0a))
* resolve type errors and update project mandates ([db021c6](https://github.com/mightea/MotoManager/commit/db021c61c30b09ef865850f7109a8d76f5db7134))
* satisfy exhaustive-deps lint rule in documents route ([0ca40d2](https://github.com/mightea/MotoManager/commit/0ca40d261b446ed1e50121130f68443f5e50bed5))

### Performance Improvements

* optimize database performance, image delivery, and security ([d653012](https://github.com/mightea/MotoManager/commit/d6530128e4f289dd84226390d813ce58dbb172d3))

## [2026.2.0](https://github.com/mightea/MotoManager/compare/2025.12.0...2026.2.0) (2026-02-15)

### Features

* Add functionality to regenerate all PDF document previews with cross-platform support and a dedicated admin setting. ([a853745](https://github.com/mightea/MotoManager/commit/a853745b02af94f8bbe61608530146c9af5fede4))
* Add script to add `tool_size` column to `torque_specs` table and update DB inspection to focus on `torque_specs`. ([55c47fa](https://github.com/mightea/MotoManager/commit/55c47fa0733779a35eac3b19a2fcb3b576e497b7))
* Implement dynamic currency selection in motorcycle and maintenance forms, fetching currency settings from the database. ([f0f4ef8](https://github.com/mightea/MotoManager/commit/f0f4ef869d203605dedf26a50a0e22816f7c15d5))
* Include currencies in motorcycle detail loader data and update component type usage. ([9a13ca4](https://github.com/mightea/MotoManager/commit/9a13ca4058d98c8b1f91418f97bfeefad0d43354))
* Introduce document privacy and normalized cost tracking, rebase database migrations, and add new database utility scripts. ([4180e63](https://github.com/mightea/MotoManager/commit/4180e630a4207116ca38ccd486696cf1fe43cee6))

### Bug Fixes

* attribute manual odometer readings to the last known activity date. ([539de9e](https://github.com/mightea/MotoManager/commit/539de9e2d37e4d92f8057736d0b63a1f4bc4da2a))
* attribute manual odometer readings to the last known activity date. ([cf5ae9f](https://github.com/mightea/MotoManager/commit/cf5ae9f3e1d4d57a4198f07d39c8263f94fed11a))
* Fall back to cost when normalizedCost is null in maintenance totals ([0930c63](https://github.com/mightea/MotoManager/commit/0930c63c82eaa1bb48bb46729602ccc0f034bc12))
* use explicit null checks in backfill script to handle zero values ([0d5be92](https://github.com/mightea/MotoManager/commit/0d5be92466f9bf7337d857618a95f11168851423))

## [2025.12.0](https://github.com/mightea/MotoManager/compare/2025.11.0...2025.12.0) (2026-02-15)

### Features

* Add a dashboard statistics display to the home page. ([2670779](https://github.com/mightea/MotoManager/commit/2670779514c3d9d53ab93f82b492ec43c134f387))
* Add a new server statistics page displaying key application metrics and counts for various entities. ([379deff](https://github.com/mightea/MotoManager/commit/379deffe1c8b3a3648304f9036189439e168d1f8))
* add admin settings for user and currency management ([eca6e12](https://github.com/mightea/MotoManager/commit/eca6e12a10945c0439e2b6bbd2533b821b8abf67))
* add battery type selection to maintenance form ([1559d8d](https://github.com/mightea/MotoManager/commit/1559d8d3fa13de0268e46a92bbf466c17fea102f))
* add capability to create new torque specifications ([edb1a9b](https://github.com/mightea/MotoManager/commit/edb1a9b3bd1f500d22d2e6dac1995b4783436399))
* add daily cron job for currency updates ([f8a1cfc](https://github.com/mightea/MotoManager/commit/f8a1cfc84d34985ae9ad35f11e71cd87c89133fa))
* add location tracking to maintenance workflow ([e1a0157](https://github.com/mightea/MotoManager/commit/e1a01571294fd6c7e3f4e9da27f2162bd9707c20))
* add maintenance insights to motorcycle detail page ([ad596f6](https://github.com/mightea/MotoManager/commit/ad596f68a49369c5d1855ed0c6ee673f2bf50cbe))
* add maintenance management (add/edit/view) ([741d26d](https://github.com/mightea/MotoManager/commit/741d26de584b64d257a48711eb3fdfa138414478))
* add settings screen for password change and location management ([470d1c6](https://github.com/mightea/MotoManager/commit/470d1c635379900c159dbfc7f9f5e5872d5869bd))
* add tool size field to torque specifications ([40c1e3b](https://github.com/mightea/MotoManager/commit/40c1e3b0b49a1317e7fa5d5c458fd7c43b60c87a))
* add torque specifications page to motorcycle details ([c14affe](https://github.com/mightea/MotoManager/commit/c14affed75fa9eb36e5aa732e2df70aed2b72a1f))
* add utility scripts for Drizzle migration management and database inspection. ([f7ad733](https://github.com/mightea/MotoManager/commit/f7ad733d02bbfb0415e1187647fa93c92fb32006))
* adds image upload and serves from cache ([498ff4b](https://github.com/mightea/MotoManager/commit/498ff4b55a4224c33d6450455993be9e306e892a))
* adds issue crud ([04a65b1](https://github.com/mightea/MotoManager/commit/04a65b17dfbba435aa81cd4109278c06eda09183))
* allow editing of torque specifications ([58a842e](https://github.com/mightea/MotoManager/commit/58a842e6b96b001dd1ad89abdc55e6ded1891d24))
* allow importing torque specs from other motorcycles ([657db12](https://github.com/mightea/MotoManager/commit/657db12b25139cfd2e179b3b45fd454b42526705))
* Centralize and standardize number and currency formatting to use Swiss-style separators across components. ([a193200](https://github.com/mightea/MotoManager/commit/a1932002cabcd6ab5709297279eee6e1551e0d3f))
* display and upload images ([0e5f930](https://github.com/mightea/MotoManager/commit/0e5f930f8536e3556ed24915d237dcb6b79cb84c))
* display motorcycle ownership and usage statistics on the detail page, supported by a new duration formatting utility. ([aebc3a7](https://github.com/mightea/MotoManager/commit/aebc3a766c786f236ffbab90e99df01495a55c20))
* document upload and management ([14172c5](https://github.com/mightea/MotoManager/commit/14172c5a9116f2777d37e4b313132bf7384ebfcc))
* enhance motorcycle detail page header ([9cae3f8](https://github.com/mightea/MotoManager/commit/9cae3f8c4da738d3dd902f16474df209a3f06539))
* expand maintenance item details to full width ([65341c0](https://github.com/mightea/MotoManager/commit/65341c0366eb06cb9bebcb591fe19832c83080c0))
* Extract server-side file handling logic for documents and images into dedicated services. ([d0f8781](https://github.com/mightea/MotoManager/commit/d0f8781317f205dfb916e8eed3186fcf427966ba))
* group maintenance history items ([143a7ab](https://github.com/mightea/MotoManager/commit/143a7ab10e203e56f1a8babe6636ad2f522182b4))
* Implement maintenance record deletion and remove obsolete database inspection scripts. ([584f6aa](https://github.com/mightea/MotoManager/commit/584f6aacc12e1c74b3794f4d1bd558f50f4c8751))
* implements smart scroll-away header on detail pages ([f52a932](https://github.com/mightea/MotoManager/commit/f52a93298dded224c5027e332c9a4b78fc34321f))
* integrate frankfurter api for auto currency rates ([60f9d23](https://github.com/mightea/MotoManager/commit/60f9d239cf2ce6047e8c3f6be6de358c5afc0d84))
* limit currency factor precision in UI to two digits ([5ed2f16](https://github.com/mightea/MotoManager/commit/5ed2f1696881e949d63600f948cd3e6c3ed52741))
* make dialogs full width on mobile ([63ea612](https://github.com/mightea/MotoManager/commit/63ea61203aebb47fdef7f8e381e164e49091b292))
* open issue dialog fixes ([86253c4](https://github.com/mightea/MotoManager/commit/86253c497a7073dc0c8e8468964bd6297bc1f6c0))
* playwright tests, migrations, initial registration ([6d0f953](https://github.com/mightea/MotoManager/commit/6d0f953eceae28d798ce49e63d34df10c300445a))
* refactor maintenance list display ([71e3464](https://github.com/mightea/MotoManager/commit/71e34649dbed356371be8628043f5a50900be08b))
* unifies delete confirmation dialogs ([52ab30e](https://github.com/mightea/MotoManager/commit/52ab30e16f1f5e3d0fffec492455242684b8a5ac))
* update maintenance form type selection and dynamic fields ([7cc80b9](https://github.com/mightea/MotoManager/commit/7cc80b9e63fee95202dd92f2d8d6e7079cf50f2a))
* update maintenance insights to show history (date, duration, kms) instead of due date ([bb15c89](https://github.com/mightea/MotoManager/commit/bb15c89c0bd4cc7c568d46ec25d732f30b532b3e))

### Bug Fixes

* Improve accessibility in torque specification form, refine home stats tests, and update dependencies. ([c7a3829](https://github.com/mightea/MotoManager/commit/c7a38295348553405e337a6e62ed301a82fdc92f))
* invert currency rate for correct conversion direction ([41bb6a5](https://github.com/mightea/MotoManager/commit/41bb6a52d474adcd2940f096ae0706e1897c3da6))
* only show import button if source motorcycles have torque specs ([066781e](https://github.com/mightea/MotoManager/commit/066781e361616e09092b579822c765e19d3f46e3))
* zoom issue on iOS ([2dcd3e4](https://github.com/mightea/MotoManager/commit/2dcd3e45f922d3f14ceb29e67009ca99edad7dcf))

### Reverts

* Revert "feat: improves rendering performance" ([ef05c2e](https://github.com/mightea/MotoManager/commit/ef05c2e2dbf7ae94afa7eec7fd0aff34c73f54a7))
* Revert "feat: adds server side caching" ([ab65156](https://github.com/mightea/MotoManager/commit/ab6515678fb83900e67873f17a8f914bb88dc23c))
* Revert "feat: adds loading indicator" ([15d6caf](https://github.com/mightea/MotoManager/commit/15d6caf25e1db4e9da1481754d54a5438bc05a8a))

## [2025.11.0](https://github.com/mightea/motobase/compare/2025.10.12...2025.11.0) (2025-11-16)

### Features

* adds loading indicator ([ef461c9](https://github.com/mightea/motobase/commit/ef461c9b0085293ac426f3c4074d8f708964067d))
* adds server side caching ([d40f3d9](https://github.com/mightea/motobase/commit/d40f3d9c56c939b25fbd6e84873893cbd1a70707))
* adds server statistics page ([0e15834](https://github.com/mightea/motobase/commit/0e158341ff0c141e38737b7f87a5f6475a382c9d))
* ensures that at least one currency is available ([cbc4b1f](https://github.com/mightea/motobase/commit/cbc4b1ff9c969f0cbc4c72347d75dc9c05b03c39))
* improves rendering performance ([0e22235](https://github.com/mightea/motobase/commit/0e22235a76e04abd87ddf46eef7f36b1bcf105ae))

### Bug Fixes

* corrects post actions on the motorcycle page ([19afae7](https://github.com/mightea/motobase/commit/19afae7548717a008240157e4773263d9e4e8af3))
* fixes dialog sizing issues ([a806bc5](https://github.com/mightea/motobase/commit/a806bc54ab9714f4a4bf47b63fdb861f3f2692c3))

## [2025.10.12](https://github.com/mightea/motobase/compare/2025.10.11...2025.10.12) (2025-10-20)

### Bug Fixes

* fixes migration issue ([315067f](https://github.com/mightea/motobase/commit/315067f78f54949d508a46f9c389d3b1aa1e4034))
* show cross-owner document assignments and fix dialog overflow ([b879389](https://github.com/mightea/motobase/commit/b8793892595dc16f00037c0f7145617842bd3098))

## [2025.11.0](https://github.com/mightea/motobase/compare/2025.10.10...2025.11.0) (2025-10-20)

### Features

* enable importing torque specs between motorcycles ([b119352](https://github.com/mightea/motobase/commit/b119352630d219600e2058f42b3a02b05e654ec2))
* enables importing torque data from all users ([80fbbdd](https://github.com/mightea/motobase/commit/80fbbdd21f96d0147713a9ba69dcf027c0b55ee1))
* enables setting documents to private ([d3414c0](https://github.com/mightea/motobase/commit/d3414c0117901c05c6e6938c5a81c375d5fe6929))

### Bug Fixes

* fixes dialog height on tablet and above ([49ae799](https://github.com/mightea/motobase/commit/49ae799cc35e6364692a605096f110c1c6feb867))

## [2025.10.10](https://github.com/mightea/motobase/compare/2025.10.9...2025.10.10) (2025-10-20)

### Bug Fixes

* The App version is now defined as an env variable ([0ec46b6](https://github.com/mightea/motobase/commit/0ec46b6f861a3b07ef8141d877a7e1433bf98674))

## [2025.10.9](https://github.com/mightea/motobase/compare/2025.10.8...2025.10.9) (2025-10-19)

### Features

* adds release-it ([8155167](https://github.com/mightea/motobase/commit/8155167ef4467a83721f88e08375ce656b3f3824))

### Bug Fixes

* post to invalid routes on the motorcycle page ([58886d8](https://github.com/mightea/motobase/commit/58886d8569f7b90d1ed88ca708ff97dcb54356fa))
