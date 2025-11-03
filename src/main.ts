import { createApp } from "vue";
import "./style.css";
import App from "./App.vue";
import router from "./router";

import * as Sentry from "@sentry/vue";

const app = createApp(App);

Sentry.init({
  app,
  dsn: "https://a8c76c59894c4334882cfb901fe1e0bc@o447951.ingest.us.sentry.io/4504956726345728",
  // Adds request headers and IP for users, for more info visit:
  // https://docs.sentry.io/platforms/javascript/guides/vue/configuration/options/#sendDefaultPii
  sendDefaultPii: true,
  integrations: [Sentry.browserTracingIntegration({ router })],
  // Set tracesSampleRate to 1.0 to capture 100%
  // of transactions for tracing.
  // We recommend adjusting this value in production
  // Learn more at
  // https://docs.sentry.io/platforms/javascript/configuration/options/#traces-sample-rate
  tracesSampleRate: 1.0,
  // Set `tracePropagationTargets` to control for which URLs trace propagation should be enabled
  tracePropagationTargets: ["localhost", /^https:\/\/yourserver\.io\/api/],

  beforeSend(event) {
    console.log(JSON.stringify(event, null, 2));
    return event;
  },
});

router.afterEach((to) => {
  // set the URL tag explicitly to override tag extraction:
  // Sentry.getGlobalScope().setTag("url", window.location.href);
});

app.use(router).mount("#app");
