# R4 Hub Folder Structure

Generated on: 2026-12-12

```bash
├── client/
│   ├── public/
│   │   ├── apple-touch-icon.png
│   │   ├── BingSiteAuth.xml
│   │   ├── display.png
│   │   ├── favicon-16x16.png
│   │   ├── favicon-32x32.png
│   │   ├── favicon-96x96.png
│   │   ├── favicon.ico
│   │   ├── favicon.svg
│   │   ├── manifest.json
│   │   ├── robots.txt
│   │   ├── screenshot-desktop.jpeg
│   │   ├── screenshot-mobile.jpeg
│   │   ├── sitemap.xml
│   │   ├── web-app-manifest-192x192.png
│   │   └── web-app-manifest-512x512.png
│   ├── src/
│   │   ├── app/
│   │   │   ├── config/
│   │   │   │   ├── env.js
│   │   │   │   └── index.js
│   │   │   ├── providers/
│   │   │   │   ├── AppProviders.jsx
│   │   │   │   └── index.js
│   │   │   ├── router/
│   │   │   │   ├── AppRouter.jsx
│   │   │   │   ├── index.js
│   │   │   │   └── RouteConfiguration.jsx
│   │   │   └── index.js
│   │   ├── assets/
│   │   │   ├── favicon_io.zip
│   │   │   ├── favicon.zip
│   │   │   └── logo-mark.png
│   │   ├── components/
│   │   │   ├── custom/
│   │   │   │   ├── identity/
│   │   │   │   │   └── ProfileDropdown.jsx
│   │   │   │   ├── layout/
│   │   │   │   │   ├── loader/
│   │   │   │   │   │   ├── index.js
│   │   │   │   │   │   └── Loader.jsx
│   │   │   │   │   ├── index.js
│   │   │   │   │   └── ScrollToTop.jsx
│   │   │   │   ├── Logo.jsx
│   │   │   │   └── ThemeToggler.jsx
│   │   │   └── ui/
│   │   │       ├── custom/
│   │   │       │   ├── layouts/
│   │   │       │   │   ├── container/
│   │   │       │   │   │   ├── Container.jsx
│   │   │       │   │   │   └── index.js
│   │   │       │   │   ├── featureGrid/
│   │   │       │   │   │   ├── FeatureGrid.jsx
│   │   │       │   │   │   └── index.js
│   │   │       │   │   ├── section/
│   │   │       │   │   │   ├── index.js
│   │   │       │   │   │   └── Section.jsx
│   │   │       │   │   └── index.js
│   │   │       │   ├── DashboardRedirect.jsx
│   │   │       │   └── FormError.jsx
│   │   │       ├── typography/
│   │   │       │   ├── Heading.jsx
│   │   │       │   └── Text.jsx
│   │   │       ├── avatar.jsx
│   │   │       ├── badge.jsx
│   │   │       ├── breadcrumb.jsx
│   │   │       ├── button.jsx
│   │   │       ├── card.jsx
│   │   │       ├── collapsible.jsx
│   │   │       ├── dropdown-menu.jsx
│   │   │       ├── field.jsx
│   │   │       ├── input.jsx
│   │   │       ├── label.jsx
│   │   │       ├── MANDATORY_READ.md
│   │   │       ├── popover.jsx
│   │   │       ├── separator.jsx
│   │   │       ├── sheet.jsx
│   │   │       ├── sidebar.jsx
│   │   │       ├── skeleton.jsx
│   │   │       ├── switch.jsx
│   │   │       ├── tabs.jsx
│   │   │       ├── textarea.jsx
│   │   │       └── tooltip.jsx
│   │   ├── hooks/
│   │   │   ├── use-mobile.js
│   │   │   ├── useResources.js
│   │   │   └── useSignOut.js
│   │   ├── lib/
│   │   │   ├── services/
│   │   │   │   ├── analyticsService.js
│   │   │   │   ├── index.js
│   │   │   │   └── resourceService.js
│   │   │   ├── axios.js
│   │   │   └── utils.js
│   │   ├── modules/
│   │   │   ├── administration/
│   │   │   │   ├── sandbox/
│   │   │   │   │   ├── pages/
│   │   │   │   │   │   └── Test.jsx
│   │   │   │   │   ├── routes/
│   │   │   │   │   │   ├── index.js
│   │   │   │   │   │   └── sandbox.routes.jsx
│   │   │   │   │   └── index.js
│   │   │   │   └── index.js
│   │   │   ├── gateway/
│   │   │   │   ├── layouts/
│   │   │   │   │   ├── GatewayFooter.jsx
│   │   │   │   │   ├── GatewayHeader.jsx
│   │   │   │   │   ├── index.js
│   │   │   │   │   └── MarketingLayout.jsx
│   │   │   │   ├── pages/
│   │   │   │   │   └── LandingPage.jsx
│   │   │   │   ├── routes/
│   │   │   │   │   ├── gateway.routes.jsx
│   │   │   │   │   └── index.js
│   │   │   │   └── index.js
│   │   │   ├── identity/
│   │   │   │   ├── components/
│   │   │   │   │   ├── AuthTextField.jsx
│   │   │   │   │   └── index.js
│   │   │   │   ├── layouts/
│   │   │   │   │   ├── AuthLayout.jsx
│   │   │   │   │   └── index.js
│   │   │   │   ├── pages/
│   │   │   │   │   ├── AccountPage.jsx
│   │   │   │   │   ├── LoginPage.jsx
│   │   │   │   │   └── RegisterPage.jsx
│   │   │   │   ├── routes/
│   │   │   │   │   ├── identity.routes.jsx
│   │   │   │   │   └── index.js
│   │   │   │   ├── validators/
│   │   │   │   │   ├── authSchema.js
│   │   │   │   │   └── index.js
│   │   │   │   └── index.js
│   │   │   ├── toolDashboard/
│   │   │   │   ├── components/
│   │   │   │   │   ├── overview/
│   │   │   │   │   │   ├── index.js
│   │   │   │   │   │   ├── Navbar.jsx
│   │   │   │   │   │   ├── navigation.js
│   │   │   │   │   │   ├── RightPanel.jsx
│   │   │   │   │   │   └── Sidebar.jsx
│   │   │   │   │   └── index.js
│   │   │   │   ├── layouts/
│   │   │   │   │   ├── index.js
│   │   │   │   │   └── ParentLayout.jsx
│   │   │   │   ├── routes/
│   │   │   │   │   ├── index.js
│   │   │   │   │   └── toolDashboard.routes.jsx
│   │   │   │   └── index.js
│   │   │   └── index.js
│   │   ├── platform/
│   │   │   ├── api/
│   │   │   │   ├── interceptors/
│   │   │   │   │   ├── auth.interceptor.js
│   │   │   │   │   ├── index.js
│   │   │   │   │   └── response.interceptor.js
│   │   │   │   ├── apiClient.js
│   │   │   │   ├── apiError.js
│   │   │   │   ├── index.js
│   │   │   │   ├── request.service.js
│   │   │   │   └── sessionRefresh.js
│   │   │   ├── context/
│   │   │   │   ├── CommonContext.jsx
│   │   │   │   ├── CommonProvider.jsx
│   │   │   │   ├── index.js
│   │   │   │   └── useCommon.js
│   │   │   ├── identity/
│   │   │   │   ├── identity.service.js
│   │   │   │   ├── IdentityContext.jsx
│   │   │   │   ├── IdentityProvider.jsx
│   │   │   │   ├── index.js
│   │   │   │   └── useIdentity.js
│   │   │   ├── routing/
│   │   │   │   ├── index.js
│   │   │   │   └── ProtectedRoute.jsx
│   │   │   ├── session/
│   │   │   │   ├── index.js
│   │   │   │   ├── sessionManager.js
│   │   │   │   └── tokenStorage.js
│   │   │   ├── theme/
│   │   │   │   ├── index.js
│   │   │   │   ├── ThemeContext.jsx
│   │   │   │   ├── ThemeProvider.jsx
│   │   │   │   └── useTheme.js
│   │   │   ├── data.js
│   │   │   ├── index.js
│   │   │   ├── MetaDataInsert.jsx
│   │   │   ├── ogImage.js
│   │   │   └── SEO.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.development
│   ├── .env.example
│   ├── .env.production
│   ├── .gitignore
│   ├── components.json
│   ├── eslint.config.js
│   ├── generate-sitemap.js
│   ├── index.html
│   ├── jsconfig.json
│   ├── package.json
│   ├── README.md
│   ├── vercel.json
│   └── vite.config.js
├── config/
│   └── generate-structure.js
├── server/
│   ├── src/
│   │   ├── app/
│   │   │   ├── bootstrap/
│   │   │   │   ├── database.js
│   │   │   │   └── index.js
│   │   │   ├── config/
│   │   │   │   ├── middleware/
│   │   │   │   │   ├── index.js
│   │   │   │   │   ├── upload.js
│   │   │   │   │   └── validateImageContent.js
│   │   │   │   ├── cloudinary.js
│   │   │   │   ├── cors.js
│   │   │   │   ├── env.js
│   │   │   │   └── index.js
│   │   │   ├── lib/
│   │   │   │   ├── constants/
│   │   │   │   │   ├── httpStatus.js
│   │   │   │   │   ├── imageProvider.js
│   │   │   │   │   ├── index.js
│   │   │   │   │   ├── resourceStatus.js
│   │   │   │   │   ├── roleStatus.js
│   │   │   │   │   └── themeStatus.js
│   │   │   │   ├── services/
│   │   │   │   │   ├── imageStorage/
│   │   │   │   │   │   ├── providers/
│   │   │   │   │   │   │   ├── cloudinary.provider.js
│   │   │   │   │   │   │   └── index.js
│   │   │   │   │   │   ├── imageStorage.service.js
│   │   │   │   │   │   └── index.js
│   │   │   │   │   └── index.js
│   │   │   │   ├── utils/
│   │   │   │   │   ├── error/
│   │   │   │   │   │   ├── appError.js
│   │   │   │   │   │   ├── errorCodes.js
│   │   │   │   │   │   ├── errorHandler.js
│   │   │   │   │   │   ├── index.js
│   │   │   │   │   │   ├── notFound.js
│   │   │   │   │   │   └── uploadErrorHandler.js
│   │   │   │   │   ├── http/
│   │   │   │   │   │   ├── index.js
│   │   │   │   │   │   └── requestMetadata.js
│   │   │   │   │   ├── validation/
│   │   │   │   │   │   ├── email.schema.js
│   │   │   │   │   │   ├── index.js
│   │   │   │   │   │   ├── objectId.schema.js
│   │   │   │   │   │   ├── password.schema.js
│   │   │   │   │   │   ├── url.schema.js
│   │   │   │   │   │   └── validateRequest.js
│   │   │   │   │   ├── apiResponse.js
│   │   │   │   │   ├── asyncHandler.js
│   │   │   │   │   ├── index.js
│   │   │   │   │   └── presenter.js
│   │   │   │   └── index.js
│   │   │   ├── routes/
│   │   │   │   └── api.js
│   │   │   ├── app.js
│   │   │   ├── index.js
│   │   │   └── server.js
│   │   ├── modules/
│   │   │   ├── identity/
│   │   │   │   ├── controllers/
│   │   │   │   │   ├── account.controller.js
│   │   │   │   │   ├── auth.controller.js
│   │   │   │   │   └── index.js
│   │   │   │   ├── middleware/
│   │   │   │   │   └── authenticate.js
│   │   │   │   ├── models/
│   │   │   │   │   ├── index.js
│   │   │   │   │   ├── Session.js
│   │   │   │   │   └── User.js
│   │   │   │   ├── presenters/
│   │   │   │   │   ├── index.js
│   │   │   │   │   ├── session.presenter.js
│   │   │   │   │   └── user.presenter.js
│   │   │   │   ├── repositories/
│   │   │   │   │   ├── index.js
│   │   │   │   │   ├── session.repository.js
│   │   │   │   │   └── user.repository.js
│   │   │   │   ├── routes/
│   │   │   │   │   ├── auth.routes.js
│   │   │   │   │   └── index.js
│   │   │   │   ├── security/
│   │   │   │   │   ├── accessToken.service.js
│   │   │   │   │   ├── index.js
│   │   │   │   │   ├── password.service.js
│   │   │   │   │   ├── refreshToken.service.js
│   │   │   │   │   ├── session.service.js
│   │   │   │   │   └── tokenHasher.js
│   │   │   │   ├── services/
│   │   │   │   │   ├── account.service.js
│   │   │   │   │   ├── auth.service.js
│   │   │   │   │   ├── avatar.service.js
│   │   │   │   │   └── index.js
│   │   │   │   ├── validators/
│   │   │   │   │   ├── index.js
│   │   │   │   │   ├── loginRequestSchema.js
│   │   │   │   │   ├── logoutRequestSchema.js
│   │   │   │   │   ├── refreshRequestSchema.js
│   │   │   │   │   ├── registerRequestSchema.js
│   │   │   │   │   ├── updateAvatarUrlRequestSchema.js
│   │   │   │   │   ├── updatePreferencesRequestSchema.js
│   │   │   │   │   └── updateProfileRequestSchema.js
│   │   │   │   └── index.js
│   │   │   ├── resources/
│   │   │   │   ├── controllers/
│   │   │   │   │   ├── index.js
│   │   │   │   │   └── resource.controller.js
│   │   │   │   ├── models/
│   │   │   │   │   ├── index.js
│   │   │   │   │   └── Resource.js
│   │   │   │   ├── presenters/
│   │   │   │   │   ├── index.js
│   │   │   │   │   └── resource.presenter.js
│   │   │   │   ├── repositories/
│   │   │   │   │   ├── index.js
│   │   │   │   │   └── resource.repository.js
│   │   │   │   ├── routes/
│   │   │   │   │   ├── index.js
│   │   │   │   │   └── resource.routes.js
│   │   │   │   ├── services/
│   │   │   │   │   ├── index.js
│   │   │   │   │   └── resource.service.js
│   │   │   │   ├── validators/
│   │   │   │   │   ├── createResourceRequestSchema.js
│   │   │   │   │   ├── getResourcesQuerySchema.js
│   │   │   │   │   ├── index.js
│   │   │   │   │   ├── resourceIdParamsSchema.js
│   │   │   │   │   └── updateResourceRequestSchema.js
│   │   │   │   └── index.js
│   │   │   └── index.js
│   │   └── index.js
│   ├── tests/
│   │   └── rest/
│   │       ├── account/
│   │       │   ├── preferense.rest
│   │       │   └── user-avatar.rest
│   │       ├── resources/
│   │       │   └── resource.rest
│   │       ├── test-assets/
│   │       │   ├── avatar-2.png
│   │       │   ├── avatar.jpg
│   │       │   ├── document.txt
│   │       │   └── png-1mb.png
│   │       ├── auth.rest
│   │       ├── profile.rest
│   │       └── system.rest
│   ├── .env.development
│   ├── .env.example
│   ├── .env.production
│   ├── .gitignore
│   └── package.json
├── .gitignore
├── LICENCE
├── package.json
└── README.md
```
