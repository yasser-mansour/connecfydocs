/* Connecfy Documentation — search index.
   Auto-extracted from each page's <title>, <meta description>, and
   in-content h2/h3 ids at authoring time. Plain script (not fetched), so
   it loads under file://, GitHub Pages, and the custom domain alike. */
var SEARCH_INDEX = [
  {
    "title": "Introduction",
    "url": "/",
    "section": "Getting Started",
    "excerpt": "Connecfy is an API and infrastructure layer for sending and receiving SMS through SIM cards installed in connected Android gateways. This page explains the real architecture.",
    "keywords": "",
    "headings": [
      {
        "text": "Architecture",
        "id": "architecture"
      },
      {
        "text": "The five things that matter",
        "id": "concepts"
      },
      {
        "text": "Where to go next",
        "id": "where-to-go-next"
      }
    ]
  },
  {
    "title": "API Keys",
    "url": "/api/api-keys/",
    "section": "API",
    "excerpt": "How Connecfy API keys are created, why the full value is shown only once, how to store one safely, and how revocation and rotation actually work.",
    "keywords": "",
    "headings": [
      {
        "text": "Creating a key",
        "id": "creating"
      },
      {
        "text": "Storing it safely",
        "id": "storing"
      },
      {
        "text": "Rotating a key",
        "id": "rotation"
      },
      {
        "text": "Revoking a key",
        "id": "revoking"
      },
      {
        "text": "Using more than one",
        "id": "multiple-keys"
      }
    ]
  },
  {
    "title": "Authentication",
    "url": "/api/authentication/",
    "section": "API",
    "excerpt": "The Connecfy API authenticates with a bearer API key on every request. How the header is formed, what happens when it's wrong, and what does not use this scheme.",
    "keywords": "",
    "headings": [
      {
        "text": "Key format",
        "id": "key-format"
      },
      {
        "text": "What a key can do",
        "id": "scope"
      },
      {
        "text": "When authentication fails",
        "id": "failures"
      },
      {
        "text": "Not the same as device or dashboard auth",
        "id": "other-auth-schemes"
      }
    ]
  },
  {
    "title": "Errors",
    "url": "/api/errors/",
    "section": "API",
    "excerpt": "Every documented error the Connecfy API returns: HTTP status, the exact code, why it happens, and how to fix it \u2014 cross-checked against the actual view and serializer code.",
    "keywords": "",
    "headings": [
      {
        "text": "Authentication",
        "id": "auth"
      },
      {
        "text": "Validation (400)",
        "id": "validation"
      },
      {
        "text": "Quota and plan limits",
        "id": "quota-and-limits"
      },
      {
        "text": "Sender number routing",
        "id": "routing"
      },
      {
        "text": "Not found",
        "id": "not-found"
      },
      {
        "text": "Rate limiting (429)",
        "id": "throttling"
      }
    ]
  },
  {
    "title": "Rate Limits",
    "url": "/api/rate-limits/",
    "section": "API",
    "excerpt": "The real, currently-configured per-minute rate limits for each Connecfy API endpoint, what happens when you exceed one, and how to back off correctly.",
    "keywords": "",
    "headings": [
      {
        "text": "Current limits",
        "id": "limits"
      },
      {
        "text": "When you exceed a limit",
        "id": "exceeding"
      },
      {
        "text": "Recommended retry behavior",
        "id": "backoff"
      }
    ]
  },
  {
    "title": "Receiving SMS API",
    "url": "/api/receive-sms/",
    "section": "API",
    "excerpt": "Complete production reference for GET /api/v1/sms/received/: every response field with its type and stability guarantee, pagination and cursor-based incremental sync, timestamp format, and whether a returned message can ever change.",
    "keywords": "",
    "headings": [
      {
        "text": "Authentication",
        "id": "auth"
      },
      {
        "text": "Query parameters",
        "id": "parameters"
      },
      {
        "text": "Response schema",
        "id": "response-schema"
      },
      {
        "text": "Can a returned message ever change?",
        "id": "mutability"
      },
      {
        "text": "Timestamp format",
        "id": "timestamps"
      },
      {
        "text": "Ordering",
        "id": "ordering"
      },
      {
        "text": "Example request",
        "id": "example"
      },
      {
        "text": "Example response",
        "id": "response"
      },
      {
        "text": "Incremental sync",
        "id": "sync"
      },
      {
        "text": "Duplicate protection",
        "id": "duplicates"
      },
      {
        "text": "Associating a message with a SIM (and, in turn, an organization)",
        "id": "associating"
      },
      {
        "text": "Errors",
        "id": "errors"
      },
      {
        "text": "Backward compatibility",
        "id": "compatibility"
      }
    ]
  },
  {
    "title": "Sending SMS API",
    "url": "/api/send-sms/",
    "section": "API",
    "excerpt": "Full reference for POST /api/v1/sms/send/: parameters, authentication, cURL/Python/Node.js/PHP examples, the real response shape, and how to check status afterward.",
    "keywords": "",
    "headings": [
      {
        "text": "Authentication",
        "id": "auth"
      },
      {
        "text": "Parameters",
        "id": "parameters"
      },
      {
        "text": "Example request",
        "id": "example"
      },
      {
        "text": "Response",
        "id": "response"
      },
      {
        "text": "Checking status afterward",
        "id": "checking-status"
      },
      {
        "text": "Errors",
        "id": "errors"
      },
      {
        "text": "Message lifecycle",
        "id": "lifecycle"
      }
    ]
  },
  {
    "title": "Changelog",
    "url": "/changelog/",
    "section": "Changelog",
    "excerpt": "Real, dated changes to the Connecfy API and platform. This changelog starts from the current release rather than a reconstructed history.",
    "keywords": "",
    "headings": []
  },
  {
    "title": "Concepts",
    "url": "/concepts/",
    "section": "Getting Started",
    "excerpt": "Every term used across the Connecfy documentation, defined once, precisely: account, SIM, gateway, API key, message, direction, status, and plan quota.",
    "keywords": "",
    "headings": []
  },
  {
    "title": "Send Your First SMS",
    "url": "/guides/first-sms/",
    "section": "Guides",
    "excerpt": "A walkthrough of sending your first message through Connecfy \u2014 what each response means, why 202 isn't the same as sent, and what to check if nothing happens.",
    "keywords": "",
    "headings": [
      {
        "text": "Before you send anything",
        "id": "before-you-send"
      },
      {
        "text": "The request",
        "id": "the-request"
      },
      {
        "text": "Why the response is 202, not 200",
        "id": "why-202"
      },
      {
        "text": "Watching it happen",
        "id": "watching-it-happen"
      },
      {
        "text": "If it stays queued",
        "id": "if-nothing-happens"
      },
      {
        "text": "Next",
        "id": "next"
      }
    ]
  },
  {
    "title": "Handling Failures",
    "url": "/guides/handling-failures/",
    "section": "Guides",
    "excerpt": "What a failed status actually tells you, what information is and isn't available through the API when a send fails, and how to respond to each rejection reason.",
    "keywords": "",
    "headings": [
      {
        "text": "What the API tells you",
        "id": "what-you-can-see"
      },
      {
        "text": "What typically causes it",
        "id": "common-causes"
      },
      {
        "text": "What to do about it",
        "id": "what-to-do"
      },
      {
        "text": "What isn't a failure",
        "id": "not-failures"
      }
    ]
  },
  {
    "title": "Integrating Connecfy",
    "url": "/guides/integrating/",
    "section": "Guides",
    "excerpt": "How to fit Connecfy into a real backend: separating the send call from status tracking, correlating messages with your own records, and what there is no webhook for.",
    "keywords": "",
    "headings": [
      {
        "text": "Don't wait for delivery in the request path",
        "id": "dont-block"
      },
      {
        "text": "Correlating messages with your own records",
        "id": "correlating"
      },
      {
        "text": "There are no webhooks",
        "id": "no-webhooks"
      },
      {
        "text": "Separate keys per environment",
        "id": "environments"
      },
      {
        "text": "Testing without spending your quota",
        "id": "testing"
      }
    ]
  },
  {
    "title": "Building Reliable Integrations",
    "url": "/guides/reliable-integrations/",
    "section": "Guides",
    "excerpt": "Retrying transient failures safely, what idempotency actually covers on Connecfy today, avoiding accidental duplicate sends, and a sane status-polling interval.",
    "keywords": "",
    "headings": [
      {
        "text": "What idempotency actually covers",
        "id": "idempotency"
      },
      {
        "text": "Retrying transient failures",
        "id": "retrying"
      },
      {
        "text": "Avoiding accidental duplicate sends",
        "id": "avoiding-duplicates"
      },
      {
        "text": "Monitoring status without a webhook",
        "id": "monitoring"
      },
      {
        "text": "Handling your own timeouts",
        "id": "timeouts"
      }
    ]
  },
  {
    "title": "How Connecfy Works",
    "url": "/how-it-works/",
    "section": "Getting Started",
    "excerpt": "The polling and claiming model behind Connecfy: how a queued message reaches a phone, why it takes up to 20 seconds, and what happens when a gateway goes offline mid-send.",
    "keywords": "",
    "headings": [
      {
        "text": "Polling, not push",
        "id": "polling-not-push"
      },
      {
        "text": "Claiming a message",
        "id": "claiming"
      },
      {
        "text": "What happens if a phone drops mid-send",
        "id": "stuck-message-recovery"
      },
      {
        "text": "Sending before you own a SIM",
        "id": "no-sim-yet"
      },
      {
        "text": "Receiving works the same way, in reverse",
        "id": "receiving-in-reverse"
      }
    ]
  },
  {
    "title": "Quickstart",
    "url": "/quickstart/",
    "section": "Getting Started",
    "excerpt": "Go from a new Connecfy account to a delivered SMS in five steps: connect a SIM, create an API key, send a message, and check its status.",
    "keywords": "",
    "headings": [
      {
        "text": "Next",
        "id": "next"
      }
    ]
  },
  {
    "title": "API Reference",
    "url": "/reference/",
    "section": "Reference",
    "excerpt": "Every Connecfy v1 endpoint in one table: method, path, authentication, and what it does, linking through to full request/response detail.",
    "keywords": "",
    "headings": [
      {
        "text": "Public API \u2014 API key",
        "id": "public"
      },
      {
        "text": "Secondary send path \u2014 API key",
        "id": "secondary"
      },
      {
        "text": "Device-facing \u2014 device token",
        "id": "device"
      },
      {
        "text": "Versioning",
        "id": "versioning"
      }
    ]
  },
  {
    "title": "API Key Security & Best Practices",
    "url": "/security/",
    "section": "Security",
    "excerpt": "How Connecfy stores your API keys, what to do if one leaks, and the practical habits that prevent it happening in the first place.",
    "keywords": "",
    "headings": [
      {
        "text": "How Connecfy stores it",
        "id": "storage"
      },
      {
        "text": "Never commit a key to version control",
        "id": "never-commit"
      },
      {
        "text": "One key per integration",
        "id": "one-per-integration"
      },
      {
        "text": "There's no scoped-down key today",
        "id": "least-privilege"
      },
      {
        "text": "Rotating on a schedule",
        "id": "rotation-cadence"
      }
    ]
  },
  {
    "title": "Data Handling",
    "url": "/security/data-handling/",
    "section": "Security",
    "excerpt": "What Connecfy stores when you send or receive a message, how long it's kept, and the inherent privacy limits of SMS as a channel.",
    "keywords": "",
    "headings": [
      {
        "text": "What's stored",
        "id": "what-is-stored"
      },
      {
        "text": "Retention",
        "id": "retention"
      },
      {
        "text": "Who can see it",
        "id": "who-can-see-it"
      },
      {
        "text": "Sending sensitive content",
        "id": "sensitive-content"
      }
    ]
  },
  {
    "title": "SIM Cards",
    "url": "/sim-cards/",
    "section": "SIM Cards",
    "excerpt": "The SIM is Connecfy's actual sending resource: a physical card in an Android phone, paired to your account, with its own status, number, and history.",
    "keywords": "",
    "headings": [
      {
        "text": "What a SIM is, precisely",
        "id": "what-it-is"
      },
      {
        "text": "Connecting one",
        "id": "connecting"
      },
      {
        "text": "Naming",
        "id": "naming"
      },
      {
        "text": "How many you can connect",
        "id": "limits"
      },
      {
        "text": "More on SIMs",
        "id": "next"
      }
    ]
  },
  {
    "title": "Gateway & Connectivity",
    "url": "/sim-cards/gateway/",
    "section": "SIM Cards",
    "excerpt": "What the Connecfy Android app is doing in the background: the poll and heartbeat timers, what network access it needs, and why the app has to keep running.",
    "keywords": "",
    "headings": [
      {
        "text": "What the app is doing",
        "id": "what-it-does"
      },
      {
        "text": "What it needs",
        "id": "requirements"
      },
      {
        "text": "Why the app has to keep running",
        "id": "why-it-has-to-stay-running"
      },
      {
        "text": "Reconnecting after a drop",
        "id": "reconnecting"
      }
    ]
  },
  {
    "title": "Multiple SIMs",
    "url": "/sim-cards/multiple/",
    "section": "SIM Cards",
    "excerpt": "Running several SIMs on one account: how a send picks which one to use, and where to see them compared side by side.",
    "keywords": "",
    "headings": [
      {
        "text": "How a send picks one",
        "id": "routing"
      },
      {
        "text": "Sharing a number across an account",
        "id": "access"
      },
      {
        "text": "Comparing SIMs",
        "id": "comparing"
      },
      {
        "text": "Scaling throughput",
        "id": "scaling-throughput"
      }
    ]
  },
  {
    "title": "SIM Status",
    "url": "/sim-cards/status/",
    "section": "SIM Cards",
    "excerpt": "What online and offline actually mean for a connected SIM, how Connecfy detects a dropped connection, and where to see usage per SIM.",
    "keywords": "",
    "headings": [
      {
        "text": "Online",
        "id": "online"
      },
      {
        "text": "Offline",
        "id": "offline"
      },
      {
        "text": "Last seen",
        "id": "last-seen"
      },
      {
        "text": "Usage per SIM",
        "id": "usage"
      }
    ]
  },
  {
    "title": "Conversations",
    "url": "/sms/conversations/",
    "section": "SMS",
    "excerpt": "The dashboard's unified message view: sent and received messages grouped by the other party, in one chronological thread.",
    "keywords": "",
    "headings": [
      {
        "text": "The contact list",
        "id": "contact-list"
      },
      {
        "text": "Inside a thread",
        "id": "thread-view"
      },
      {
        "text": "What populates it",
        "id": "what-populates-it"
      }
    ]
  },
  {
    "title": "Message Lifecycle",
    "url": "/sms/lifecycle/",
    "section": "SMS",
    "excerpt": "Every status an outbound or inbound Connecfy message can hold, what triggers each transition, and what delivered actually confirms.",
    "keywords": "",
    "headings": [
      {
        "text": "Outbound",
        "id": "outbound"
      },
      {
        "text": "How a message reaches failed",
        "id": "how-failed-happens"
      },
      {
        "text": "Inbound",
        "id": "inbound"
      },
      {
        "text": "Checking status",
        "id": "checking-status"
      }
    ]
  },
  {
    "title": "Receiving SMS",
    "url": "/sms/receiving/",
    "section": "SMS",
    "excerpt": "How to turn on inbound SMS, what Android requires, how a received text reaches Connecfy, duplicate handling, and the one real limitation today.",
    "keywords": "",
    "headings": [
      {
        "text": "Enabling it",
        "id": "enabling"
      },
      {
        "text": "Android requirements",
        "id": "requirements"
      },
      {
        "text": "How a text reaches Connecfy",
        "id": "how-it-arrives"
      },
      {
        "text": "How a received message looks",
        "id": "representation"
      },
      {
        "text": "Duplicate handling",
        "id": "duplicates"
      },
      {
        "text": "Retry behavior",
        "id": "retry-behavior"
      },
      {
        "text": "Reading received messages from your own code",
        "id": "api-access"
      }
    ]
  },
  {
    "title": "Sending SMS",
    "url": "/sms/sending/",
    "section": "SMS",
    "excerpt": "Two ways to send through Connecfy \u2014 the dashboard and the API \u2014 and how a message is routed to a SIM, scheduled, or held back by your plan's quota.",
    "keywords": "",
    "headings": [
      {
        "text": "From the dashboard",
        "id": "dashboard"
      },
      {
        "text": "From your own code",
        "id": "api"
      },
      {
        "text": "How a message picks its SIM",
        "id": "routing"
      },
      {
        "text": "Scheduling a send",
        "id": "scheduling"
      },
      {
        "text": "Quota",
        "id": "quota"
      },
      {
        "text": "Safe retries",
        "id": "idempotent-retries"
      }
    ]
  },
  {
    "title": "Android Connectivity",
    "url": "/troubleshooting/android-connectivity/",
    "section": "Troubleshooting",
    "excerpt": "Diagnosing a Connecfy gateway phone that won't pair, won't stay online, or won't send \u2014 from the Android side.",
    "keywords": "",
    "headings": [
      {
        "text": "Pairing never succeeds",
        "id": "pairing-fails"
      },
      {
        "text": "Was working, now isn't",
        "id": "was-working-now-isnt"
      },
      {
        "text": "SMS permission issues",
        "id": "permissions"
      },
      {
        "text": "Reinstalling the app",
        "id": "reinstalling"
      }
    ]
  },
  {
    "title": "Authentication Errors",
    "url": "/troubleshooting/auth-errors/",
    "section": "Troubleshooting",
    "excerpt": "Diagnosing 401 responses from the Connecfy API: the most common causes and how to confirm which one applies.",
    "keywords": "",
    "headings": [
      {
        "text": "Checklist",
        "id": "checklist"
      },
      {
        "text": "No Authorization header at all",
        "id": "no-header"
      }
    ]
  },
  {
    "title": "Common Errors",
    "url": "/troubleshooting/common-errors/",
    "section": "Troubleshooting",
    "excerpt": "A quick index of the most frequently hit API errors, each pointing straight to its full explanation.",
    "keywords": "",
    "headings": []
  },
  {
    "title": "SIM Offline",
    "url": "/troubleshooting/sim-offline/",
    "section": "Troubleshooting",
    "excerpt": "Why a connected SIM shows offline in the dashboard, how Connecfy actually detects a disconnect, and how to bring it back.",
    "keywords": "",
    "headings": [
      {
        "text": "Checklist",
        "id": "checklist"
      },
      {
        "text": "How fast it recovers",
        "id": "how-fast"
      },
      {
        "text": "What happens to messages queued while it's offline",
        "id": "messages-while-offline"
      }
    ]
  },
  {
    "title": "SMS Stuck in Queue",
    "url": "/troubleshooting/stuck-queue/",
    "section": "Troubleshooting",
    "excerpt": "Why a message can stay in queued or sending longer than expected, and how to tell a normal delay from a real problem.",
    "keywords": "",
    "headings": [
      {
        "text": "Stuck at queued",
        "id": "queued"
      },
      {
        "text": "Stuck at sending",
        "id": "sending"
      },
      {
        "text": "If it never resolves after several retries",
        "id": "never-recovers"
      }
    ]
  }
];
