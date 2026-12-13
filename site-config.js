
/* =====================================================
   SUMIT FF STORE - INDEPENDENT SITE QR CAROUSEL
===================================================== */

(function () {

  const SITE_CONFIGS = {

    // SITE 1 - CHANDU
    "sumit-ffstore-store.vercel.app": {
      siteId: "1",
      upiId: "BHARATPE2M0G0L7F9N55377@unitype",
      qrPath: "assets/qr.png",

      qrCarouselStatus: "ON",
      qrCarouselImages: [
        "assets/qr.png",
        "assets/qr2.png"
      ]
    },

    // SITE 1 - CUSTOM DOMAIN
    "digitalcraftzone.store": {
      siteId: "1",
      upiId: "BHARATPE2M0G0L7F9N55377@unitype",
      qrPath: "assets/qr.png",

      qrCarouselStatus: "ON",
      qrCarouselImages: [
        "assets/qr.png",
        "assets/qr2.png"
      ]
    },

    "www.digitalcraftzone.store": {
      siteId: "1",
      upiId: "BHARATPE2M0G0L7F9N55377@unitype",
      qrPath: "assets/qr.png",

      qrCarouselStatus: "ON",
      qrCarouselImages: [
        "assets/qr.png",
        "assets/qr2.png"
      ]
    },

    // SITE 2 - AMIR
    "sumit-ffstore-five.vercel.app": {
      siteId: "2",
      upiId: "amirkhan9518@naviaxis",
      qrPath: "assets/site-2-qr2.png",

      qrCarouselStatus: "OFF",
      qrCarouselImages: [
        "assets/amir-qr.png",
        "assets/amir-qr2.png"
      ]
    },

    // SITE 3 - VKKASH
    "sumit-ffstore-po3o.vercel.app": {
      siteId: "3",
      upiId: "sumitchaudhary90910@oksbi",
      qrPath: "assets/qr3.png",

      qrCarouselStatus: "OFF",
      qrCarouselImages: [
        "assets/vkkash-qr.png",
        "assets/vkkash-qr2.png"
      ]
    },

    // SITE 4 - SONU
    "sumit-ffstore-rjv4.vercel.app": {
      siteId: "4",
      upiId: "BHARATPE2M0G0L7F9N55377@unitype",
      qrPath: "assets/qr4.png",

      qrCarouselStatus: "OFF",
      qrCarouselImages: [
        "assets/sonu-qr.png",
        "assets/sonu-qr2.png"
      ]
    },

    // SITE 5 - SATISH
    "sumit-ffstore-u9la.vercel.app": {
      siteId: "5",
      upiId: "sumitxselles-1@okhdfcbank",
      qrPath: "assets/qr5.png",

      qrCarouselStatus: "OFF",
      qrCarouselImages: [
        "assets/satish-qr.png",
        "assets/satish-qr2.png"
      ]
    },

    // SITE 6 - GULSHAN
    "sumit-ffstore-rj11.vercel.app": {
      siteId: "6",
      upiId: "sumitstoreff@okhdfcbank",
      qrPath: "assets/qr6.png",

      qrCarouselStatus: "OFF",
      qrCarouselImages: [
        "assets/ankit-qr.png",
        "assets/ankit-qr2.png"
      ]
    }

  };

  const host = String(
    window.location.hostname || ""
  ).toLowerCase();

  const isLocalPreview =
    !host ||
    host === "localhost" ||
    host === "127.0.0.1" ||
    host === "file";

  window.SUMIT_FF_SITE_CONFIG =
    SITE_CONFIGS[host] ||
    (isLocalPreview
      ? SITE_CONFIGS["sumit-ffstore-store.vercel.app"]
      : null);

})();
