import { Injectable } from '@angular/core';
import { LoadingController, ToastController } from '@ionic/angular';

@Injectable({
  providedIn: 'root'
})
export class UiService {

  private loading!: HTMLIonLoadingElement | null;

  constructor(
    private toastCtrl: ToastController,
    private loadingCtrl: LoadingController
  ) {}

  /**  Show Toast */
  async toast(message: string, color: string = 'primary') {
    const t = await this.toastCtrl.create({
      message,
      duration: 2000,
      position: 'top',
      color
    });
    await t.present();
  }

  /**  Show Loader */
  async showLoader(message: string = 'Please wait...') {
    this.loading = await this.loadingCtrl.create({
      message,
      spinner: 'crescent',
      cssClass: 'custom-loader'
    });
    await this.loading.present();
  }

  /**  Hide Loader */
  async hideLoader() {
    if (this.loading) {
      await this.loading.dismiss();
      this.loading = null;
    }
  }
}
