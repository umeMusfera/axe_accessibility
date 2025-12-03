import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
   

function snapshotFingerprint(accessibilitySnapshot){
  const relevantData = accessibilitySnapshot.violations.map(violation => ({
    id: violation.id,
     targets: violation.nodes.map(node => node.target),
  }))
  return JSON.stringify(relevantData, null, 2);

}; 


test('Axe accessibility snapshot test', async ({ page }) => {
  await page.goto("https://github.com");

  const accessibilitySnapshot = await new AxeBuilder({ page }).analyze();
  expect(snapshotFingerprint(accessibilitySnapshot)).toMatchSnapshot();
  
});

