import { LoginPage } from './LoginPage';
import { DashboardPage } from './DashboardPage';
import { PimPage } from './PimPage';
import { AdminPage } from './AdminPage';
import { AddUserPage } from './AddUserPage';
import { LeavePage } from './LeavePage';
import { TimePage } from './TimePage';
import { NavigationPage } from './NavigationPage';

export class PageManager {
  constructor(page) {
    this.page = page;

    this._loginPage = null;
    this._dashboardPage = null;
    this._pimPage = null;
    this._adminPage = null;
    this._addUserPage = null;
    this._leavePage = null;
    this._timePage = null;
    this._navigationPage = null;
  }

  get loginPage() {
    if (!this._loginPage) {
      this._loginPage = new LoginPage(this.page);
    }
    return this._loginPage;
  }

  get dashboardPage() {
    if (!this._dashboardPage) {
      this._dashboardPage = new DashboardPage(this.page);
    }
    return this._dashboardPage;
  }

  get pimPage() {
    if (!this._pimPage) {
      this._pimPage = new PimPage(this.page);
    }
    return this._pimPage;
  }

  get adminPage() {
    if (!this._adminPage) {
      this._adminPage = new AdminPage(this.page);
    }
    return this._adminPage;
  }

  get addUserPage() {
    if (!this._addUserPage) {
      this._addUserPage = new AddUserPage(this.page);
    }
    return this._addUserPage;
  }

  get leavePage() {
    if (!this._leavePage) {
      this._leavePage = new LeavePage(this.page);
    }
    return this._leavePage;
  }

  get timePage() {
    if (!this._timePage) {
      this._timePage = new TimePage(this.page);
    }
    return this._timePage;
  }

  get navigationPage() {
    if (!this._navigationPage) {
      this._navigationPage = new NavigationPage(this.page);
    }
    return this._navigationPage;
  }
}