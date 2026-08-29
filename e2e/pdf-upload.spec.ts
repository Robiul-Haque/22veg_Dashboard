import { test, expect } from '@playwright/test';
import path from 'node:path';

test.describe('Supplier PDF Catalog Upload & Manage Prices E2E Workflow', () => {
  test('should open PDF modal, upload catalog, see progress states and inspect upload history', async ({ page }) => {
    // Intercept and handle backend API routes for deterministic browser testing
    await page.route('**/api/v1/product-imports', async (route) => {
      if (route.request().method() === 'POST') {
        return route.fulfill({
          status: 202,
          contentType: 'application/json',
          body: JSON.stringify({
            success: true,
            statusCode: 202,
            message: 'Product import job accepted for processing',
            data: {
              id: 'job_test_123',
              fileName: 'sample_catalog.pdf',
              fileSize: 2048,
              status: 'COMPLETED',
              totalRows: 4,
              processedRows: 4,
              successfulRows: 4,
              updatedRows: 0,
              failedRows: 0,
              createdAt: new Date().toISOString(),
            },
          }),
        });
      } else {
        return route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({
            success: true,
            data: [
              {
                id: 'job_test_123',
                fileName: 'sample_catalog.pdf',
                fileSize: 2048,
                status: 'COMPLETED',
                totalRows: 4,
                processedRows: 4,
                successfulRows: 4,
                updatedRows: 0,
                failedRows: 0,
                createdAt: new Date().toISOString(),
              },
            ],
            meta: { total: 1, page: 1, limit: 10, totalPages: 1 },
          }),
        });
      }
    });

    await page.route('**/api/v1/product-imports/job_test_123', async (route) => {
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          success: true,
          data: {
            id: 'job_test_123',
            fileName: 'sample_catalog.pdf',
            fileSize: 2048,
            status: 'COMPLETED',
            totalRows: 4,
            processedRows: 4,
            successfulRows: 4,
            updatedRows: 0,
            failedRows: 0,
            errors: [],
            createdAt: new Date().toISOString(),
          },
        }),
      });
    });

    // 1. Log in as Supplier
    await page.goto('/login?role=supplier');
    await page.locator('input[type="email"], input[name="email"]').fill('tom@kentvegbox.co.uk');
    await page.locator('input[type="password"], input[name="password"]').fill('Password@123');
    await page.locator('button[type="submit"]').click();
    await expect(page).toHaveURL(/\/dashboard\/supplier/, { timeout: 10000 });

    // 2. Visit Supplier Dashboard Manage Price List
    await page.goto('/dashboard/supplier/manage-price');

    // 3. Verify Manage Prices page is loaded
    await expect(page.locator('h1')).toContainText('Manage Price List');

    // 3. Click "Upload PDF Catalog" button
    const uploadBtn = page.getByRole('button', { name: /Upload PDF Catalog/i });
    await expect(uploadBtn).toBeVisible();
    await uploadBtn.click();

    // 4. Verify PDF Upload Modal is displayed
    await expect(page.getByRole('heading', { name: /Upload PDF Product Catalog/i })).toBeVisible();

    // 5. Select sample PDF file from fixtures
    const samplePdfPath = path.resolve('e2e/fixtures/sample_catalog.pdf');
    const fileInput = page.locator('input[type="file"]');
    await fileInput.setInputFiles(samplePdfPath);

    // Verify file name is shown in dropzone
    await expect(page.getByText('sample_catalog.pdf')).toBeVisible();

    // 6. Click "Process PDF Catalog" button
    const processBtn = page.getByRole('button', { name: /Process PDF Catalog/i });
    await expect(processBtn).toBeVisible();
    await processBtn.click();

    // 7. Verify processing status and completed ingestion metrics appear
    await expect(
      page.getByRole('heading', { name: /Ingestion Completed/i })
    ).toBeVisible({ timeout: 5000 });

    // 8. Close modal
    const closeBtn = page.getByRole('button', { name: /Close|Cancel/i }).last();
    await closeBtn.click();

    // 9. Open and check Upload History modal
    const historyBtn = page.getByRole('button', { name: /Upload History/i });
    await expect(historyBtn).toBeVisible();
    await historyBtn.click();

    await expect(page.getByRole('heading', { name: /PDF Catalog Ingestion History/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'sample_catalog.pdf' })).toBeVisible();
  });
});
