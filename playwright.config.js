// @ts-check
import { defineConfig, devices } from '@playwright/test';



/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
/*
 import dotenv from 'dotenv';
 import path from 'path';
dotenv.config({ path: path.resolve('testdata', '.env') });
*/
/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  timeout: 40000,
  expect: {
    timeout:5000
  },
  reporter: 'html',
  
  use: {
    browserName: 'chromium',
    headless: false
  },


  

  
});

