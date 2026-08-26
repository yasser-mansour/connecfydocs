/* Connecfy Documentation — sidebar tree.
   Paths are logical (site-root-relative); layout.js resolves them against
   each page's data-root attribute so the same data works under file://,
   a GitHub Pages project path, or the docs.connecfy.com custom domain. */
var CONNECFY_NAV = [
  { section: "Getting Started", items: [
    { title: "Introduction",         url: "/" },
    { title: "How Connecfy Works",   url: "/how-it-works/" },
    { title: "Quickstart",           url: "/quickstart/" },
    { title: "Concepts",             url: "/concepts/" }
  ]},
  { section: "SMS", items: [
    { title: "Sending SMS",       url: "/sms/sending/" },
    { title: "Message Lifecycle", url: "/sms/lifecycle/" },
    { title: "Receiving SMS",     url: "/sms/receiving/" },
    { title: "Conversations",     url: "/sms/conversations/" }
  ]},
  { section: "SIM Cards", items: [
    { title: "SIM Cards",              url: "/sim-cards/" },
    { title: "SIM Status",             url: "/sim-cards/status/" },
    { title: "Multiple SIMs",          url: "/sim-cards/multiple/" },
    { title: "Gateway & Connectivity", url: "/sim-cards/gateway/" }
  ]},
  { section: "API", items: [
    { title: "Authentication",     url: "/api/authentication/" },
    { title: "API Keys",           url: "/api/api-keys/" },
    { title: "Sending SMS API",    url: "/api/send-sms/" },
    { title: "Receiving SMS API",  url: "/api/receive-sms/" },
    { title: "Errors",             url: "/api/errors/" },
    { title: "Rate Limits",        url: "/api/rate-limits/" }
  ]},
  { section: "Guides", items: [
    { title: "Send Your First SMS",           url: "/guides/first-sms/" },
    { title: "Integrating Connecfy",          url: "/guides/integrating/" },
    { title: "Handling Failures",             url: "/guides/handling-failures/" },
    { title: "Building Reliable Integrations",url: "/guides/reliable-integrations/" }
  ]},
  { section: "Reference", items: [
    { title: "API Reference", url: "/reference/" }
  ]},
  { section: "Security", items: [
    { title: "API Key Security & Best Practices", url: "/security/" },
    { title: "Data Handling",                     url: "/security/data-handling/" }
  ]},
  { section: "Troubleshooting", items: [
    { title: "SIM Offline",            url: "/troubleshooting/sim-offline/" },
    { title: "SMS Stuck in Queue",     url: "/troubleshooting/stuck-queue/" },
    { title: "Authentication Errors",  url: "/troubleshooting/auth-errors/" },
    { title: "Android Connectivity",   url: "/troubleshooting/android-connectivity/" },
    { title: "Common Errors",          url: "/troubleshooting/common-errors/" }
  ]},
  { section: "Changelog", items: [
    { title: "Changelog", url: "/changelog/" }
  ]}
];

/* Flat ordered list, derived once, used for Previous/Next footer nav. */
var CONNECFY_FLOW = (function(){
  var out = [];
  CONNECFY_NAV.forEach(function(s){
    s.items.forEach(function(i){ out.push(i); });
  });
  return out;
})();
