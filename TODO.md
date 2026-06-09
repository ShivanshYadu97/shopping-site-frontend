# TODO: Convert Standalone Components to Non-Standalone

1. [x] Update FeatureModule: Move components to declarations, add necessary imports (RouterModule, MatIconModule, MatMenuModule, NgIf, NgForOf, SharedModule).
2. [x] Update SharedModule: Move components to declarations (including NavContentComponent), add necessary imports (RouterModule, MatIconModule, MatMenuModule, NgIf, NgForOf).
3. [x] Update app.component.ts: Import SharedModule and FeatureModule instead of direct components.
4. [x] Convert products.component.ts: Remove standalone: true and imports array.
5. [x] Convert shared.component.ts: Remove standalone: true and imports array.
6. [x] Convert navbar.component.ts: Remove standalone: true and imports array.
7. [x] Convert product-slider.component.ts: Remove standalone: true and imports array.
8. Convert main-carousel.component.ts: Remove standalone: true and imports array.
9. [x] Convert home.component.ts: Remove standalone: true and imports array.
10. Convert nav-content.component.ts: Remove standalone: true and imports array.
11. [x] Convert home-product-card.component.ts: Remove standalone: true and imports array.
12. Convert feature.component.ts: Remove standalone: true and imports array.
13. Convert footer.component.ts: Remove standalone: true and imports array.
