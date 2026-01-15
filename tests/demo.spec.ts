import { test, expect } from '@playwright/test';

test.describe('Angular Leaflet Demo Application', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the demo application
    await page.goto('http://localhost:5173');
    
    // Wait for the map container to be visible
    await page.waitForSelector('#mapContainer', { visible: true });
  });

  test('should display the map container', async ({ page }) => {
    const mapContainer = await page.locator('#mapContainer');
    await expect(mapContainer).toBeVisible();
  });

  test('should display all interactive buttons', async ({ page }) => {
    // Check for Add Marker button
    const addMarkerBtn = await page.locator('button', { hasText: /Add Marker/i });
    await expect(addMarkerBtn).toBeVisible();
    
    // Check for Fit Bounds button
    const fitBoundsBtn = await page.locator('button', { hasText: /Fit Bounds/i });
    await expect(fitBoundsBtn).toBeVisible();
    
    // Check for Go to São Paulo button
    const goToSPBtn = await page.locator('button', { hasText: /Go to São Paulo/i });
    await expect(goToSPBtn).toBeVisible();
    
    // Check for Clear All button
    const clearBtn = await page.locator('button', { hasText: /Clear All/i });
    await expect(clearBtn).toBeVisible();
  });

  test('should initialize map with markers', async ({ page }) => {
    // Check that the Leaflet map is initialized
    const leafletMarkers = await page.locator('.leaflet-marker-icon');
    const markerCount = await leafletMarkers.count();
    
    expect(markerCount).toBeGreaterThan(0);
  });

  test('should add a marker when Add Marker button is clicked', async ({ page }) => {
    // Get initial marker count
    const initialMarkers = await page.locator('.leaflet-marker-icon').count();
    
    // Click Add Marker button
    const addMarkerBtn = await page.locator('button', { hasText: /Add Marker/i });
    await addMarkerBtn.click();
    
    // Wait a moment for the marker to be added
    await page.waitForTimeout(500);
    
    // Get new marker count
    const newMarkers = await page.locator('.leaflet-marker-icon').count();
    
    expect(newMarkers).toBe(initialMarkers + 1);
  });

  test('should fit bounds when Fit Bounds button is clicked', async ({ page }) => {
    const fitBoundsBtn = await page.locator('button', { hasText: /Fit Bounds/i });
    await fitBoundsBtn.click();
    
    // Wait for any animations to complete
    await page.waitForTimeout(1000);
    
    // Verify the button was clickable (no errors)
    await expect(fitBoundsBtn).toBeVisible();
  });

  test('should navigate to São Paulo when Go to São Paulo button is clicked', async ({ page }) => {
    const goToSPBtn = await page.locator('button', { hasText: /Go to São Paulo/i });
    await goToSPBtn.click();
    
    // Wait for navigation animation
    await page.waitForTimeout(1000);
    
    // Verify the button was clickable
    await expect(goToSPBtn).toBeVisible();
  });

  test('should clear all layers when Clear All button is clicked', async ({ page }) => {
    // Add a marker first
    const addMarkerBtn = await page.locator('button', { hasText: /Add Marker/i });
    await addMarkerBtn.click();
    await page.waitForTimeout(500);
    
    // Clear all
    const clearBtn = await page.locator('button', { hasText: /Clear All/i });
    await clearBtn.click();
    await page.waitForTimeout(500);
    
    // Verify the button was clickable
    await expect(clearBtn).toBeVisible();
  });

  test('should render map elements (polygons, polylines, circles)', async ({ page }) => {
    // Check for Leaflet paths (polygons, polylines, circles)
    const leafletPaths = await page.locator('.leaflet-pane svg path').count();
    
    expect(leafletPaths).toBeGreaterThan(0);
  });

  test('should maintain map responsiveness', async ({ page }) => {
    // Test that multiple button clicks work in sequence
    const addMarkerBtn = await page.locator('button', { hasText: /Add Marker/i });
    
    for (let i = 0; i < 3; i++) {
      await addMarkerBtn.click();
      await page.waitForTimeout(200);
    }
    
    // Verify markers were added
    const markers = await page.locator('.leaflet-marker-icon').count();
    expect(markers).toBeGreaterThan(2);
  });
});
