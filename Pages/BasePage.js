export class BasePage {
  constructor(page) {
    this.page = page;
  }

  async gotoWithRetry(url, retries = 3) {
    for (let i = 0; i < retries; i++) {
      try {
        await this.page.goto(url, {
          waitUntil: 'domcontentloaded',
          timeout: 20000
        });
        return;
      } catch (err) {
        if (i === retries - 1) throw err;
        if (process.env.DEBUG) {
            console.log(`Retrying navigation... attempt ${i + 1}`);
}
        await this.page.waitForTimeout(2000);
      }
    }
  }
}