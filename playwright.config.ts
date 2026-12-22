
import { defineConfig, devices } from '@playwright/test';
import { ENV } from './config/env';

export default defineConfig({

    testDir: './tests',

    fullyParallel: true,

    retries: 1,

    reporter: [['html'],['github']
    ],
    timeout:30000,

    use: {
        baseURL: ENV.baseURL,

        headless: true,

        screenshot: 'only-on-failure',

        trace: 'retain-on-failure',

        video: 'retain-on-failure'
    },

    projects: [
        {
            name: 'chromium',

            use: {
                ...devices['Desktop Chrome']
            }
        }
    ]

});
