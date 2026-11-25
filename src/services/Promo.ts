import { Capacitor } from '@capacitor/core';
import { RehovotPromo } from '@rehovottech/capacitor-promo';
import { Ads } from './Ads';
import { PurchasesManager } from './Purchases';
import { UpdateManager } from './Update';

/**
 * "More from Rehovot" cross-promotion (docs: plugins/rehovot-promo/USAGE.md). Native only.
 * The plugin paces itself (not on first launch, 1 per session, 2 per day); show() is safe to call
 * from calm moments. It never shows during an ad, a purchase popup or an update alert.
 */
export class PromoManager {
    private static configured: Promise<void> | null = null;

    static init(): Promise<void> {
        if (!Capacitor.isNativePlatform()) return Promise.resolve();
        PromoManager.configured ??= RehovotPromo.configure({
            feedUrl: 'https://promo.rehovottech.com/feed.json',
            trackUrl: 'https://promo.rehovottech.com/track',
            canShow: () => !Ads.isShowing && !PurchasesManager.popupOpen && UpdateManager.pending === null,
        }).then(() => undefined).catch(() => { PromoManager.configured = null; });
        return PromoManager.configured;
    }

    static async show(placement: 'home' | 'level_end'): Promise<void> {
        if (!Capacitor.isNativePlatform()) return;
        try {
            await PromoManager.init();
            await RehovotPromo.show({ placement });
        } catch { /* offline / not configured: nothing to show */ }
    }
}
