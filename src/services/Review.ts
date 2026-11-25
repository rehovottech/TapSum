import { Capacitor } from '@capacitor/core';
import { RehovotReview } from '@rehovot/capacitor-review';
import { PurchasesManager } from './Purchases';
import { SHARE_CONFIG } from '../config/Share';

/**
 * Store review prompt (native only). The plugin owns the timing rules (launches, days since install,
 * cooldown, yearly cap); we only report positive moments and ask at a calm pause.
 */
export class ReviewManager {
    private static ready = false;

    static async init(): Promise<void> {
        if (!Capacitor.isNativePlatform() || ReviewManager.ready) return;
        ReviewManager.ready = true;
        try {
            RehovotReview.configure({ appStoreId: SHARE_CONFIG.iosAppId });
            await RehovotReview.appLaunched();
        } catch { /* plugin unavailable */ }
    }

    /** Call when the player beats their best score; asks for a review if the rules allow. */
    static async onNewBest(): Promise<void> {
        if (!Capacitor.isNativePlatform()) return;
        try {
            await RehovotReview.significantEvent();
            await RehovotReview.maybeRequestReview();
        } catch { /* never let a review prompt break the game */ }
    }

    /** Menu "Rate" button (optional, player-initiated): grown-up check, then the store's write-a-review page. */
    static async rateNow(): Promise<void> {
        if (!Capacitor.isNativePlatform()) return;
        try {
            if (!(await PurchasesManager.askGrownUp())) return;
            await RehovotReview.openStoreListing();
        } catch { /* store unavailable */ }
    }
}
