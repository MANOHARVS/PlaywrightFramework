
import { defineConfig, devices } from '@playwright/test';
import { ENV } from './config/env';

export default defineConfig({

    testDir: './tests',

    fullyParallel: true,

    retries: 1,

    reporter: [
        ['list'],
        ['html', { open: 'never' }]
    ],

    use: {
        baseURL: ENV.baseURL,

        headless: false,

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
