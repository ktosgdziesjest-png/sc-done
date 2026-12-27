/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-7e5eb42b'], (function (workbox) { 'use strict';

  self.skipWaiting();
  workbox.clientsClaim();
  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "pwa-maskable-512x512.png",
    "revision": "ec66604da673533ce432fe6184d1e776"
  }, {
    "url": "pwa-512x512.png",
    "revision": "bde6e7ee080bf881f3992c544fb93ed9"
  }, {
    "url": "pwa-192x192.png",
    "revision": "7f351596eabe0e97c1388dfeaa3abe0c"
  }, {
    "url": "index.html",
    "revision": "b79a6e9ac335c53154f39f8576638a56"
  }, {
    "url": "icon.svg",
    "revision": "7e18ae2d465f555a8f8e272977369339"
  }, {
    "url": "favicon.ico",
    "revision": "d3f9eae66ef1426c6c2e4e0b56277313"
  }, {
    "url": "apple-touch-icon.png",
    "revision": "a7ff0224427e281e2a236ba568449908"
  }, {
    "url": "src/assets/images/map_volcano_1798243574913.jpg",
    "revision": "1d85f1f187584d39ad8f8a13cabac424"
  }, {
    "url": "src/assets/images/map_sky_1798243576110.jpg",
    "revision": "de39c5384bbc04e382694d1ca5c552d0"
  }, {
    "url": "src/assets/images/map_night_1798243577269.jpg",
    "revision": "015270dd5584fd33f8d76d409d4a1f62"
  }, {
    "url": "src/assets/images/map_meadow_1798243573738.jpg",
    "revision": "a58559d76d16731e96f2d04216fedadf"
  }, {
    "url": "src/assets/images/map_ice_1798243577001.jpg",
    "revision": "9e55520287eb609e7571eb0308eec331"
  }, {
    "url": "src/assets/images/map_desert_1798243574191.jpg",
    "revision": "e6ff62788a5ae998d560f7fea493fd3e"
  }, {
    "url": "src/assets/images/logo_super_capibara.png",
    "revision": "cacbff2bd42373efc2629edfe9302ff9"
  }, {
    "url": "src/assets/images/chart_volcano_1798275915132.jpg",
    "revision": "10af30f68ae9b0401966c569b771ed05"
  }, {
    "url": "src/assets/images/chart_ocean_1798275918128.jpg",
    "revision": "a244020d5363e2a89f3563bc106af0c3"
  }, {
    "url": "src/assets/images/chart_meadow_1798275915818.jpg",
    "revision": "e81debd8582337338ef510118e7c6d57"
  }, {
    "url": "src/assets/images/chart_ice_1798275915056.jpg",
    "revision": "8f24496d1382aa10996d7ad173303ead"
  }, {
    "url": "src/assets/images/chart_desert_1798275915104.jpg",
    "revision": "77515184bb7012baee94f8111e02148e"
  }, {
    "url": "assets/vendor-DpIPdh9P.js",
    "revision": null
  }, {
    "url": "assets/vendor-CbUcxEWy.css",
    "revision": null
  }, {
    "url": "assets/nunito-vietnamese-800-normal-DIPzgpPr.woff2",
    "revision": null
  }, {
    "url": "assets/nunito-vietnamese-700-normal-C_kY6f8C.woff2",
    "revision": null
  }, {
    "url": "assets/nunito-vietnamese-600-normal-CES690Qc.woff2",
    "revision": null
  }, {
    "url": "assets/nunito-latin-ext-800-normal-ChVXNz8G.woff2",
    "revision": null
  }, {
    "url": "assets/nunito-latin-ext-700-normal-r_qRGrnK.woff2",
    "revision": null
  }, {
    "url": "assets/nunito-latin-ext-600-normal-D4mbpG5O.woff2",
    "revision": null
  }, {
    "url": "assets/nunito-latin-800-normal-BABz2lCQ.woff2",
    "revision": null
  }, {
    "url": "assets/nunito-latin-700-normal-lLnem0_o.woff2",
    "revision": null
  }, {
    "url": "assets/nunito-latin-600-normal-BZN43wtK.woff2",
    "revision": null
  }, {
    "url": "assets/nunito-extra-800-normal-o1VuOfH1.woff2",
    "revision": null
  }, {
    "url": "assets/nunito-extra-700-normal-C93Tzdzh.woff2",
    "revision": null
  }, {
    "url": "assets/nunito-extra-600-normal-Ca3GWPWw.woff2",
    "revision": null
  }, {
    "url": "assets/nunito-cyrillic-ext-800-normal-d5vDhlWU.woff2",
    "revision": null
  }, {
    "url": "assets/nunito-cyrillic-ext-700-normal-do9pP_wZ.woff2",
    "revision": null
  }, {
    "url": "assets/nunito-cyrillic-ext-600-normal-BUjhJNwV.woff2",
    "revision": null
  }, {
    "url": "assets/nunito-cyrillic-800-normal-Tcnhj9A9.woff2",
    "revision": null
  }, {
    "url": "assets/nunito-cyrillic-700-normal-Bk-7JDhD.woff2",
    "revision": null
  }, {
    "url": "assets/nunito-cyrillic-600-normal-qHx0Xpm9.woff2",
    "revision": null
  }, {
    "url": "assets/index-xUdW7fqt.css",
    "revision": null
  }, {
    "url": "assets/index-CnCXtYCz.js",
    "revision": null
  }, {
    "url": "assets/fredoka-latin-700-normal-B7svSH0_.woff2",
    "revision": null
  }, {
    "url": "assets/fredoka-latin-600-normal-BEd2Q0bz.woff2",
    "revision": null
  }, {
    "url": "assets/fredoka-latin-500-normal-BPMFbtu5.woff2",
    "revision": null
  }, {
    "url": "assets/fredoka-hebrew-700-normal-Dku14TS7.woff2",
    "revision": null
  }, {
    "url": "assets/fredoka-hebrew-600-normal-Dl414rb_.woff2",
    "revision": null
  }, {
    "url": "assets/fredoka-hebrew-500-normal-XRhfLABM.woff2",
    "revision": null
  }, {
    "url": "apple-touch-icon.png",
    "revision": "a7ff0224427e281e2a236ba568449908"
  }, {
    "url": "favicon.ico",
    "revision": "d3f9eae66ef1426c6c2e4e0b56277313"
  }, {
    "url": "icon.svg",
    "revision": "7e18ae2d465f555a8f8e272977369339"
  }, {
    "url": "pwa-192x192.png",
    "revision": "7f351596eabe0e97c1388dfeaa3abe0c"
  }, {
    "url": "pwa-512x512.png",
    "revision": "bde6e7ee080bf881f3992c544fb93ed9"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "ec66604da673533ce432fe6184d1e776"
  }, {
    "url": "manifest.webmanifest",
    "revision": "e3fc7208240f05aebd3681d6bc4c2be7"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("/index.html")));

}));
