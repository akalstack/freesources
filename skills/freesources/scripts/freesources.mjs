// Generated from src/cli/main.ts by `npm run bundle`. Do not edit.
var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: !0 });
};

// <define:FREESOURCES_DATASET>
var define_FREESOURCES_DATASET_default = { schema: 1, generatedAt: "2026-12-29", staleAfterDays: 45, offers: [{ id: "aws-dynamodb", name: "Amazon DynamoDB", provider: "Amazon Web Services", summary: "A NoSQL database with an always-free monthly amount.", categories: ["database"], kind: "always-free", caveats: ["The free amount is for provisioned capacity on the Standard table class, not on-demand."], keywords: ["nosql", "key value", "aws"], signupUrl: "https://aws.amazon.com/dynamodb/", limits: [{ metric: "Storage", scope: "Region", amount: 25, unit: "GB", period: "month", source: "pricing", quote: "25 GB of data storage" }, { metric: "Provisioned write capacity", scope: "Region", amount: 25, unit: "write units", period: "month", source: "pricing", quote: "25 WCUs, 25 RCUs" }, { metric: "Provisioned read capacity", scope: "Region", amount: 25, unit: "read units", period: "month", source: "pricing", quote: "25 WCUs, 25 RCUs" }, { metric: "Stream reads", amount: 25e5, unit: "requests", period: "month", source: "pricing", quote: "2.5 million stream read requests" }], card: { value: "sometimes", note: "AWS may ask for one to check who you are.", source: "faq", quote: "A payment method isn't required to sign up for most new customers" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["AWS_ACCESS_KEY_ID", "AWS_SECRET_ACCESS_KEY"], docs: "https://docs.aws.amazon.com/amazondynamodb/" }, sources: { pricing: { title: "DynamoDB pricing", url: "https://aws.amazon.com/dynamodb/pricing/" }, faq: { title: "AWS Free Tier FAQ", url: "https://aws.amazon.com/free/free-tier-faqs/" } }, checkedAt: "2026-12-29" }, { id: "assemblyai-credit", name: "AssemblyAI $50 credit", provider: "AssemblyAI", summary: "$50 for transcription, streaming, speech understanding and text to speech.", categories: ["speech-to-text", "text-to-speech"], kind: "trial-credit", caveats: ["The LLM Gateway is not covered."], keywords: ["stt", "transcription", "diarization", "tts"], signupUrl: "https://www.assemblyai.com/dashboard/signup", limits: [{ metric: "Credit", scope: "account", amount: 50, unit: "USD", period: "once", source: "pricing", quote: "$50 in free credits on signup, no credit card required" }, { metric: "New streams", amount: 5, unit: "streams", period: "minute", source: "pricing", quote: "Free-tier streaming concurrency: 5 new streams per minute" }], card: { value: "not-required", source: "pricing", quote: "$50 in free credits on signup, no credit card required" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["ASSEMBLYAI_API_KEY"], docs: "https://www.assemblyai.com/docs" }, sources: { pricing: { title: "AssemblyAI pricing", url: "https://www.assemblyai.com/pricing" } }, checkedAt: "2026-12-29" }, { id: "auth0-free", name: "Auth0 Free", provider: "Okta", summary: "Login for web, mobile and agents.", categories: ["auth"], kind: "always-free", caveats: [], keywords: ["login", "oauth", "sso", "users"], signupUrl: "https://auth0.com/signup", limits: [{ metric: "Monthly active users", amount: 25e3, unit: "users", period: "month", source: "pricing", quote: "Up to 25,000 monthly active users" }, { metric: "Organizations", amount: 5, unit: "organizations", period: "total", source: "pricing", quote: "5 Organizations" }, { metric: "Enterprise connections", amount: 1, unit: "connection", period: "total", source: "pricing", quote: "1 Enterprise Connection" }], card: { value: "not-required", source: "pricing", quote: "No credit card needed to sign up" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["AUTH0_DOMAIN", "AUTH0_CLIENT_ID", "AUTH0_CLIENT_SECRET"], docs: "https://auth0.com/docs" }, sources: { pricing: { title: "Auth0 pricing", url: "https://auth0.com/pricing" } }, checkedAt: "2026-12-29" }, { id: "aws-activate", name: "AWS Activate", provider: "Amazon Web Services", summary: "AWS credits for startups, from $1,000 up to $200,000.", categories: ["cloud"], kind: "program", caveats: [{ text: "For startups before Series B, founded in the last 10 years, on the AWS paid plan.", source: "activate", quote: "Pre-series B, founded in the last 10 years, AWS Account on Paid Tier Plan" }], keywords: ["startup", "credit"], signupUrl: "https://aws.amazon.com/startups/credits", limits: [{ metric: "Credits, starting amount", amount: 1e3, unit: "USD", period: "once", source: "activate", quote: "Start with $1,000 USD in Activate Credits" }, { metric: "Credits, maximum", note: "Through a partner such as an investor or accelerator", amount: 2e5, unit: "USD", period: "once", source: "activate", quote: "Up to $200,000 USD in Activate Credits" }], card: { value: "unknown" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: [], docs: "https://aws.amazon.com/startups/credits" }, sources: { activate: { title: "AWS Activate credits", url: "https://aws.amazon.com/startups/credits" } }, checkedAt: "2026-12-29" }, { id: "aws-free-credits", name: "AWS Free Tier credits", provider: "Amazon Web Services", summary: "Up to $200 for new AWS customers: $100 at sign-up and up to $100 more for trying key services.", categories: ["cloud"], kind: "trial-credit", expires: "6 months after you open the account", caveats: ["Not for anyone who has, or ever had, an AWS account."], keywords: ["ec2", "bedrock", "s3", "credit"], signupUrl: "https://aws.amazon.com/free/", limits: [{ metric: "Credit at sign-up", scope: "new customer", amount: 100, unit: "USD", period: "once", source: "faq", quote: "up to $200 in AWS credits, $100 upon sign-up and up to $100 more" }, { metric: "Extra credit for activities", scope: "new customer", amount: 100, unit: "USD", period: "once", source: "faq", quote: "up to $200 in AWS credits, $100 upon sign-up and up to $100 more" }], card: { value: "sometimes", note: "AWS may ask for one to check who you are.", source: "faq", quote: "A payment method isn't required to sign up for most new customers" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "stops", note: "On the Free plan, after 6 months or when the credit is gone. You have 90 days to upgrade and get it back.", source: "plans", quote: "your account closes automatically, and you lose access to your resources and data" }, agent: { env: ["AWS_ACCESS_KEY_ID", "AWS_SECRET_ACCESS_KEY"], docs: "https://docs.aws.amazon.com/" }, sources: { faq: { title: "AWS Free Tier FAQ", url: "https://aws.amazon.com/free/free-tier-faqs/" }, plans: { title: "AWS free and paid plans", url: "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/free-tier-plans.html" } }, checkedAt: "2026-12-29" }, { id: "aws-lambda", name: "AWS Lambda", provider: "Amazon Web Services", summary: "Run code without servers. Always free up to a monthly amount.", categories: ["compute"], kind: "always-free", caveats: [], keywords: ["serverless", "functions", "aws"], signupUrl: "https://aws.amazon.com/lambda/", limits: [{ metric: "Requests", amount: 1e6, unit: "requests", period: "month", source: "pricing", quote: "one million requests and 400,000 GB-seconds per month" }, { metric: "Compute", amount: 4e5, unit: "GB-seconds", period: "month", source: "pricing", quote: "one million requests and 400,000 GB-seconds per month" }], card: { value: "sometimes", note: "AWS may ask for one to check who you are.", source: "faq", quote: "A payment method isn't required to sign up for most new customers" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["AWS_ACCESS_KEY_ID", "AWS_SECRET_ACCESS_KEY"], docs: "https://docs.aws.amazon.com/lambda/" }, sources: { pricing: { title: "Lambda pricing", url: "https://aws.amazon.com/lambda/pricing/" }, faq: { title: "AWS Free Tier FAQ", url: "https://aws.amazon.com/free/free-tier-faqs/" } }, checkedAt: "2026-12-29" }, { id: "azure-always-free", name: "Azure always-free services", provider: "Microsoft", summary: "Monthly free amounts of more than 65 services, for all Azure customers.", categories: ["cloud", "compute", "database", "text-to-speech"], kind: "always-free", caveats: [], keywords: ["microsoft", "functions", "cosmos", "tts", "translation"], signupUrl: "https://azure.microsoft.com/en-us/pricing/free-services", limits: [{ metric: "Requests", applies: "Azure Functions", amount: 1e6, unit: "requests", period: "month", source: "azure", quote: "Azure Functions 1 million requests" }, { metric: "Requests", applies: "Container Apps", amount: 2e6, unit: "requests", period: "month", source: "azure", quote: "180,000 vCPU seconds, 360,000 GiB seconds, and 2 million requests" }, { metric: "Storage", applies: "Cosmos DB", note: "With 1,000 request units a second", amount: 25, unit: "GB", period: "total", source: "azure", quote: "1,000 request units per-second provisioned throughput with 25 GB storage" }, { metric: "Compute", applies: "Azure SQL Database", note: "With 32 GB of storage", amount: 1e5, unit: "vCore seconds", period: "month", source: "azure", quote: "100,000 vCore seconds of SQL database serverless usage per month with 32 GB of storage" }, { metric: "Neural characters", applies: "Azure Speech", amount: 5e5, unit: "characters", period: "month", source: "azure", quote: "0.5 million neural characters per month" }, { metric: "Characters", applies: "Azure Translator", amount: 2e6, unit: "characters", period: "month", source: "azure", quote: "2 million characters free tier" }, { metric: "Bandwidth", applies: "Static Web Apps", scope: "subscription", amount: 100, unit: "GB", period: "month", source: "azure", quote: "100 GB bandwidth per subscription, 2 custom domains" }], card: { value: "required", source: "azure", quote: "there may be a temporary $1 authorization placed on your card" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: [], docs: "https://learn.microsoft.com/azure/" }, sources: { azure: { title: "Azure free account", url: "https://azure.microsoft.com/en-us/pricing/purchase-options/azure-account" } }, checkedAt: "2026-12-29" }, { id: "azure-for-students", name: "Azure for Students", provider: "Microsoft", summary: "$100 of Azure credit and free services for students, with no card.", categories: ["cloud"], kind: "program", expires: "Renew each year while you are a student", caveats: [], keywords: ["student", "education", "microsoft"], signupUrl: "https://azure.microsoft.com/en-us/free/students", limits: [{ metric: "Credit", scope: "student", amount: 100, unit: "USD", period: "year", source: "students", quote: "Access to full catalog of services up to free amounts and $100 credit" }], card: { value: "not-required", source: "students", quote: "No credit card required" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: [], docs: "https://learn.microsoft.com/azure/education-hub/" }, sources: { students: { title: "Azure for Students", url: "https://azure.microsoft.com/en-us/free/students" } }, checkedAt: "2026-12-29" }, { id: "azure-free-account", name: "Azure free account: $200 credit", provider: "Microsoft", summary: "$200 for 30 days, then 12 months of popular services in free amounts.", categories: ["cloud", "compute", "database"], kind: "trial-credit", expires: "The credit lasts 30 days, the free services 12 months", caveats: ["New Azure customers only."], keywords: ["microsoft", "vm", "credit"], signupUrl: "https://azure.microsoft.com/en-us/pricing/purchase-options/azure-account", limits: [{ metric: "Credit", scope: "new customer", amount: 200, unit: "USD", period: "once", source: "azure", quote: "$200 credit to use on Azure services within 30 days" }, { metric: "B1s, B2pts v2 and B2ats v2 virtual machines", applies: "12 months free", note: "750 hours of each type", amount: 750, unit: "hours", period: "month", source: "azure", quote: "750 hours each of B1s, B2pts v2 (Arm-based), and B2ats v2 (AMD-based) burstable VMs" }, { metric: "PostgreSQL Flexible Server B1MS", applies: "12 months free", note: "With 32 GB storage", amount: 750, unit: "hours", period: "month", source: "azure", quote: "750 hours of Flexible Server" }], card: { value: "required", source: "azure", quote: "there may be a temporary $1 authorization placed on your card" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "stops", source: "azure", quote: "Move to pay-as-you-go pricing to continue beyond 30 days or after credit is used up" }, agent: { env: [], docs: "https://learn.microsoft.com/azure/" }, sources: { azure: { title: "Azure free account", url: "https://azure.microsoft.com/en-us/pricing/purchase-options/azure-account" } }, checkedAt: "2026-12-29" }, { id: "backblaze-b2", name: "Backblaze B2", provider: "Backblaze", summary: "S3-compatible storage. The first 10 GB is always free.", categories: ["storage"], kind: "always-free", caveats: [{ text: "Egress is free up to 3 times what you store.", source: "pricing", quote: "Free egress up to 3x storage" }], keywords: ["s3", "object storage", "backup"], signupUrl: "https://www.backblaze.com/sign-up/cloud-storage", limits: [{ metric: "Storage", amount: 10, unit: "GB", period: "total", source: "pricing", quote: "First 10GB storage is always free" }, { metric: "Transactions", amount: "unlimited", unit: "transactions", period: "month", source: "pricing", quote: "Free transactions" }], card: { value: "not-required", source: "signup", quote: "No credit card required" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["B2_APPLICATION_KEY_ID", "B2_APPLICATION_KEY"], docs: "https://www.backblaze.com/docs/cloud-storage" }, sources: { pricing: { title: "Backblaze B2 pricing", url: "https://www.backblaze.com/cloud-storage/pricing" }, signup: { title: "Backblaze sign-up", url: "https://www.backblaze.com/sign-up/cloud-storage" } }, checkedAt: "2026-12-29" }, { id: "better-stack-free", name: "Better Stack free plan", provider: "Better Stack", summary: "Uptime checks, a status page, logs and error tracking for personal projects.", categories: ["monitoring"], kind: "always-free", caveats: [], keywords: ["uptime", "status page", "logs"], signupUrl: "https://betterstack.com/users/sign-up", limits: [{ metric: "Monitors and heartbeats", amount: 10, unit: "monitors", period: "total", source: "pricing", quote: "10 monitors & heartbeats, 1 status page" }, { metric: "Exceptions", amount: 1e5, unit: "exceptions", period: "month", source: "pricing", quote: "100,000 exceptions per month" }, { metric: "Logs", note: "Kept for 3 days", amount: 3, unit: "GB", period: "total", source: "pricing", quote: "3 GB logs retained for 3 days" }, { metric: "Session replays", amount: 5e3, unit: "replays", period: "month", source: "pricing", quote: "5,000 session replays" }], card: { value: "unknown" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "restricted", note: "Described as for personal projects.", source: "pricing", quote: "Free observability for personal projects" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["BETTERSTACK_API_TOKEN"], docs: "https://betterstack.com/docs/" }, sources: { pricing: { title: "Better Stack pricing", url: "https://betterstack.com/pricing" } }, checkedAt: "2026-12-29" }, { id: "brave-search-api", name: "Brave Search API", provider: "Brave", summary: "Web, news and image search from an independent index, with $5 of credit each month.", categories: ["web-search"], kind: "always-free", caveats: [], keywords: ["search", "news", "images", "agent"], signupUrl: "https://api-dashboard.search.brave.com/", limits: [{ metric: "Search credit", note: "$5 pays for 1,000 searches", amount: 5, unit: "USD", period: "month", source: "pricing", quote: "Free credits: $5 every month" }, { metric: "Requests", applies: "Search", amount: 50, unit: "requests", period: "second", source: "pricing", quote: "Capacity: 50 requests per second" }], card: { value: "required", source: "pricing", quote: "A credit card is required to subscribe" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["BRAVE_API_KEY"], docs: "https://api-dashboard.search.brave.com/documentation" }, sources: { pricing: { title: "Brave Search API pricing", url: "https://api-dashboard.search.brave.com/documentation/pricing" } }, checkedAt: "2026-12-29" }, { id: "brevo-free", name: "Brevo Free", provider: "Brevo", summary: "Email API, SMTP and newsletters.", categories: ["email"], kind: "always-free", caveats: ["Brevo has to approve your account before you can send."], keywords: ["smtp", "newsletter", "marketing email", "transactional email"], signupUrl: "https://onboarding.brevo.com/account/register", limits: [{ metric: "Emails", amount: 300, unit: "emails", period: "day", source: "pricing", quote: "you can start sending up to 300 emails per day" }], card: { value: "not-required", source: "pricing", quote: "Free forever, no credit card needed" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["BREVO_API_KEY"], docs: "https://developers.brevo.com/" }, sources: { pricing: { title: "Brevo pricing", url: "https://www.brevo.com/pricing/" } }, checkedAt: "2026-12-29" }, { id: "cartesia-free", name: "Cartesia free plan", provider: "Cartesia", summary: "Low-latency text to speech and speech to text, with a little voice agent credit.", categories: ["text-to-speech", "speech-to-text", "realtime-voice"], kind: "always-free", caveats: [], keywords: ["tts", "sonic", "voice"], signupUrl: "https://play.cartesia.ai/sign-up", limits: [{ metric: "Credits", note: "One character of speech costs 1 credit", amount: 2e4, unit: "credits", period: "month", source: "pricing", quote: "The Free plan includes 20,000 credits a month for text to speech and speech to text" }, { metric: "Voice agents", amount: 1, unit: "USD", period: "month", source: "pricing", quote: "plus $1 for voice agents" }], card: { value: "unknown" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "not-allowed", source: "pricing", quote: "Commercial use needs a paid plan" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["CARTESIA_API_KEY"], docs: "https://docs.cartesia.ai/" }, sources: { pricing: { title: "Cartesia pricing", url: "https://www.cartesia.ai/pricing" } }, checkedAt: "2026-12-29" }, { id: "cerebras-free-trial", name: "Cerebras free trial", provider: "Cerebras", summary: "$5 to try very fast inference for 30 days.", categories: ["ai-text"], kind: "trial-credit", expires: "30 days after the credit is granted", caveats: ["There is no permanent free tier any more."], keywords: ["llm", "fast inference"], signupUrl: "https://cloud.cerebras.ai/", limits: [{ metric: "Credit", scope: "account", amount: 5, unit: "USD", period: "once", source: "limits", quote: "$5 in free credits after adding a verified payment method" }, { metric: "Requests", applies: "gpt-oss-120b", amount: 5, unit: "requests", period: "minute", source: "limits", quote: "gpt-oss-120b 5 30K 90K 1M 1M" }, { metric: "Tokens", applies: "gpt-oss-120b", amount: 1e6, unit: "tokens", period: "day", source: "limits", quote: "gpt-oss-120b 5 30K 90K 1M 1M" }], card: { value: "required", source: "limits", quote: "after adding a verified payment method" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "stops", source: "limits", quote: "API and Playground access stop on the Free Trial tier until you purchase credits" }, agent: { env: ["CEREBRAS_API_KEY"], docs: "https://inference-docs.cerebras.ai/quickstart" }, sources: { limits: { title: "Cerebras rate limits", url: "https://inference-docs.cerebras.ai/support/rate-limits" } }, checkedAt: "2026-12-29" }, { id: "circleci-free", name: "CircleCI Free", provider: "CircleCI", summary: "CI/CD on Linux, Windows, Arm and macOS.", categories: ["ci"], kind: "always-free", caveats: [], keywords: ["build", "pipelines", "macos"], signupUrl: "https://circleci.com/signup/", limits: [{ metric: "Credits", note: "Up to 6,000 minutes on a small Docker machine", amount: 3e4, unit: "credits", period: "month", source: "pricing", quote: "30,000 free credits/month" }, { metric: "Active users", amount: 5, unit: "users", period: "month", source: "pricing", quote: "Up to 5 active users/month" }, { metric: "Jobs at once", amount: 30, unit: "jobs", period: "total", source: "pricing", quote: "30x concurrency" }], card: { value: "not-required", source: "pricing", quote: "No credit card required" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["CIRCLE_TOKEN"], docs: "https://circleci.com/docs/" }, sources: { pricing: { title: "CircleCI pricing", url: "https://circleci.com/pricing/" } }, checkedAt: "2026-12-29" }, { id: "clerk-hobby", name: "Clerk Hobby", provider: "Clerk", summary: "Sign-up, sign-in and user profile screens for web and mobile apps.", categories: ["auth"], kind: "always-free", caveats: [], keywords: ["login", "oauth", "nextjs", "users"], signupUrl: "https://dashboard.clerk.com/sign-up", limits: [{ metric: "Monthly retained users", scope: "app", note: "Counts people who come back a day or more after signing up", amount: 5e4, unit: "users", period: "month", source: "pricing", quote: "50,000 MRU limit per app" }, { metric: "Dashboard seats", amount: 3, unit: "seats", period: "total", source: "pricing", quote: "Up to 3 dashboard seats" }], card: { value: "not-required", source: "pricing", quote: "Free (No credit card required)" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["CLERK_SECRET_KEY", "NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY"], docs: "https://clerk.com/docs" }, sources: { pricing: { title: "Clerk pricing", url: "https://clerk.com/pricing" } }, checkedAt: "2026-12-29" }, { id: "cloudflare-browser-run", name: "Cloudflare Browser Run", provider: "Cloudflare", summary: "Headless Chrome in the cloud for screenshots, PDFs and scraping. Formerly Browser Rendering.", categories: ["web-search", "compute"], kind: "always-free", caveats: [], keywords: ["headless browser", "screenshot", "puppeteer", "playwright", "pdf"], signupUrl: "https://dash.cloudflare.com/sign-up", limits: [{ metric: "Browser time", amount: 10, unit: "minutes", period: "day", source: "pricing", quote: "Browser hours 10 minutes per day" }, { metric: "Browsers at once", amount: 3, unit: "browsers", period: "total", source: "pricing", quote: "3 browsers 10 browsers" }], card: { value: "unknown" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["CLOUDFLARE_ACCOUNT_ID", "CLOUDFLARE_API_TOKEN"], docs: "https://developers.cloudflare.com/browser-run/" }, sources: { pricing: { title: "Browser Run pricing", url: "https://developers.cloudflare.com/browser-run/pricing/" } }, checkedAt: "2026-12-29" }, { id: "cloudflare-d1", name: "Cloudflare D1", provider: "Cloudflare", summary: "A serverless SQLite database for Workers.", categories: ["database"], kind: "always-free", caveats: [], keywords: ["sqlite", "sql"], signupUrl: "https://dash.cloudflare.com/sign-up", limits: [{ metric: "Rows read", scope: "account", resets: "00:00 UTC", amount: 5e6, unit: "rows", period: "day", source: "pricing", quote: "Rows read 5 million / day" }, { metric: "Rows written", scope: "account", resets: "00:00 UTC", amount: 1e5, unit: "rows", period: "day", source: "pricing", quote: "Rows written 100,000 / day" }, { metric: "Storage", scope: "account", amount: 5, unit: "GB", period: "total", source: "limits", quote: "1 TB (Workers Paid) 1 / 5 GB (Free)" }, { metric: "Database size", scope: "database", amount: 500, unit: "MB", period: "total", source: "limits", quote: "10 GB (Workers Paid) / 500 MB (Free)" }, { metric: "Databases", scope: "account", amount: 10, unit: "databases", period: "total", source: "pricing", quote: "Databases 10 First 100,000 included" }], card: { value: "unknown" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["CLOUDFLARE_API_TOKEN"], docs: "https://developers.cloudflare.com/d1/" }, sources: { pricing: { title: "D1 pricing", url: "https://developers.cloudflare.com/d1/platform/pricing/" }, limits: { title: "D1 limits", url: "https://developers.cloudflare.com/d1/platform/limits/" } }, checkedAt: "2026-12-29" }, { id: "cloudflare-durable-objects", name: "Cloudflare Durable Objects", provider: "Cloudflare", summary: "Stateful objects for chat rooms, games and live collaboration, with SQLite storage.", categories: ["compute", "database"], kind: "always-free", caveats: [], keywords: ["websocket", "realtime", "stateful", "agents"], signupUrl: "https://dash.cloudflare.com/sign-up", limits: [{ metric: "Requests", resets: "00:00 UTC", amount: 1e5, unit: "requests", period: "day", source: "pricing", quote: "Requests 100,000 / day" }, { metric: "Duration", resets: "00:00 UTC", amount: 13e3, unit: "GB-seconds", period: "day", source: "pricing", quote: "13,000 GB-s / day" }, { metric: "Rows read", resets: "00:00 UTC", amount: 5e6, unit: "rows", period: "day", source: "pricing", quote: "5 million / day First 25 billion" }, { metric: "Rows written", resets: "00:00 UTC", amount: 1e5, unit: "rows", period: "day", source: "pricing", quote: "100,000 / day First 50 million" }, { metric: "Stored data", amount: 5, unit: "GB", period: "total", source: "pricing", quote: "Stored \u2026 5 GB (total)" }], card: { value: "unknown" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "stops", source: "pricing", quote: "If you exceed any one of the free tier limits, further operations on your Durable Objects may fail with an error" }, agent: { env: ["CLOUDFLARE_API_TOKEN"], docs: "https://developers.cloudflare.com/durable-objects/" }, sources: { pricing: { title: "Durable Objects pricing", url: "https://developers.cloudflare.com/durable-objects/platform/pricing/" } }, checkedAt: "2026-12-29" }, { id: "cloudflare-email-routing", name: "Cloudflare Email Routing", provider: "Cloudflare", summary: "Receive mail on your own domain and forward it or process it in a Worker.", categories: ["email"], kind: "always-free", caveats: ["On the free plan you can only send to addresses you verified. Sending to anyone else needs Workers Paid."], keywords: ["mail", "forward", "custom domain"], signupUrl: "https://dash.cloudflare.com/sign-up", limits: [{ metric: "Inbound emails", amount: "unlimited", unit: "emails", period: "month", source: "pricing", quote: "Free, to verified destination addresses only Unlimited" }, { metric: "Emails to your own verified addresses", amount: "unlimited", unit: "emails", period: "month", source: "pricing", quote: "Sends to verified destination addresses are free on every plan" }], card: { value: "unknown" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["CLOUDFLARE_API_TOKEN"], docs: "https://developers.cloudflare.com/email-service/" }, sources: { pricing: { title: "Email Service pricing", url: "https://developers.cloudflare.com/email-service/platform/pricing/" } }, checkedAt: "2026-12-29" }, { id: "cloudflare-for-startups", name: "Cloudflare for Startups", provider: "Cloudflare", summary: "Cloudflare credits for startups, from $10,000 with no funding needed.", categories: ["cloud", "hosting"], kind: "program", expires: "One year", caveats: [{ text: "The $10,000 tier is for companies that raised under $1 million.", source: "startups", quote: "Under $1M raised" }], keywords: ["startup", "workers", "credit"], signupUrl: "https://www.cloudflare.com/startups/", limits: [{ metric: "Credits, bootstrapped", amount: 1e4, unit: "USD", period: "once", source: "startups", quote: "Get started with $10k in credits to build and launch your product, no minimum funding required" }, { metric: "Credits, maximum", amount: 35e4, unit: "USD", period: "once", source: "startups", quote: "Receive up to $350,000 in credits for a year" }], card: { value: "unknown" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: [], docs: "https://www.cloudflare.com/startups/" }, sources: { startups: { title: "Cloudflare for Startups", url: "https://www.cloudflare.com/startups/" } }, checkedAt: "2026-12-29" }, { id: "cloudflare-pages", name: "Cloudflare Pages", provider: "Cloudflare", summary: "Host static sites and front ends from Git, with free custom domains.", categories: ["hosting"], kind: "always-free", caveats: [], keywords: ["static site", "jamstack", "frontend"], signupUrl: "https://dash.cloudflare.com/sign-up", limits: [{ metric: "Builds", scope: "account", amount: 500, unit: "builds", period: "month", source: "limits", quote: "Builds per month 500" }, { metric: "Builds at once", scope: "account", amount: 1, unit: "build", period: "total", source: "limits", quote: "1 build at a time" }, { metric: "Files per site", scope: "site", amount: 2e4, unit: "files", period: "total", source: "limits", quote: "can contain up to 20,000 files on the Free plan" }, { metric: "Custom domains", scope: "project", amount: 100, unit: "domains", period: "total", source: "limits", quote: "Free Pro Business Enterprise 100 250 500" }], card: { value: "unknown" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["CLOUDFLARE_API_TOKEN"], docs: "https://developers.cloudflare.com/pages/" }, sources: { limits: { title: "Pages limits", url: "https://developers.cloudflare.com/pages/platform/limits/" } }, checkedAt: "2026-12-29" }, { id: "cloudflare-queues", name: "Cloudflare Queues", provider: "Cloudflare", summary: "Send and process messages between Workers.", categories: ["queue"], kind: "always-free", caveats: [], keywords: ["message queue", "background jobs"], signupUrl: "https://dash.cloudflare.com/sign-up", limits: [{ metric: "Operations", note: "One message usually takes three: write, read and delete", amount: 1e4, unit: "operations", period: "day", source: "pricing", quote: "10,000 operations/day included" }, { metric: "Message retention", amount: 24, unit: "hours", period: "total", source: "pricing", quote: "24 hours (non-configurable)" }], card: { value: "unknown" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["CLOUDFLARE_API_TOKEN"], docs: "https://developers.cloudflare.com/queues/" }, sources: { pricing: { title: "Queues pricing", url: "https://developers.cloudflare.com/queues/platform/pricing/" } }, checkedAt: "2026-12-29" }, { id: "cloudflare-r2", name: "Cloudflare R2", provider: "Cloudflare", summary: "S3-compatible file storage with no egress fees.", categories: ["storage"], kind: "always-free", caveats: ["The free amount covers Standard storage only, not Infrequent Access."], keywords: ["s3", "object storage", "bucket", "files"], signupUrl: "https://dash.cloudflare.com/sign-up", limits: [{ metric: "Storage", note: "Averaged over the month.", amount: 10, unit: "GB", period: "month", source: "pricing", quote: "Storage 10 GB-month / month" }, { metric: "Class A operations (writes, lists)", amount: 1e6, unit: "requests", period: "month", source: "pricing", quote: "Class A Operations 1 million requests / month" }, { metric: "Class B operations (reads)", amount: 1e7, unit: "requests", period: "month", source: "pricing", quote: "Class B Operations 10 million requests / month" }, { metric: "Egress", amount: "unlimited", unit: "GB", period: "month", source: "pricing", quote: "egress remains free" }], card: { value: "required", note: "R2 must be added through a checkout that asks for a card or other payment method, even to use only the free amount.", source: "start", quote: "Complete the checkout flow to add an R2 subscription to your account" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "bills", note: "Usage past the free amount is charged to your payment method.", source: "pricing", quote: "You can use the following amount of storage and operations each month for free" }, agent: { env: ["AWS_ACCESS_KEY_ID", "AWS_SECRET_ACCESS_KEY"], docs: "https://developers.cloudflare.com/r2/" }, sources: { pricing: { title: "R2 pricing", url: "https://developers.cloudflare.com/r2/pricing/" }, start: { title: "R2 get started", url: "https://developers.cloudflare.com/r2/get-started/" } }, checkedAt: "2026-12-29" }, { id: "cloudflare-turnstile", name: "Cloudflare Turnstile", provider: "Cloudflare", summary: "A CAPTCHA alternative that works on any site.", categories: ["auth"], kind: "always-free", caveats: [], keywords: ["captcha", "bot", "spam"], signupUrl: "https://dash.cloudflare.com/sign-up", limits: [{ metric: "Challenges", amount: "unlimited", unit: "challenges", period: "total", source: "plans", quote: "Unlimited challenges (traffic or verification requests) Yes" }, { metric: "Widgets", scope: "account", amount: 20, unit: "widgets", period: "total", source: "plans", quote: "Up to 20 widgets" }, { metric: "Hostnames", scope: "widget", amount: 10, unit: "hostnames", period: "total", source: "plans", quote: "10 hostnames per widget" }], card: { value: "unknown" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["TURNSTILE_SECRET_KEY"], docs: "https://developers.cloudflare.com/turnstile/" }, sources: { plans: { title: "Turnstile plans", url: "https://developers.cloudflare.com/turnstile/plans/" } }, checkedAt: "2026-12-29" }, { id: "cloudflare-vectorize", name: "Cloudflare Vectorize", provider: "Cloudflare", summary: "A vector database for search and RAG on Workers.", categories: ["vector-database"], kind: "always-free", caveats: [], keywords: ["rag", "embeddings", "semantic search"], signupUrl: "https://dash.cloudflare.com/sign-up", limits: [{ metric: "Queried vector dimensions", amount: 3e7, unit: "dimensions", period: "month", source: "pricing", quote: "30 million queried vector dimensions / month" }, { metric: "Stored vector dimensions", amount: 5e6, unit: "dimensions", period: "total", source: "pricing", quote: "5 million stored vector dimensions" }, { metric: "Indexes", amount: 100, unit: "indexes", period: "total", source: "pricing", quote: "Indexes 100 Unlimited" }], card: { value: "unknown" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["CLOUDFLARE_API_TOKEN"], docs: "https://developers.cloudflare.com/vectorize/" }, sources: { pricing: { title: "Vectorize pricing", url: "https://developers.cloudflare.com/vectorize/platform/pricing/" } }, checkedAt: "2026-12-29" }, { id: "cloudflare-workers", name: "Cloudflare Workers", provider: "Cloudflare", summary: "Run JavaScript, TypeScript, Python or WebAssembly close to users, and serve static files.", categories: ["compute", "hosting"], kind: "always-free", caveats: [], keywords: ["serverless", "edge", "functions", "cron", "static site"], signupUrl: "https://dash.cloudflare.com/sign-up", limits: [{ metric: "Requests", scope: "account", resets: "Midnight UTC", amount: 1e5, unit: "requests", period: "day", source: "limits", quote: "Requests 100,000/day No limit" }, { metric: "CPU time", scope: "request", note: "Waiting on the network does not count", amount: 10, unit: "ms", period: "total", source: "limits", quote: "CPU time per HTTP request 10 ms" }, { metric: "Static file requests", amount: "unlimited", unit: "requests", period: "total", source: "pricing", quote: "Requests to static assets are free and unlimited" }, { metric: "Memory", scope: "isolate", amount: 128, unit: "MB", period: "total", source: "limits", quote: "Memory 128 MB 128 MB" }, { metric: "Workers", scope: "account", amount: 100, unit: "Workers", period: "total", source: "limits", quote: "Number of Workers 100 500" }, { metric: "Subrequests", scope: "request", amount: 50, unit: "subrequests", period: "total", source: "limits", quote: "Subrequests 50/request" }, { metric: "Cron triggers", scope: "account", amount: 5, unit: "triggers", period: "total", source: "limits", quote: "per account 5 1,000" }], card: { value: "unknown" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "stops", note: "For the daily request limit.", source: "limits", quote: "When a Worker exceeds this limit, Cloudflare returns Error 1027" }, agent: { env: ["CLOUDFLARE_API_TOKEN"], docs: "https://developers.cloudflare.com/workers/", example: "npx wrangler deploy" }, sources: { limits: { title: "Workers limits", url: "https://developers.cloudflare.com/workers/platform/limits/" }, pricing: { title: "Workers pricing", url: "https://developers.cloudflare.com/workers/platform/pricing/" } }, checkedAt: "2026-12-29" }, { id: "cloudflare-workers-ai", name: "Cloudflare Workers AI", provider: "Cloudflare", summary: "Run open models for text, images, speech and embeddings on Cloudflare. Everyone gets 10,000 Neurons a day for free.", categories: ["ai-text", "ai-image", "text-to-speech", "speech-to-text", "embeddings"], kind: "always-free", caveats: [{ text: "Each model uses Neurons at its own rate. FLUX.1 schnell costs 4.80 per 512x512 tile plus 9.60 per step.", source: "pricing", quote: "4.80 neurons per 512x512 tile 9.60 neurons per step" }, { text: "Some newer models, such as Kimi K2.6 and GLM 5.2, need a paid plan or credits.", source: "pricing", quote: "models require a paid billing method" }], keywords: ["llm", "flux", "image generation", "whisper", "llama", "gpt-oss", "tts", "edge"], signupUrl: "https://dash.cloudflare.com/sign-up", limits: [{ metric: "Neurons (shared by all models)", scope: "account", resets: "00:00 UTC", amount: 1e4, unit: "Neurons", period: "day", source: "pricing", quote: "10,000 Neurons per day at no charge" }], card: { value: "unknown" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "no", source: "data", quote: "Cloudflare does not use Customer Content processed by Workers AI to train AI models" }, atLimit: { value: "stops", note: "On the Workers Free plan. The Workers Paid plan bills past 10,000 Neurons.", source: "pricing", quote: "If you exceed any one of the above limits, further operations will fail with an error" }, agent: { env: ["CLOUDFLARE_ACCOUNT_ID", "CLOUDFLARE_API_TOKEN"], docs: "https://developers.cloudflare.com/workers-ai/", example: `curl "https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run/@cf/openai/gpt-oss-120b" \\
  -H "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \\
  -d '{"input":"Hello"}'` }, sources: { pricing: { title: "Workers AI pricing", url: "https://developers.cloudflare.com/workers-ai/platform/pricing/" }, data: { title: "Workers AI data usage", url: "https://developers.cloudflare.com/workers-ai/platform/data-usage/" } }, checkedAt: "2026-12-29" }, { id: "cloudflare-kv", name: "Cloudflare Workers KV", provider: "Cloudflare", summary: "A key-value store, read quickly from anywhere.", categories: ["database"], kind: "always-free", caveats: [], keywords: ["key value", "cache", "session"], signupUrl: "https://dash.cloudflare.com/sign-up", limits: [{ metric: "Reads", resets: "00:00 UTC", amount: 1e5, unit: "reads", period: "day", source: "pricing", quote: "Keys read 100,000 / day" }, { metric: "Writes", resets: "00:00 UTC", amount: 1e3, unit: "writes", period: "day", source: "pricing", quote: "Keys written 1,000 / day" }, { metric: "Deletes", resets: "00:00 UTC", amount: 1e3, unit: "deletes", period: "day", source: "pricing", quote: "Keys deleted 1,000 / day" }, { metric: "List requests", resets: "00:00 UTC", amount: 1e3, unit: "requests", period: "day", source: "pricing", quote: "List requests 1,000 / day" }, { metric: "Storage", scope: "account", amount: 1, unit: "GB", period: "total", source: "pricing", quote: "Stored data 1 GB" }], card: { value: "unknown" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "stops", source: "pricing", quote: "If you exceed any one of these limits, further operations of that type will fail with an error" }, agent: { env: ["CLOUDFLARE_API_TOKEN"], docs: "https://developers.cloudflare.com/kv/" }, sources: { pricing: { title: "Workers KV pricing", url: "https://developers.cloudflare.com/kv/platform/pricing/" } }, checkedAt: "2026-12-29" }, { id: "cockroachdb-trial", name: "CockroachDB Cloud trial", provider: "Cockroach Labs", summary: "$400 to try distributed SQL for 30 days.", categories: ["database"], kind: "trial-credit", expires: "30 days", caveats: [], keywords: ["postgres", "sql", "distributed"], signupUrl: "https://cockroachlabs.cloud/signup", limits: [{ metric: "Credit", scope: "organization", amount: 400, unit: "USD", period: "once", source: "pricing", quote: "a 30-day free trial with $400 in credit" }], card: { value: "not-required", source: "pricing", quote: "No credit card is required to try Standard" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "stops", note: "They are deleted after the grace period if you add no payment method.", source: "pricing", quote: "Your clusters are then paused, and you have a 30-day grace period" }, agent: { env: ["DATABASE_URL"], docs: "https://www.cockroachlabs.com/docs/cockroachcloud/quickstart" }, sources: { pricing: { title: "CockroachDB pricing", url: "https://www.cockroachlabs.com/pricing/" } }, checkedAt: "2026-12-29" }, { id: "cohere-trial-key", name: "Cohere trial key", provider: "Cohere", summary: "Free key for chat, embeddings, reranking and transcription. For testing only.", categories: ["ai-text", "embeddings", "speech-to-text"], kind: "always-free", caveats: [], keywords: ["rerank", "rag", "llm", "command"], signupUrl: "https://dashboard.cohere.com/api-keys", limits: [{ metric: "API calls, all endpoints", scope: "key", amount: 1e3, unit: "calls", period: "month", source: "limits", quote: "are limited to 1,000 API calls a month" }, { metric: "Chat requests", scope: "model", amount: 20, unit: "requests", period: "minute", source: "limits", quote: "Command A+ 20 req / min" }, { metric: "Rerank requests", applies: "Rerank", amount: 10, unit: "requests", period: "minute", source: "limits", quote: "10 req / min 1,000 req / min" }, { metric: "Embed inputs", applies: "Embed", amount: 2e3, unit: "inputs", period: "minute", source: "limits", quote: "2,000 inputs / min 2,000 inputs / min" }, { metric: "Transcription requests", applies: "Audio Transcriptions", amount: 20, unit: "requests", period: "minute", source: "limits", quote: "20 req / min, 1,000 req / month" }], card: { value: "unknown" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "not-allowed", source: "pricing", quote: "trial keys are rate limited and are not permitted to be used for production or commercial purposes" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["CO_API_KEY"], docs: "https://docs.cohere.com/docs/the-cohere-platform" }, sources: { limits: { title: "Cohere rate limits", url: "https://docs.cohere.com/docs/rate-limits" }, pricing: { title: "Cohere pricing", url: "https://cohere.com/pricing" } }, checkedAt: "2026-12-29" }, { id: "convex-free", name: "Convex Free", provider: "Convex", summary: "A reactive backend: database, functions, files and search in TypeScript.", categories: ["database", "compute"], kind: "always-free", caveats: ["Included usage is shared by all projects on a team."], keywords: ["backend", "realtime", "typescript"], signupUrl: "https://dashboard.convex.dev/", limits: [{ metric: "Function calls", amount: 1e6, unit: "calls", period: "month", source: "pricing", quote: "Function calls (per million) 1M included" }, { metric: "Database storage", amount: 0.5, unit: "GB", period: "total", source: "pricing", quote: "Database storage (per GB) 0.5 GB included" }, { metric: "File storage", amount: 1, unit: "GB", period: "total", source: "pricing", quote: "File storage (per GB) 1 GB included" }, { metric: "Action compute", amount: 20, unit: "GB-hours", period: "month", source: "pricing", quote: "20 GB-hours included" }, { metric: "Data egress", amount: 1, unit: "GB", period: "month", source: "pricing", quote: "Data egress (per GB) 1 GB included" }], card: { value: "unknown" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "stops", source: "pricing", quote: "Free has hard resource caps" }, agent: { env: ["CONVEX_DEPLOY_KEY"], docs: "https://docs.convex.dev/" }, sources: { pricing: { title: "Convex pricing", url: "https://www.convex.dev/pricing" } }, checkedAt: "2026-12-29" }, { id: "deepgram-credit", name: "Deepgram $200 credit", provider: "Deepgram", summary: "$200 for speech to text, text to speech and voice agents. It does not expire.", categories: ["speech-to-text", "text-to-speech", "realtime-voice"], kind: "trial-credit", expires: "Does not expire", caveats: [], keywords: ["stt", "tts", "transcription", "nova", "voice agent"], signupUrl: "https://console.deepgram.com/signup", limits: [{ metric: "Credit", scope: "account", note: "About 43,000 minutes of Nova-3 transcription, by Deepgram's count", amount: 200, unit: "USD", period: "once", source: "pricing", quote: "Free $200 credit" }], card: { value: "not-required", source: "pricing", quote: "No credit card is required to start" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["DEEPGRAM_API_KEY"], docs: "https://developers.deepgram.com/" }, sources: { pricing: { title: "Deepgram pricing", url: "https://deepgram.com/pricing" } }, checkedAt: "2026-12-29" }, { id: "deno-deploy", name: "Deno Deploy Free", provider: "Deno", summary: "Run JavaScript and TypeScript apps. Closing in April 2027.", categories: ["hosting", "compute"], kind: "always-free", notice: { text: "Deno Deploy shuts down in April 2027. Do not start something new here.", source: "pricing", quote: "Deno Deploy will be sunset in April 2027" }, caveats: [], keywords: ["serverless", "typescript", "edge"], signupUrl: "https://console.deno.com/", limits: [{ metric: "Requests", amount: 1e6, unit: "requests", period: "month", source: "pricing", quote: "Allowed inbound HTTP requests to your deployments per month 1M" }, { metric: "Egress", amount: 20, unit: "GiB", period: "month", source: "pricing", quote: "Inbound request data does not count against this number. 20GiB" }, { metric: "Active CPU", amount: 10, unit: "hours", period: "month", source: "pricing", quote: "10 hr 50 hr" }], card: { value: "unknown" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["DENO_DEPLOY_TOKEN"], docs: "https://docs.deno.com/deploy/" }, sources: { pricing: { title: "Deno Deploy pricing", url: "https://deno.com/deploy/pricing" } }, checkedAt: "2026-12-29" }, { id: "elevenlabs-free", name: "ElevenLabs free plan", provider: "ElevenLabs", summary: "High quality text to speech, plus transcription, sound effects and music.", categories: ["text-to-speech", "speech-to-text", "realtime-voice"], kind: "always-free", caveats: ["These are alternatives that share one credit pool, not separate allowances.", "Voice Library voices do not work through the API on the free plan."], keywords: ["tts", "voice", "voiceover", "narration", "sound effects"], signupUrl: "https://elevenlabs.io/app/sign-up", limits: [{ metric: "Credits, shared by all products", amount: 1e4, unit: "credits", period: "month", source: "plans", quote: "On ElevenCreative, Free is $0 with 10,000 credits" }, { metric: "Characters of speech", applies: "Eleven v4, v3, Multilingual v2", amount: 1e4, unit: "characters", period: "month", source: "pricing", quote: "Free includes 10,000 characters on Eleven v4, v3 and Multilingual v2, 20,000 on Turbo-class models, 4.5 hours of Scribe batch, and 2.5 hours of realtime" }, { metric: "Characters of speech", applies: "Turbo-class models", amount: 2e4, unit: "characters", period: "month", source: "pricing", quote: "Free includes 10,000 characters on Eleven v4, v3 and Multilingual v2, 20,000 on Turbo-class models, 4.5 hours of Scribe batch, and 2.5 hours of realtime" }, { metric: "Transcription", applies: "Scribe batch", amount: 4.5, unit: "hours", period: "month", source: "pricing", quote: "Free includes 10,000 characters on Eleven v4, v3 and Multilingual v2, 20,000 on Turbo-class models, 4.5 hours of Scribe batch, and 2.5 hours of realtime" }, { metric: "Realtime transcription", applies: "Scribe realtime", amount: 2.5, unit: "hours", period: "month", source: "pricing", quote: "Free includes 10,000 characters on Eleven v4, v3 and Multilingual v2, 20,000 on Turbo-class models, 4.5 hours of Scribe batch, and 2.5 hours of realtime" }], card: { value: "unknown" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "not-allowed", note: "Attribution is required as well.", source: "terms", quote: "you may only use the Services for non-commercial purposes" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["ELEVENLABS_API_KEY"], docs: "https://elevenlabs.io/docs/eleven-api/quickstart" }, sources: { pricing: { title: "ElevenLabs API pricing", url: "https://elevenlabs.io/pricing/api" }, plans: { title: "ElevenLabs plans", url: "https://elevenlabs.io/pricing" }, terms: { title: "ElevenLabs terms", url: "https://elevenlabs.io/terms-of-use" } }, checkedAt: "2026-12-29" }, { id: "exa", name: "Exa search API", provider: "Exa", summary: "Web search for AI, with $10 of credit every month.", categories: ["web-search"], kind: "always-free", caveats: [], keywords: ["search", "agent", "semantic search"], signupUrl: "https://dashboard.exa.ai/", limits: [{ metric: "Credit", resets: "First of the month", note: "Up to 2,500 Lite searches", amount: 10, unit: "USD", period: "month", source: "pricing", quote: "your free balance resets to $10 on the first of every month" }], card: { value: "sometimes", source: "pricing", quote: "You may be asked to add a card for account verification, but no payment is required" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["EXA_API_KEY"], docs: "https://exa.ai/docs" }, sources: { pricing: { title: "Exa pricing", url: "https://exa.ai/pricing" } }, checkedAt: "2026-12-29" }, { id: "firebase-spark", name: "Firebase Spark plan", provider: "Google", summary: "A no-cost backend for apps: sign-in, Firestore, analytics, push messages and crash reports.", categories: ["database", "auth", "hosting"], kind: "always-free", caveats: ["Cloud Functions and Cloud Storage need the pay-as-you-go Blaze plan, which has its own free amounts."], keywords: ["mobile", "push notifications", "firestore", "backend"], signupUrl: "https://console.firebase.google.com/", limits: [{ metric: "Monthly active users", applies: "Authentication", scope: "project", amount: 5e4, unit: "users", period: "month", source: "pricing", quote: "Monthly active users 50K MAUs No-cost up to 50K MAUs" }, { metric: "Stored data", applies: "Firestore", scope: "project", amount: 1, unit: "GiB", period: "total", source: "pricing", quote: "Stored data 1 GiB total No-cost up to 1 GiB total" }, { metric: "Document reads", applies: "Firestore", scope: "project", amount: 5e4, unit: "reads", period: "day", source: "pricing", quote: "Document reads 50K reads/day" }, { metric: "Document writes", applies: "Firestore", scope: "project", amount: 2e4, unit: "writes", period: "day", source: "pricing", quote: "Document writes 20K writes/day" }, { metric: "Document deletes", applies: "Firestore", scope: "project", amount: 2e4, unit: "deletes", period: "day", source: "pricing", quote: "Document deletes 20K deletes/day" }, { metric: "Network egress", applies: "Firestore", scope: "project", amount: 10, unit: "GiB", period: "month", source: "pricing", quote: "Network egress 10 GiB/month" }, { metric: "Push messages", applies: "Cloud Messaging", amount: "unlimited", unit: "messages", period: "total", source: "pricing", quote: "Cloud Messaging (FCM) No-cost" }], card: { value: "not-required", source: "pricing", quote: "No payment method needed" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: [], docs: "https://firebase.google.com/docs" }, sources: { pricing: { title: "Firebase pricing", url: "https://firebase.google.com/pricing" } }, checkedAt: "2026-12-29" }, { id: "firecrawl", name: "Firecrawl free plan", provider: "Firecrawl", summary: "Turn web pages into clean Markdown for AI. Scrape, crawl, map and search.", categories: ["web-search"], kind: "always-free", caveats: [], keywords: ["scrape", "crawl", "markdown", "agent"], signupUrl: "https://www.firecrawl.dev/", limits: [{ metric: "Credits", note: "One page is usually one credit", amount: 1e3, unit: "credits", period: "month", source: "pricing", quote: "1,000 credits every month, refreshed monthly" }, { metric: "Requests", applies: "scrape, map and search", amount: 10, unit: "requests", period: "minute", source: "billing", quote: "Rate limits of 10 requests per minute" }, { metric: "Browsers at once", amount: 2, unit: "browsers", period: "total", source: "billing", quote: "2 concurrent browsers" }], card: { value: "not-required", source: "pricing", quote: "refreshed monthly, no credit card required" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "stops", source: "billing", quote: "Without a card on file, requests return an HTTP 402 once the monthly allotment runs out" }, agent: { env: ["FIRECRAWL_API_KEY"], docs: "https://docs.firecrawl.dev/" }, sources: { pricing: { title: "Firecrawl pricing", url: "https://www.firecrawl.dev/pricing" }, billing: { title: "Firecrawl billing", url: "https://docs.firecrawl.dev/billing" } }, checkedAt: "2026-12-29" }, { id: "fly-io-free", name: "Fly.io Free plan", provider: "Fly.io", summary: "Run containers near your users. $5 of usage a month once you add a card.", categories: ["hosting", "compute"], kind: "always-free", caveats: ["Personal organisation only."], keywords: ["docker", "vm", "containers", "backend"], signupUrl: "https://fly.io/app/sign-up", limits: [{ metric: "Usage, with a card added", resets: "First of the month", amount: 5, unit: "USD", period: "month", source: "plan", quote: "With a credit card: you get $5 of usage every month" }, { metric: "Credit, without a card", note: "Expires after 7 days", amount: 1, unit: "USD", period: "once", source: "plan", quote: "you get $1 of credit when you create your account" }], card: { value: "required", note: "Without one you only get $1 for 7 days.", source: "plan", quote: "add a credit card to get $5 of usage every month" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "bills", note: "Going over $5 moves you to the paid plan and bills the whole month, including the first $5.", source: "plan", quote: "the whole month's usage is billed at standard rates from the first cent" }, agent: { env: ["FLY_API_TOKEN"], docs: "https://fly.io/docs/", example: "fly deploy --ha=false" }, sources: { plan: { title: "Fly.io Free plan", url: "https://docs.fly.io/about/free-plan" } }, checkedAt: "2026-12-29" }, { id: "gemini-api-embeddings", name: "Gemini API: embeddings", provider: "Google", summary: "Free text, image, audio and video embeddings with Gemini Embedding 2.", categories: ["embeddings"], kind: "always-free", caveats: [], keywords: ["vectors", "rag", "semantic search", "gemini"], signupUrl: "https://aistudio.google.com/api-keys", limits: [{ metric: "Input price", applies: "gemini-embedding-2", amount: 0, unit: "USD", period: "total", source: "pricing", quote: "gemini-embedding-2 Try the API \u2026 input price | Free of charge" }, { metric: "Input price", applies: "gemini-embedding-001", amount: 0, unit: "USD", period: "total", source: "pricing", quote: "gemini-embedding-001 Try the API \u2026 input price | Free of charge" }, { metric: "Requests and tokens per minute, requests per day", scope: "project", unpublished: !0, seeUrl: "https://aistudio.google.com/rate-limit", source: "limits", quote: "Rate limits depend on a variety of factors (such as your usage tier) and can be viewed in Google AI Studio" }], card: { value: "not-required", note: "A billing account is only needed for the paid tier.", source: "billing", quote: "Upgrading from the Free Tier to the Paid Tier means linking a billing account" }, phone: { value: "unknown" }, region: { text: "Only in the countries Google lists. An app offered to users in the EEA, Switzerland or the UK must use the paid tier.", source: "terms", quote: "You may use only Paid Services when making API Clients available to users in the European Economic Area, Switzerland, or the United Kingdom." }, commercialUse: { value: "restricted", note: "Meant for developers. Apps for people in the EEA, Switzerland or the UK must use the paid tier.", source: "terms", quote: "You may use only Paid Services when making API Clients available to users in the European Economic Area, Switzerland, or the United Kingdom." }, trainsOnData: { value: "yes", note: "On the free tier. Human reviewers may read it, so send nothing private.", source: "terms", quote: "Google uses the content you submit to the Services and any generated responses to provide, improve, and develop Google products" }, atLimit: { value: "stops", note: "Returns HTTP 429. Nothing is billed without a billing account.", source: "limits", quote: "exceeding any of them will trigger a rate limit error" }, agent: { env: ["GEMINI_API_KEY"], docs: "https://ai.google.dev/gemini-api/docs/embeddings" }, sources: { limits: { title: "Gemini API rate limits", url: "https://ai.google.dev/gemini-api/docs/rate-limits" }, pricing: { title: "Gemini API pricing", url: "https://ai.google.dev/gemini-api/docs/pricing" }, terms: { title: "Gemini API terms", url: "https://ai.google.dev/gemini-api/terms" }, billing: { title: "Gemini API billing", url: "https://ai.google.dev/gemini-api/docs/billing" } }, checkedAt: "2026-12-29" }, { id: "gemini-api-transcribe", name: "Gemini API: speech to text", provider: "Google", summary: "Transcribe audio files for free with Gemini Transcribe 1.", categories: ["speech-to-text"], kind: "always-free", caveats: [], keywords: ["stt", "transcription", "audio", "subtitles", "gemini"], signupUrl: "https://aistudio.google.com/api-keys", limits: [{ metric: "Requests", applies: "gemini-transcribe-1", scope: "project", amount: 30, unit: "requests", period: "minute", source: "limits", quote: "Free 30 100,000 300 Tier 1 150 1,000,000 1,500" }, { metric: "Tokens", applies: "gemini-transcribe-1", scope: "project", amount: 1e5, unit: "tokens", period: "minute", source: "limits", quote: "Free 30 100,000 300 Tier 1 150 1,000,000 1,500" }, { metric: "Requests", applies: "gemini-transcribe-1", scope: "project", resets: "Midnight Pacific time", amount: 300, unit: "requests", period: "day", source: "limits", quote: "Free 30 100,000 300 Tier 1 150 1,000,000 1,500" }], card: { value: "not-required", note: "A billing account is only needed for the paid tier.", source: "billing", quote: "Upgrading from the Free Tier to the Paid Tier means linking a billing account" }, phone: { value: "unknown" }, region: { text: "Only in the countries Google lists. An app offered to users in the EEA, Switzerland or the UK must use the paid tier.", source: "terms", quote: "You may use only Paid Services when making API Clients available to users in the European Economic Area, Switzerland, or the United Kingdom." }, commercialUse: { value: "restricted", note: "Meant for developers. Apps for people in the EEA, Switzerland or the UK must use the paid tier.", source: "terms", quote: "You may use only Paid Services when making API Clients available to users in the European Economic Area, Switzerland, or the United Kingdom." }, trainsOnData: { value: "yes", note: "On the free tier. Human reviewers may read it, so send nothing private.", source: "terms", quote: "Google uses the content you submit to the Services and any generated responses to provide, improve, and develop Google products" }, atLimit: { value: "stops", note: "Returns HTTP 429. Nothing is billed without a billing account.", source: "limits", quote: "exceeding any of them will trigger a rate limit error" }, agent: { env: ["GEMINI_API_KEY"], docs: "https://ai.google.dev/gemini-api/docs/transcribe" }, sources: { limits: { title: "Gemini API rate limits", url: "https://ai.google.dev/gemini-api/docs/rate-limits" }, terms: { title: "Gemini API terms", url: "https://ai.google.dev/gemini-api/terms" }, billing: { title: "Gemini API billing", url: "https://ai.google.dev/gemini-api/docs/billing" } }, checkedAt: "2026-12-29" }, { id: "gemini-api-text", name: "Gemini API: text models", provider: "Google", summary: "Free input and output tokens on Flash-class Gemini models and Gemma 4. The Pro-class and image models are paid only.", categories: ["ai-text"], kind: "always-free", caveats: ["Image models (Nano Banana), video (Omni, Genie) and music (Lyria) are listed as not available on the free tier.", { text: "Some models are paid only, such as Gemini Carbon.", source: "pricing", quote: "Gemini Carbon is not available on the Free tier" }, "Google shows most limits per project in AI Studio after sign-in, not on a public page."], keywords: ["llm", "chat", "gemini", "ai studio", "gemma", "flash"], signupUrl: "https://aistudio.google.com/api-keys", limits: [{ metric: "Input and output tokens price", applies: "gemini-helium", amount: 0, unit: "USD", period: "total", source: "pricing", quote: "gemini-helium Try it in Google AI Studio \u2026 Input price | Free of charge" }, { metric: "Input and output tokens price", applies: "gemini-4-hydrogen", amount: 0, unit: "USD", period: "total", source: "pricing", quote: "gemini-4-hydrogen Try it in Google AI Studio \u2026 Input price | Free of charge" }, { metric: "Input and output tokens price", applies: "gemini-3.8-flash", amount: 0, unit: "USD", period: "total", source: "pricing", quote: "gemini-3.8-flash Try it in Google AI Studio \u2026 Input price | Free of charge" }, { metric: "Input and output tokens price", applies: "gemini-3.5-flash-lite", amount: 0, unit: "USD", period: "total", source: "pricing", quote: "gemini-3.5-flash-lite Try it in Google AI Studio \u2026 Input price | Free of charge" }, { metric: "Requests and tokens per minute, requests per day", applies: "Gemini Helium, Hydrogen, Flash, Flash-Lite, Gemma 4", scope: "project", unpublished: !0, seeUrl: "https://aistudio.google.com/rate-limit", source: "limits", quote: "Rate limits depend on a variety of factors (such as your usage tier) and can be viewed in Google AI Studio" }, { metric: "Requests", applies: "gemini-decision-2", scope: "project", amount: 200, unit: "requests", period: "minute", source: "limits", quote: "Free 200 50,000 10,000 Tier 1 4,500" }, { metric: "Input tokens", applies: "gemini-decision-2", scope: "project", amount: 5e4, unit: "tokens", period: "minute", source: "limits", quote: "Free 200 50,000 10,000 Tier 1 4,500" }, { metric: "Requests", applies: "gemini-decision-2", scope: "project", resets: "Midnight Pacific time", amount: 1e4, unit: "requests", period: "day", source: "limits", quote: "Free 200 50,000 10,000 Tier 1 4,500" }, { metric: "Google Search grounding", applies: "gemini-2.5-flash-lite", scope: "project", resets: "Midnight Pacific time", amount: 500, unit: "requests", period: "day", source: "pricing", quote: "Free of charge, up to 500 RPD (limit shared with Flash RPD)" }], card: { value: "not-required", note: "A billing account is only needed for the paid tier.", source: "billing", quote: "Upgrading from the Free Tier to the Paid Tier means linking a billing account" }, phone: { value: "unknown" }, region: { text: "Only in the countries Google lists. An app offered to users in the EEA, Switzerland or the UK must use the paid tier.", source: "terms", quote: "You may use only Paid Services when making API Clients available to users in the European Economic Area, Switzerland, or the United Kingdom." }, commercialUse: { value: "restricted", note: "Meant for developers. Apps for people in the EEA, Switzerland or the UK must use the paid tier.", source: "terms", quote: "You may use only Paid Services when making API Clients available to users in the European Economic Area, Switzerland, or the United Kingdom." }, trainsOnData: { value: "yes", note: "On the free tier. Human reviewers may read it, so send nothing private.", source: "terms", quote: "Google uses the content you submit to the Services and any generated responses to provide, improve, and develop Google products" }, atLimit: { value: "stops", note: "Returns HTTP 429. Nothing is billed without a billing account.", source: "limits", quote: "exceeding any of them will trigger a rate limit error" }, agent: { env: ["GEMINI_API_KEY"], docs: "https://ai.google.dev/gemini-api/docs/quickstart", example: `curl "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent" \\
  -H "x-goog-api-key: $GEMINI_API_KEY" -H "Content-Type: application/json" \\
  -d '{"contents":[{"parts":[{"text":"Hello"}]}]}'` }, sources: { limits: { title: "Gemini API rate limits", url: "https://ai.google.dev/gemini-api/docs/rate-limits" }, pricing: { title: "Gemini API pricing", url: "https://ai.google.dev/gemini-api/docs/pricing" }, terms: { title: "Gemini API terms", url: "https://ai.google.dev/gemini-api/terms" }, billing: { title: "Gemini API billing", url: "https://ai.google.dev/gemini-api/docs/billing" } }, checkedAt: "2026-12-29" }, { id: "gemini-api-tts", name: "Gemini API: text to speech", provider: "Google", summary: "Turn text into speech for free with the Gemini Flash TTS models. Google does not publish the request limits.", categories: ["text-to-speech"], kind: "always-free", caveats: ["Gemini 2.5 Pro TTS is paid only.", "Batch requests are not available on the free tier.", "Check your own limit in AI Studio before you plan around it."], keywords: ["tts", "voice", "audio", "speech", "narration", "gemini"], signupUrl: "https://aistudio.google.com/api-keys", limits: [{ metric: "Text in and audio out price", applies: "gemini-3.8-flash-tts", amount: 0, unit: "USD", period: "total", source: "pricing", quote: "gemini-3.8-flash-tts Try it in Google AI Studio \u2026 Input price | Free of charge" }, { metric: "Text in and audio out price", applies: "gemini-3.8-flash-lite-tts", amount: 0, unit: "USD", period: "total", source: "pricing", quote: "gemini-3.8-flash-lite-tts Try it in Google AI Studio \u2026 Input price | Free of charge" }, { metric: "Text in and audio out price", applies: "gemini-3.1-flash-tts-preview", amount: 0, unit: "USD", period: "total", source: "pricing", quote: "gemini-3.1-flash-tts-preview Try it in Google AI Studio \u2026 Input price | Free of charge" }, { metric: "Text in and audio out price", applies: "gemini-2.5-flash-preview-tts", amount: 0, unit: "USD", period: "total", source: "pricing", quote: "gemini-2.5-flash-preview-tts Try it in Google AI Studio \u2026 Input price | Free of charge" }, { metric: "Requests per minute and per day", scope: "project", unpublished: !0, seeUrl: "https://aistudio.google.com/rate-limit", source: "limits", quote: "Rate limits depend on a variety of factors (such as your usage tier) and can be viewed in Google AI Studio" }], card: { value: "not-required", note: "A billing account is only needed for the paid tier.", source: "billing", quote: "Upgrading from the Free Tier to the Paid Tier means linking a billing account" }, phone: { value: "unknown" }, region: { text: "Only in the countries Google lists. An app offered to users in the EEA, Switzerland or the UK must use the paid tier.", source: "terms", quote: "You may use only Paid Services when making API Clients available to users in the European Economic Area, Switzerland, or the United Kingdom." }, commercialUse: { value: "restricted", note: "Meant for developers. Apps for people in the EEA, Switzerland or the UK must use the paid tier.", source: "terms", quote: "You may use only Paid Services when making API Clients available to users in the European Economic Area, Switzerland, or the United Kingdom." }, trainsOnData: { value: "yes", note: "On the free tier. Human reviewers may read it, so send nothing private.", source: "terms", quote: "Google uses the content you submit to the Services and any generated responses to provide, improve, and develop Google products" }, atLimit: { value: "stops", note: "Returns HTTP 429. Nothing is billed without a billing account.", source: "limits", quote: "exceeding any of them will trigger a rate limit error" }, agent: { env: ["GEMINI_API_KEY"], docs: "https://ai.google.dev/gemini-api/docs/speech-generation" }, sources: { limits: { title: "Gemini API rate limits", url: "https://ai.google.dev/gemini-api/docs/rate-limits" }, pricing: { title: "Gemini API pricing", url: "https://ai.google.dev/gemini-api/docs/pricing" }, terms: { title: "Gemini API terms", url: "https://ai.google.dev/gemini-api/terms" }, billing: { title: "Gemini API billing", url: "https://ai.google.dev/gemini-api/docs/billing" } }, checkedAt: "2026-12-29" }, { id: "gemini-api-live", name: "Gemini Live API", provider: "Google", summary: "Real-time voice and video conversations, live translation and live transcription over a WebSocket, free with low limits.", categories: ["realtime-voice", "speech-to-text"], kind: "always-free", caveats: [`"Not set" in Google's table means it lists no request limit for that model. The token limit still applies.`, "Older live models are also free, with limits shown only in AI Studio."], keywords: ["live api", "voice agent", "websocket", "realtime", "translation", "gemini"], signupUrl: "https://aistudio.google.com/api-keys", limits: [{ metric: "Concurrent sessions", applies: "gemini-live-1", scope: "project", amount: 5, unit: "sessions", period: "total", source: "limits", quote: "shared concurrent-session caps of 5 on the Free tier" }, { metric: "Requests", applies: "gemini-live-1", scope: "project", amount: 5, unit: "requests", period: "minute", source: "limits", quote: "Free 5 65,000 20 Tier 1 150 250,000 5,000" }, { metric: "Tokens", applies: "gemini-live-1", scope: "project", amount: 65e3, unit: "tokens", period: "minute", source: "limits", quote: "Free 5 65,000 20 Tier 1 150 250,000 5,000" }, { metric: "Requests", applies: "gemini-live-1", scope: "project", resets: "Midnight Pacific time", amount: 20, unit: "requests", period: "day", source: "limits", quote: "Free 5 65,000 20 Tier 1 150 250,000 5,000" }, { metric: "Concurrent sessions", applies: "gemini-live-duplex-1", scope: "project", amount: 1, unit: "sessions", period: "total", source: "limits", quote: "Free 1 5 65,000 5 Tier 1 10 10 200,000 500" }, { metric: "Requests", applies: "gemini-live-duplex-1", scope: "project", amount: 5, unit: "requests", period: "minute", source: "limits", quote: "Free 1 5 65,000 5 Tier 1 10 10 200,000 500" }, { metric: "Tokens", applies: "gemini-live-duplex-1", scope: "project", amount: 65e3, unit: "tokens", period: "minute", source: "limits", quote: "Free 1 5 65,000 5 Tier 1 10 10 200,000 500" }, { metric: "Requests", applies: "gemini-live-duplex-1", scope: "project", resets: "Midnight Pacific time", amount: 5, unit: "requests", period: "day", source: "limits", quote: "Free 1 5 65,000 5 Tier 1 10 10 200,000 500" }, { metric: "Tokens", applies: "gemini-4-live", scope: "project", amount: 65e3, unit: "tokens", period: "minute", source: "limits", quote: "Free Not set 65,000 Not set Tier 1 Not set 250,000" }, { metric: "Tokens", applies: "gemini-4-live-translate", scope: "project", amount: 2e4, unit: "tokens", period: "minute", source: "limits", quote: "Free Not set 20,000 Not set Tier 1 Not set 100,000" }, { metric: "Tokens", applies: "gemini-transcribe-live-1", scope: "project", amount: 5e4, unit: "tokens", period: "minute", source: "limits", quote: "Free Not set 50,000 Not set Tier 1 Not set 200,000" }, { metric: "Session price", applies: "gemini-live-1", amount: 0, unit: "USD", period: "total", source: "pricing", quote: "gemini-live-1 Try it in Google AI Studio \u2026 Input price | Free of charge" }, { metric: "Session price", applies: "gemini-4-live", amount: 0, unit: "USD", period: "total", source: "pricing", quote: "gemini-4-live Try it in Google AI Studio \u2026 Input price | Free of charge" }, { metric: "Session price", applies: "gemini-4-live-translate", amount: 0, unit: "USD", period: "total", source: "pricing", quote: "gemini-4-live-translate Try it in Google AI Studio \u2026 Input price | Free of charge" }], card: { value: "not-required", note: "A billing account is only needed for the paid tier.", source: "billing", quote: "Upgrading from the Free Tier to the Paid Tier means linking a billing account" }, phone: { value: "unknown" }, region: { text: "Only in the countries Google lists. An app offered to users in the EEA, Switzerland or the UK must use the paid tier.", source: "terms", quote: "You may use only Paid Services when making API Clients available to users in the European Economic Area, Switzerland, or the United Kingdom." }, commercialUse: { value: "restricted", note: "Meant for developers. Apps for people in the EEA, Switzerland or the UK must use the paid tier.", source: "terms", quote: "You may use only Paid Services when making API Clients available to users in the European Economic Area, Switzerland, or the United Kingdom." }, trainsOnData: { value: "yes", note: "On the free tier. Human reviewers may read it, so send nothing private.", source: "terms", quote: "Google uses the content you submit to the Services and any generated responses to provide, improve, and develop Google products" }, atLimit: { value: "stops", note: "Returns HTTP 429. Nothing is billed without a billing account.", source: "limits", quote: "exceeding any of them will trigger a rate limit error" }, agent: { env: ["GEMINI_API_KEY"], docs: "https://ai.google.dev/gemini-api/docs/live" }, sources: { limits: { title: "Gemini API rate limits", url: "https://ai.google.dev/gemini-api/docs/rate-limits" }, pricing: { title: "Gemini API pricing", url: "https://ai.google.dev/gemini-api/docs/pricing" }, terms: { title: "Gemini API terms", url: "https://ai.google.dev/gemini-api/terms" }, billing: { title: "Gemini API billing", url: "https://ai.google.dev/gemini-api/docs/billing" } }, checkedAt: "2026-12-29" }, { id: "github-actions", name: "GitHub Actions", provider: "GitHub", summary: "CI and automation. Free on standard runners for public repositories, with a monthly amount for private ones.", categories: ["ci"], kind: "always-free", caveats: [{ text: "GitHub now counts included usage in dollars, not in 2,000 minutes.", source: "billing", quote: "GitHub Free | 500 MB | $12 USD | 10 GB" }, "Larger runners are always billed, public repositories too."], keywords: ["ci", "cd", "build", "workflow", "cron"], signupUrl: "https://github.com/signup", limits: [{ metric: "Public repositories, standard runners", amount: "unlimited", unit: "minutes", period: "month", source: "billing", quote: "Standard GitHub-hosted runners in public repositories" }, { metric: "Included compute, private repositories", scope: "account", resets: "Start of each billing cycle", note: "A standard Linux runner uses $0.006 a minute", amount: 12, unit: "USD", period: "month", source: "limits", quote: "GitHub Free 500 MB $12 USD 10 GB" }, { metric: "Artifact storage", scope: "account", note: "Shared with GitHub Packages", amount: 500, unit: "MB", period: "total", source: "limits", quote: "GitHub Free 500 MB $12 USD 10 GB" }, { metric: "Cache storage", scope: "repository", amount: 10, unit: "GB", period: "total", source: "limits", quote: "GitHub Free 500 MB $12 USD 10 GB" }, { metric: "Jobs at once", scope: "account", note: "Up to 5 of them on macOS", amount: 20, unit: "jobs", period: "total", source: "limits", quote: "Standard GitHub-hosted runner Free 20 5" }], card: { value: "not-required", source: "billing", quote: "If your account does not have a valid payment method on file, usage is blocked once you consume the included compute usage" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "depends", note: "Blocks without a payment method. Bills with one, up to your budget.", source: "billing", quote: "If your account does not have a valid payment method on file, usage is blocked once you consume the included compute usage" }, agent: { env: ["GITHUB_TOKEN"], docs: "https://docs.github.com/en/actions" }, sources: { limits: { title: "GitHub Actions limits", url: "https://docs.github.com/en/actions/reference/limits" }, billing: { title: "GitHub Actions billing", url: "https://docs.github.com/en/billing/concepts/product-billing/github-actions" } }, checkedAt: "2026-12-29" }, { id: "github-codespaces", name: "GitHub Codespaces", provider: "GitHub", summary: "A development machine in the cloud, opened from a repository.", categories: ["compute"], kind: "always-free", caveats: ["Organisations get no free amount."], keywords: ["cloud ide", "dev environment"], signupUrl: "https://github.com/codespaces", limits: [{ metric: "Compute", scope: "personal account", note: "A 2-core machine uses 2 core hours an hour, so 60 hours", amount: 120, unit: "core hours", period: "month", source: "billing", quote: "GitHub Free for personal accounts 15 GB-month 120 hrs" }, { metric: "Storage", scope: "personal account", note: "Averaged over the month.", amount: 15, unit: "GB", period: "month", source: "billing", quote: "GitHub Free for personal accounts 15 GB-month 120 hrs" }], card: { value: "not-required", source: "billing", quote: "If your account does not have a valid payment method on file, usage is blocked once you use up your quota" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "depends", note: "Blocks without a payment method. Bills with one, up to your budget.", source: "billing", quote: "If your account does not have a valid payment method on file, usage is blocked once you use up your quota" }, agent: { env: ["GITHUB_TOKEN"], docs: "https://docs.github.com/en/codespaces" }, sources: { billing: { title: "Codespaces billing", url: "https://docs.github.com/en/billing/concepts/product-billing/github-codespaces" } }, checkedAt: "2026-12-29" }, { id: "github-copilot-student", name: "GitHub Copilot for students", provider: "GitHub", summary: "Copilot at no cost for verified students, with unlimited code completions.", categories: ["ai-coding"], kind: "program", caveats: ["You need to verify as a student with GitHub Education.", "The Student Developer Pack adds partner offers, each with its own terms."], keywords: ["student", "education", "github student developer pack"], signupUrl: "https://github.com/education/students", limits: [{ metric: "Code completions", scope: "person", amount: "unlimited", unit: "completions", period: "month", source: "billing", quote: "Copilot Student includes unlimited code completions" }, { metric: "Chat and agent use (AI credits)", scope: "person", unpublished: !0, seeUrl: "https://github.com/settings/copilot", source: "billing", quote: "Copilot Free and Copilot Student both have an allowance of AI credits" }], card: { value: "unknown" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: [], docs: "https://docs.github.com/en/copilot/how-tos/copilot-on-github/set-up-copilot/enable-copilot/set-up-for-students" }, sources: { billing: { title: "Copilot billing for individuals", url: "https://docs.github.com/en/copilot/concepts/billing-and-usage/individuals/billing" } }, checkedAt: "2026-12-29" }, { id: "github-copilot-free", name: "GitHub Copilot Free", provider: "GitHub", summary: "AI code completion, chat and agent mode in your editor.", categories: ["ai-coding"], kind: "always-free", caveats: ["You cannot pick a model. Copilot chooses one for you.", "Only for people who do not get Copilot from an organisation."], keywords: ["code completion", "coding assistant", "vscode"], signupUrl: "https://github.com/copilot", limits: [{ metric: "Code completions", scope: "person", amount: 2e3, unit: "completions", period: "month", source: "plans", quote: "Limited to 2000 completions per month on Copilot Free" }, { metric: "Chat and agent use (AI credits)", scope: "person", note: "The size of the allowance is not stated", unpublished: !0, seeUrl: "https://github.com/settings/copilot", source: "plans", quote: "Copilot Free and Copilot Student both have an allowance of AI credits" }], card: { value: "not-required", source: "features", quote: "No credit card required. Verified students have access" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: [], docs: "https://docs.github.com/en/copilot/get-started/plans" }, sources: { plans: { title: "GitHub Copilot plans", url: "https://docs.github.com/en/copilot/get-started/plans" }, features: { title: "GitHub Copilot features", url: "https://github.com/features/copilot/plans" } }, checkedAt: "2026-12-29" }, { id: "github-copilot-maintainer", name: "GitHub Copilot Pro for maintainers and teachers", provider: "GitHub", summary: "Copilot Pro at no cost for verified teachers and maintainers of popular open source projects.", categories: ["ai-coding"], kind: "program", caveats: ['GitHub decides who qualifies. "Popular" is not defined.'], keywords: ["open source", "teacher", "education"], signupUrl: "https://docs.github.com/en/copilot/how-tos/copilot-on-github/set-up-copilot/enable-copilot/set-up-for-teachers-and-os-maintainers", limits: [{ metric: "Copilot Pro price", scope: "person", amount: 0, unit: "USD", period: "month", source: "plan", quote: "Get free access to Copilot Pro as a verified teacher or open-source maintainer" }], card: { value: "unknown" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: [], docs: "https://docs.github.com/en/copilot/how-tos/copilot-on-github/set-up-copilot/enable-copilot/set-up-for-teachers-and-os-maintainers" }, sources: { plan: { title: "Copilot Pro for teachers and maintainers", url: "https://docs.github.com/en/copilot/how-tos/copilot-on-github/set-up-copilot/enable-copilot/set-up-for-teachers-and-os-maintainers" } }, checkedAt: "2026-12-29" }, { id: "github-packages", name: "GitHub Packages and Container registry", provider: "GitHub", summary: "Host npm, Maven, NuGet, RubyGems and container packages.", categories: ["storage", "ci"], kind: "always-free", caveats: ["Container images are free for now. GitHub promises at least one month of notice before that changes."], keywords: ["docker", "registry", "npm", "containers"], signupUrl: "https://github.com/signup", limits: [{ metric: "Public packages", amount: "unlimited", unit: "packages", period: "total", source: "billing", quote: "GitHub Packages usage is free for public packages" }, { metric: "Private storage", scope: "account", note: "Shared with Actions artifacts", amount: 500, unit: "MB", period: "total", source: "billing", quote: "GitHub Free 500 MB 1 GB" }, { metric: "Private data transfer", scope: "account", amount: 1, unit: "GB", period: "month", source: "billing", quote: "GitHub Free 500 MB 1 GB" }], card: { value: "not-required", source: "billing", quote: "If your account does not have a valid payment method on file, usage is blocked once you use up your quota" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["GITHUB_TOKEN"], docs: "https://docs.github.com/en/packages" }, sources: { billing: { title: "GitHub Packages billing", url: "https://docs.github.com/en/billing/concepts/product-billing/github-packages" } }, checkedAt: "2026-12-29" }, { id: "github-pages", name: "GitHub Pages", provider: "GitHub", summary: "Host a static site from a repository.", categories: ["hosting"], kind: "always-free", caveats: [], keywords: ["static site", "blog", "docs"], signupUrl: "https://github.com/signup", limits: [{ metric: "Bandwidth", scope: "site", note: "A soft limit", amount: 100, unit: "GB", period: "month", source: "limits", quote: "soft bandwidth limit of 100 GB per month" }, { metric: "Site size", scope: "site", amount: 1, unit: "GB", period: "total", source: "limits", quote: "Published GitHub Pages sites may be no larger than 1 GB" }, { metric: "Builds", scope: "site", note: "Does not apply to your own Actions workflow", amount: 10, unit: "builds", period: "hour", source: "limits", quote: "soft limit of 10 builds per hour" }], card: { value: "unknown" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "restricted", note: "No online shops, SaaS, or sites mainly for sales.", source: "limits", quote: "not intended for or allowed to be used as a free web-hosting service to run your online business, e-commerce site" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: [], docs: "https://docs.github.com/en/pages" }, sources: { limits: { title: "GitHub Pages limits", url: "https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits" } }, checkedAt: "2026-12-29" }, { id: "gitlab-free", name: "GitLab.com Free", provider: "GitLab", summary: "Git hosting and CI/CD for up to 5 users per group.", categories: ["ci"], kind: "always-free", caveats: [], keywords: ["git", "ci", "pipelines"], signupUrl: "https://gitlab.com/users/sign_up", limits: [{ metric: "Compute", scope: "top-level group", amount: 400, unit: "minutes", period: "month", source: "pricing", quote: "400 compute minutes per top-level group per month" }, { metric: "Storage", scope: "project", amount: 10, unit: "GiB", period: "total", source: "pricing", quote: "10 GiB adjustable storage per project" }, { metric: "Users", scope: "top-level group", amount: 5, unit: "users", period: "total", source: "pricing", quote: "5 users per top-level group" }], card: { value: "not-required", source: "pricing", quote: "No credit card required" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["GITLAB_TOKEN"], docs: "https://docs.gitlab.com/" }, sources: { pricing: { title: "GitLab pricing", url: "https://about.gitlab.com/pricing/" } }, checkedAt: "2026-12-29" }, { id: "google-antigravity", name: "Google Antigravity: Individual plan", provider: "Google", summary: "Google's coding agent app, CLI and IDE extensions at $0, with the Gemini Helium and Hydrogen models and a weekly quota.", categories: ["ai-coding"], kind: "always-free", caveats: ["Limits follow the work done, so long agent runs use the quota faster.", "Google Workspace accounts are not covered by this plan."], keywords: ["coding agent", "ide", "gemini", "cli"], signupUrl: "https://antigravity.google/download", limits: [{ metric: "Agent usage", scope: "account", resets: "Weekly", note: "Google gives no number. See Settings > Usage, or /usage in the CLI.", unpublished: !0, source: "plans", quote: "Free and Google AI Plus Weekly rate limit Gemini Helium and Gemini Hydrogen" }], card: { value: "not-required", source: "pricing", quote: "Experience Antigravity without a subscription plan" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "stops", note: "Paid overages are not available on the free plan.", source: "plans", quote: "When overages are turned off, requests wait until baseline quota refreshes" }, agent: { env: [], docs: "https://antigravity.google/docs/plans" }, sources: { plans: { title: "Antigravity plans and quotas", url: "https://antigravity.google/docs/plans" }, pricing: { title: "Antigravity pricing", url: "https://antigravity.google/pricing" } }, checkedAt: "2026-12-29" }, { id: "google-ai-plan-cloud-credits", name: "Google Cloud credits in Google AI plans", provider: "Google", summary: "Google AI Pro and Ultra include monthly credits for Google Cloud, the Gemini API and Firebase. Plans that unlock Antigravity come with them too.", categories: ["cloud", "ai-text"], kind: "included-with-plan", expires: "Each monthly credit expires one year after it is granted", caveats: ["You have to claim the benefit in the Google Developer Program. It is not automatic.", "It cannot be shared with your family group.", "This is a separate thing from AI credits, which you buy to extend Antigravity and Gemini app usage."], keywords: ["antigravity", "google one", "gcp", "credit", "gemini", "ultra"], signupUrl: "https://developers.google.com/program/plans-and-pricing", limits: [{ metric: "Cloud credit", applies: "Google AI Pro", scope: "subscriber", resets: "Monthly, from the day you activated the benefit", amount: 10, unit: "USD", period: "month", source: "benefits", quote: "Google AI Pro: $10 USD per month in GenAI and Google Cloud developer credits" }, { metric: "Cloud credit", applies: "Google AI Ultra 5x", scope: "subscriber", resets: "Monthly, from the day you activated the benefit", amount: 40, unit: "USD", period: "month", source: "benefits", quote: "Google AI Ultra 5x: $40 USD per month in GenAI and Google Cloud developer credits" }, { metric: "Cloud credit", applies: "Google AI Ultra 20x", scope: "subscriber", resets: "Monthly, from the day you activated the benefit", amount: 100, unit: "USD", period: "month", source: "benefits", quote: "Google AI Ultra 20x: $100 USD per month in GenAI and Google Cloud developer credits" }], card: { value: "required", note: "You need the paid Google AI plan.", source: "pro", quote: "you must have an active Google AI Pro membership linked to your Google Developer profile" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: [], docs: "https://developers.google.com/profile/help/benefits?hl=en" }, sources: { benefits: { title: "Google Developer Program benefits", url: "https://developers.google.com/profile/help/benefits?hl=en" }, pro: { title: "Google AI Pro benefits", url: "https://support.google.com/googleone/answer/14534406?hl=en" } }, checkedAt: "2026-12-29" }, { id: "google-cloud-free-tier", name: "Google Cloud Free Tier", provider: "Google", summary: "Monthly free usage of Cloud Run, a small VM, Cloud Storage, BigQuery, Firestore, Pub/Sub and more, with no end date.", categories: ["cloud", "compute", "storage", "database"], kind: "always-free", caveats: [], keywords: ["gcp", "google cloud", "vm", "serverless", "cloud run", "bigquery"], signupUrl: "https://console.cloud.google.com/freetrial", limits: [{ metric: "Requests", applies: "Cloud Run", scope: "billing account", amount: 2e6, unit: "requests", period: "month", source: "free", quote: "2 million requests per month" }, { metric: "Memory", applies: "Cloud Run", scope: "billing account", amount: 36e4, unit: "GB-seconds", period: "month", source: "free", quote: "360,000 GB-seconds of memory, 180,000 vCPU-seconds of compute time" }, { metric: "CPU", applies: "Cloud Run", scope: "billing account", amount: 18e4, unit: "vCPU-seconds", period: "month", source: "free", quote: "360,000 GB-seconds of memory, 180,000 vCPU-seconds of compute time" }, { metric: "Invocations", applies: "Cloud Run functions", scope: "billing account", amount: 2e6, unit: "invocations", period: "month", source: "free", quote: "2 million invocations per month" }, { metric: "e2-micro virtual machine", applies: "Compute Engine", scope: "billing account", note: "Only in us-west1, us-central1 or us-east1", amount: 1, unit: "instance", period: "month", source: "free", quote: "1 non-preemptible e2-micro VM instance per month in one of the following US regions" }, { metric: "Standard disk", applies: "Compute Engine", scope: "billing account", note: "Averaged over the month.", amount: 30, unit: "GB", period: "month", source: "free", quote: "30 GB-months standard persistent disk" }, { metric: "Storage", applies: "Cloud Storage", scope: "billing account", note: "Averaged over the month.", amount: 5, unit: "GB", period: "month", source: "free", quote: "5 GB-months of regional storage (US regions only) per month" }, { metric: "Queries", applies: "BigQuery", scope: "billing account", amount: 1, unit: "TiB", period: "month", source: "free", quote: "1 TiB of querying per month" }, { metric: "Storage", applies: "BigQuery", scope: "billing account", amount: 10, unit: "GiB", period: "month", source: "free", quote: "10 GiB of storage per month" }, { metric: "Reads", applies: "Firestore", scope: "project", amount: 5e4, unit: "reads", period: "day", source: "free", quote: "50,000 reads, 20,000 writes, and 20,000 deletes per day per project" }, { metric: "Writes", applies: "Firestore", scope: "project", amount: 2e4, unit: "writes", period: "day", source: "free", quote: "50,000 reads, 20,000 writes, and 20,000 deletes per day per project" }, { metric: "Storage", applies: "Firestore", scope: "project", amount: 1, unit: "GiB", period: "total", source: "free", quote: "1 GiB of storage per project" }, { metric: "Messages", applies: "Pub/Sub", scope: "billing account", amount: 10, unit: "GiB", period: "month", source: "free", quote: "10 GiB of messages per month" }, { metric: "Build minutes", applies: "Cloud Build", scope: "billing account", amount: 2500, unit: "minutes", period: "month", source: "free", quote: "2,500 build-minutes per month" }, { metric: "Images analysed", applies: "Cloud Vision", scope: "billing account", amount: 1e3, unit: "units", period: "month", source: "free", quote: "1,000 units per month" }, { metric: "Log data", applies: "Cloud Logging", scope: "project", amount: 50, unit: "GiB", period: "month", source: "free", quote: "First 50 GiB of log data per project per month" }], card: { value: "required", note: "The billing account needs a payment method.", source: "free", quote: "A Google Cloud billing account is required to access the Google Cloud Free Tier" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "bills", note: "On the $300 trial, the credit pays first.", source: "free", quote: "If you have a Paid billing account and go beyond those limits, then you will be billed for the overage" }, agent: { env: [], docs: "https://docs.cloud.google.com/free/docs/free-cloud-features" }, sources: { free: { title: "Google Cloud free features", url: "https://docs.cloud.google.com/free/docs/free-cloud-features" } }, checkedAt: "2026-12-29" }, { id: "google-cloud-text-to-speech", name: "Google Cloud Text-to-Speech", provider: "Google", summary: "Free characters every month for WaveNet, Chirp 3 HD and Standard voices.", categories: ["text-to-speech"], kind: "always-free", caveats: ["The Gemini TTS models have no free allowance here. They are free in the Gemini API instead."], keywords: ["tts", "voice", "gcp", "speech", "audio"], signupUrl: "https://console.cloud.google.com/apis/library/texttospeech.googleapis.com", limits: [{ metric: "Characters", applies: "WaveNet voices", amount: 4e6, unit: "characters", period: "month", source: "pricing", quote: "WaveNet voices (sku:9D01-5995-B545) 0 to 4 million characters" }, { metric: "Characters", applies: "Chirp 3 HD voices", amount: 1e6, unit: "characters", period: "month", source: "pricing", quote: "Chirp 3: HD voices (sku:F977-2280-6F1B) 0 to 1 million characters" }, { metric: "Characters", applies: "Studio voices", amount: 1e6, unit: "characters", period: "month", source: "pricing", quote: "Studio voices (sku:84AB-48C0-F9C3) 0 to 1 million characters" }], card: { value: "required", source: "pricing", quote: "You must enable billing to use Text-to-Speech" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "bills", source: "pricing", quote: "will be automatically charged if your usage exceeds the number of free characters allowed per month" }, agent: { env: ["GOOGLE_APPLICATION_CREDENTIALS"], docs: "https://cloud.google.com/text-to-speech/docs" }, sources: { pricing: { title: "Text-to-Speech pricing", url: "https://cloud.google.com/text-to-speech/pricing" } }, checkedAt: "2026-12-29" }, { id: "google-cloud-free-trial", name: "Google Cloud: $300 free trial", provider: "Google", summary: "A $300 credit for new Google Cloud customers, to spend in 90 days on most products.", categories: ["cloud"], kind: "trial-credit", expires: "90 days after sign-up", caveats: ["The credit cannot pay for the Gemini API in AI Studio, for Antigravity, or for partner AI models.", { text: "It cannot pay for the Gemini platform (formerly Vertex AI) if you signed up on or after 16 November 2026.", source: "free", quote: "services if you sign up for a free trial or upgrade to a paid account on or after **November 16, 2026**" }, "Only for people who have never paid for Google Cloud, Maps Platform or Firebase."], keywords: ["gcp", "google cloud", "credit"], signupUrl: "https://console.cloud.google.com/freetrial", limits: [{ metric: "Welcome credit", scope: "customer", amount: 300, unit: "USD", period: "once", source: "free", quote: "$300 in free Welcome credit, which is valid for 90 days" }], card: { value: "required", source: "free", quote: "you must provide a credit card or other payment method" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "stops", note: "Unless you upgrade to a paid billing account.", source: "free", quote: "your Free Trial billing account will be closed and all of its associated projects and resources will be stopped" }, agent: { env: [], docs: "https://docs.cloud.google.com/free/docs/free-cloud-features" }, sources: { free: { title: "Google Cloud free features", url: "https://docs.cloud.google.com/free/docs/free-cloud-features" } }, checkedAt: "2026-12-29" }, { id: "google-colab", name: "Google Colab", provider: "Google", summary: "Free hosted notebooks, with some access to GPUs and TPUs. Limits change and are not published.", categories: ["gpu"], kind: "always-free", caveats: ["Not for file hosting, media serving, or running a web UI without the notebook.", "GPUs are heavily restricted on the free version."], keywords: ["jupyter", "notebook", "python", "machine learning", "t4"], signupUrl: "https://colab.research.google.com/", limits: [{ metric: "Runtime length, GPU type and total usage", note: "They vary with demand.", unpublished: !0, source: "faq", quote: "Colab does not publish these limits" }], card: { value: "unknown" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "stops", note: "Runtimes can end without warning.", source: "faq", quote: "may be terminated at any time without warning" }, agent: { env: [], docs: "https://research.google.com/colaboratory/faq.html" }, sources: { faq: { title: "Colab FAQ", url: "https://research.google.com/colaboratory/faq.html" } }, checkedAt: "2026-12-29" }, { id: "google-for-startups-cloud", name: "Google for Startups Cloud Program", provider: "Google", summary: "Google Cloud credits for startups, from $2,000 before funding up to $350,000.", categories: ["cloud"], kind: "program", caveats: ["You apply, and Google decides. Agencies, consultancies and personal projects are not accepted."], keywords: ["startup", "gcp", "credit"], signupUrl: "https://cloud.google.com/startup", limits: [{ metric: "Credits, funded startups", note: "The maximum, not the usual amount", amount: 35e4, unit: "USD", period: "once", source: "startup", quote: "Up to $350,000 in Cloud credits over two years" }, { metric: "Credits, Start tier", amount: 2e3, unit: "USD", period: "once", source: "startup", quote: "Start ($2k) tier is designed for startups founded in the past 2 years" }], card: { value: "unknown" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: [], docs: "https://cloud.google.com/startup" }, sources: { startup: { title: "Google for Startups Cloud Program", url: "https://cloud.google.com/startup" } }, checkedAt: "2026-12-29" }, { id: "grafana-cloud-free", name: "Grafana Cloud Free", provider: "Grafana Labs", summary: "Hosted metrics, logs, traces and dashboards.", categories: ["monitoring"], kind: "always-free", caveats: [], keywords: ["prometheus", "loki", "metrics", "logs", "dashboards", "opentelemetry"], signupUrl: "https://grafana.com/auth/sign-up/create-user", limits: [{ metric: "Metrics", amount: 1e4, unit: "active series", period: "month", source: "pricing", quote: "Limited to 10k active series per month" }, { metric: "Logs", amount: 50, unit: "GB", period: "month", source: "pricing", quote: "Limited to 50 GB ingested per month" }, { metric: "Dashboard users", amount: 3, unit: "users", period: "month", source: "pricing", quote: "Limited to 3 active users per month" }, { metric: "Synthetic API tests", amount: 1e5, unit: "runs", period: "month", source: "pricing", quote: "Limited to 100k API test executions" }, { metric: "Retention", amount: 14, unit: "days", period: "total", source: "pricing", quote: "14 days retention for metrics, logs, traces, profiles" }], card: { value: "not-required", source: "pricing", quote: "No credit card required" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["GRAFANA_CLOUD_API_KEY"], docs: "https://grafana.com/docs/grafana-cloud/" }, sources: { pricing: { title: "Grafana Cloud pricing", url: "https://grafana.com/pricing/" } }, checkedAt: "2026-12-29" }, { id: "groq", name: "Groq free plan", provider: "Groq", summary: "Very fast open models for text, speech to text and text to speech, through an OpenAI-compatible API.", categories: ["ai-text", "speech-to-text", "text-to-speech"], kind: "always-free", caveats: ["Groq calls its table a summary with possible exceptions. The exact limits for your organisation are on the limits page in your account."], keywords: ["llm", "fast inference", "whisper", "gpt-oss", "tts"], signupUrl: "https://console.groq.com/keys", limits: [{ metric: "Requests", applies: "openai/gpt-oss-120b", scope: "organization", amount: 10, unit: "requests", period: "minute", source: "limits", quote: "openai/gpt-oss-120b 10 100 8K 200K" }, { metric: "Requests", applies: "openai/gpt-oss-120b", scope: "organization", amount: 100, unit: "requests", period: "day", source: "limits", quote: "openai/gpt-oss-120b 10 100 8K 200K" }, { metric: "Tokens", applies: "openai/gpt-oss-120b", scope: "organization", amount: 8e3, unit: "tokens", period: "minute", source: "limits", quote: "openai/gpt-oss-120b 10 100 8K 200K" }, { metric: "Tokens", applies: "openai/gpt-oss-120b", scope: "organization", amount: 2e5, unit: "tokens", period: "day", source: "limits", quote: "openai/gpt-oss-120b 10 100 8K 200K" }, { metric: "Requests", applies: "qwen/qwen3.8-27b", scope: "organization", amount: 10, unit: "requests", period: "minute", source: "limits", quote: "qwen/qwen3.8-27b 10 100 8K 200K" }, { metric: "Requests", applies: "qwen/qwen3.8-27b", scope: "organization", amount: 100, unit: "requests", period: "day", source: "limits", quote: "qwen/qwen3.8-27b 10 100 8K 200K" }, { metric: "Tokens", applies: "qwen/qwen3.8-27b", scope: "organization", amount: 8e3, unit: "tokens", period: "minute", source: "limits", quote: "qwen/qwen3.8-27b 10 100 8K 200K" }, { metric: "Tokens", applies: "qwen/qwen3.8-27b", scope: "organization", amount: 2e5, unit: "tokens", period: "day", source: "limits", quote: "qwen/qwen3.8-27b 10 100 8K 200K" }, { metric: "Audio", applies: "whisper-large-v3-turbo", scope: "organization", amount: 7200, unit: "seconds of audio", period: "day", source: "limits", quote: "whisper-large-v3-turbo 10 100 - - 1.8K 7.2K" }, { metric: "Audio", applies: "whisper-large-v3-turbo", scope: "organization", amount: 1800, unit: "seconds of audio", period: "hour", source: "limits", quote: "whisper-large-v3-turbo 10 100 - - 1.8K 7.2K" }, { metric: "Requests", applies: "whisper-large-v3-turbo", scope: "organization", amount: 100, unit: "requests", period: "day", source: "limits", quote: "whisper-large-v3-turbo 10 100 - - 1.8K 7.2K" }, { metric: "Requests", applies: "canopylabs/orpheus-v1-english", scope: "organization", amount: 100, unit: "requests", period: "day", source: "limits", quote: "canopylabs/orpheus-v1-english 10 100 1.2K 3.6K" }, { metric: "Tokens", applies: "canopylabs/orpheus-v1-english", scope: "organization", amount: 3600, unit: "tokens", period: "day", source: "limits", quote: "canopylabs/orpheus-v1-english 10 100 1.2K 3.6K" }], card: { value: "not-required", source: "billing", quote: "To upgrade from the Free tier to the Developer tier, you'll need to provide a valid payment method" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "stops", source: "limits", quote: "When you exceed rate limits, our API returns a 429 Too Many Requests HTTP status code" }, agent: { env: ["GROQ_API_KEY"], docs: "https://console.groq.com/docs/quickstart", example: `curl https://api.groq.com/openai/v1/chat/completions \\
  -H "Authorization: Bearer $GROQ_API_KEY" -H "Content-Type: application/json" \\
  -d '{"model":"openai/gpt-oss-120b","messages":[{"role":"user","content":"Hello"}]}'` }, sources: { limits: { title: "Groq rate limits", url: "https://console.groq.com/docs/rate-limits" }, billing: { title: "Groq billing FAQ", url: "https://console.groq.com/docs/billing-faqs" } }, checkedAt: "2026-12-29" }, { id: "hugging-face-hub", name: "Hugging Face Hub", provider: "Hugging Face", summary: "Host models, datasets and static Spaces, with free public storage and 100 GB private.", categories: ["storage", "hosting"], kind: "always-free", caveats: [{ text: "Gradio and Docker Spaces now need a paid plan to create. Free accounts can still host up to 2 on ZeroGPU.", source: "spaces", quote: "Gradio and Docker Spaces run on compute and require a paid plan to create" }, "Inference Providers no longer include free credits for free users."], keywords: ["models", "datasets", "demo", "git lfs"], signupUrl: "https://huggingface.co/join", limits: [{ metric: "Private storage", scope: "user or organization", amount: 100, unit: "GB", period: "total", source: "storage", quote: "Free user or org Best-effort* 100GB" }, { metric: "Public storage", note: '"Best effort", so no fixed number', unpublished: !0, source: "storage", quote: "Free user or org Best-effort* 100GB" }, { metric: "Static Spaces price", amount: 0, unit: "USD", period: "month", source: "spaces", quote: "Static Spaces are free for everyone" }], card: { value: "unknown" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["HF_TOKEN"], docs: "https://huggingface.co/docs/hub" }, sources: { storage: { title: "Hub storage limits", url: "https://huggingface.co/docs/hub/storage-limits" }, spaces: { title: "Spaces overview", url: "https://huggingface.co/docs/hub/spaces-overview" } }, checkedAt: "2026-12-29" }, { id: "hugging-face-pro-credits", name: "Hugging Face PRO compute credits", provider: "Hugging Face", summary: "PRO includes $2 a month to spend on inference, Spaces hardware and jobs.", categories: ["ai-text", "gpu"], kind: "included-with-plan", caveats: [], keywords: ["inference"], signupUrl: "https://huggingface.co/subscribe/pro", limits: [{ metric: "Compute credits", scope: "account", amount: 2, unit: "USD", period: "month", source: "inference", quote: "PRO Users $2.00 All Hugging Face compute services" }, { metric: "ZeroGPU time", scope: "account", amount: 40, unit: "minutes", period: "day", source: "zerogpu", quote: "PRO account 40 minutes" }], card: { value: "required", note: "PRO costs $9 a month.", source: "pricing", quote: "PRO Account Boost your personal HF experience $9 /month" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["HF_TOKEN"], docs: "https://huggingface.co/docs/inference-providers" }, sources: { inference: { title: "Inference Providers pricing", url: "https://huggingface.co/docs/inference-providers/pricing" }, zerogpu: { title: "ZeroGPU docs", url: "https://huggingface.co/docs/hub/spaces-zerogpu" }, pricing: { title: "Hugging Face pricing", url: "https://huggingface.co/pricing" } }, checkedAt: "2026-12-29" }, { id: "hugging-face-zerogpu", name: "Hugging Face ZeroGPU", provider: "Hugging Face", summary: "Free GPU time for AI demos on Spaces, including image, video and audio models.", categories: ["gpu", "ai-image"], kind: "always-free", caveats: [], keywords: ["gradio", "demo", "image generation", "flux"], signupUrl: "https://huggingface.co/join", limits: [{ metric: "GPU time with a free account", scope: "account", resets: "24 hours after your first use", amount: 5, unit: "minutes", period: "day", source: "zerogpu", quote: "Free account 5 minutes" }, { metric: "GPU time without an account", amount: 2, unit: "minutes", period: "day", source: "zerogpu", quote: "Unauthenticated 2 minutes" }, { metric: "ZeroGPU Spaces you can host", scope: "account", note: "Verified email and an account older than 30 days", amount: 2, unit: "Spaces", period: "total", source: "zerogpu", quote: "can host up to 2 ZeroGPU Spaces for free" }], card: { value: "not-required", note: "A little time is free even without an account.", source: "zerogpu", quote: "Unauthenticated 2 minutes" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["HF_TOKEN"], docs: "https://huggingface.co/docs/hub/spaces-zerogpu" }, sources: { zerogpu: { title: "ZeroGPU docs", url: "https://huggingface.co/docs/hub/spaces-zerogpu" } }, checkedAt: "2026-12-29" }, { id: "jina-ai", name: "Jina AI free key", provider: "Jina AI", summary: "One key for embeddings, reranking, web search and page reading, with 10 million free tokens.", categories: ["embeddings", "web-search"], kind: "always-free", caveats: ["A person must create the key. Jina gives no free tokens to keys made by a bot, script or AI agent.", "Some models have a non-commercial licence if you run them yourself."], keywords: ["rag", "reader", "scrape", "rerank", "vectors"], signupUrl: "https://jina.ai/api-key/", limits: [{ metric: "Tokens", scope: "key", amount: 1e7, unit: "tokens", period: "once", source: "key", quote: "Create a free API key with 10M free tokens" }, { metric: "Requests", applies: "Embeddings", scope: "key", amount: 100, unit: "requests", period: "minute", source: "limits", quote: "Free 100 RPM / 100,000 TPM" }, { metric: "Tokens", applies: "Embeddings", scope: "key", amount: 1e5, unit: "tokens", period: "minute", source: "limits", quote: "Free 100 RPM / 100,000 TPM" }], card: { value: "unknown" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["JINA_API_KEY"], docs: "https://docs.jina.ai/" }, sources: { key: { title: "Jina API key", url: "https://jina.ai/api-key/" }, limits: { title: "Jina embeddings", url: "https://jina.ai/embeddings/" } }, checkedAt: "2026-12-29" }, { id: "kilo-gateway-free", name: "Kilo Gateway free models", provider: "Kilo", summary: "Free models chosen for you by the ID kilo-auto/free, with no credits needed.", categories: ["ai-text", "ai-coding"], kind: "always-free", caveats: [], keywords: ["llm", "router", "coding agent"], signupUrl: "https://app.kilo.ai/", limits: [{ metric: "Requests", scope: "account, or IP address when signed out", unpublished: !0, source: "usage", quote: "Free models share a request allowance" }], card: { value: "not-required", source: "models", quote: "Free with limited capability. No credits required" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "varies", note: "Do not send personal or private data.", source: "models", quote: "Auto Free may route your requests to providers that log prompts and outputs and use them to improve their services" }, atLimit: { value: "stops", source: "usage", quote: "When you exhaust it, the gateway returns HTTP 429" }, agent: { env: ["KILO_API_KEY"], docs: "https://kilo.ai/docs/gateway" }, sources: { models: { title: "Kilo models and providers", url: "https://kilo.ai/docs/gateway/models-and-providers" }, usage: { title: "Kilo usage and billing", url: "https://kilo.ai/docs/gateway/usage-and-billing" } }, checkedAt: "2026-12-29" }, { id: "mailgun-free", name: "Mailgun Free", provider: "Sinch Mailgun", summary: "Email API and SMTP relay.", categories: ["email"], kind: "always-free", caveats: [], keywords: ["smtp", "transactional email"], signupUrl: "https://signup.mailgun.com/new/signup", limits: [{ metric: "Emails", amount: 100, unit: "emails", period: "day", source: "pricing", quote: "100 emails per day" }, { metric: "Sending domains", amount: 1, unit: "domain", period: "total", source: "pricing", quote: "1 custom sending domain" }, { metric: "Log retention", amount: 1, unit: "day", period: "total", source: "pricing", quote: "1 day log retention" }], card: { value: "unknown" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["MAILGUN_API_KEY"], docs: "https://documentation.mailgun.com/" }, sources: { pricing: { title: "Mailgun pricing", url: "https://www.mailgun.com/pricing/" } }, checkedAt: "2026-12-29" }, { id: "microsoft-for-startups", name: "Microsoft for Startups", provider: "Microsoft", summary: "Azure credits for startups, up to $150,000.", categories: ["cloud"], kind: "program", caveats: ["You apply, and the credit unlocks in steps."], keywords: ["startup", "azure", "credit"], signupUrl: "https://www.microsoft.com/en-us/startups", limits: [{ metric: "Credits, maximum", note: "The maximum, not the usual amount", amount: 15e4, unit: "USD", period: "once", source: "startups", quote: "up to $150K USD in Startup credits" }], card: { value: "unknown" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: [], docs: "https://www.microsoft.com/en-us/startups" }, sources: { startups: { title: "Microsoft for Startups", url: "https://www.microsoft.com/en-us/startups" } }, checkedAt: "2026-12-29" }, { id: "mistral-free-mode", name: "Mistral Free mode (Vibe)", provider: "Mistral AI", summary: "Mistral's chat and coding agent, Vibe, with limited use at no cost. The API is not included.", categories: ["ai-coding", "ai-text"], kind: "always-free", notice: { text: "Free mode no longer includes API usage. The API needs a paid plan or prepaid credits.", source: "plans", quote: "Free mode includes only Vibe usage" }, caveats: [], keywords: ["le chat", "coding agent", "cli", "mistral"], signupUrl: "https://chat.mistral.ai/", limits: [{ metric: "Messages, web searches and coding sessions", unpublished: !0, source: "pricing", quote: "Limited messages and web searches" }], card: { value: "unknown" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: [], docs: "https://docs.mistral.ai/getting-started/quickstarts/vibe-code" }, sources: { pricing: { title: "Mistral pricing", url: "https://mistral.ai/pricing/" }, plans: { title: "Mistral subscriptions", url: "https://docs.mistral.ai/admin/billing-usage/subscriptions" } }, checkedAt: "2026-12-29" }, { id: "modal-starter", name: "Modal Starter", provider: "Modal", summary: "$30 of serverless compute a month, GPUs included.", categories: ["gpu", "compute"], kind: "always-free", caveats: [], keywords: ["gpu", "python", "inference", "training", "serverless"], signupUrl: "https://modal.com/signup", limits: [{ metric: "Compute credit", scope: "workspace", amount: 30, unit: "USD", period: "month", source: "pricing", quote: "$0 + $30/m compute credits" }, { metric: "Volume storage", amount: 1, unit: "TiB", period: "month", source: "pricing", quote: "includes 1 TiB / mo free" }], card: { value: "required", source: "billing", quote: "you must have a payment method on file in order to use Modal" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "bills", note: "You can set a workspace budget.", source: "pricing", quote: "usage on the Starter and Team plans is pay-as-you-go" }, agent: { env: ["MODAL_TOKEN_ID", "MODAL_TOKEN_SECRET"], docs: "https://modal.com/docs", example: "pip install modal && modal setup" }, sources: { pricing: { title: "Modal pricing", url: "https://modal.com/pricing" }, billing: { title: "Modal billing", url: "https://modal.com/docs/guide/billing" } }, checkedAt: "2026-12-29" }, { id: "mongodb-atlas-free", name: "MongoDB Atlas Free (M0)", provider: "MongoDB", summary: "A shared MongoDB cluster that stays free.", categories: ["database"], kind: "always-free", caveats: [{ text: "Atlas pauses a free cluster after 30 days without connections.", source: "limits", quote: "Atlas automatically pauses Free clusters after 30 days of inactivity" }, "No backups on the free tier."], keywords: ["nosql", "document database"], signupUrl: "https://www.mongodb.com/cloud/atlas/register", limits: [{ metric: "Storage", amount: 512, unit: "MB", period: "total", source: "pricing", quote: "Atlas's free tier includes 512 MB of storage, 32MB of sort memory, and up to 100 operations per second" }, { metric: "Operations", amount: 100, unit: "operations", period: "second", source: "pricing", quote: "Atlas's free tier includes 512 MB of storage, 32MB of sort memory, and up to 100 operations per second" }, { metric: "Clusters", scope: "project", amount: 1, unit: "cluster", period: "total", source: "limits", quote: "You can deploy only one Free cluster per project" }], card: { value: "unknown" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["MONGODB_URI"], docs: "https://www.mongodb.com/docs/atlas/" }, sources: { pricing: { title: "MongoDB pricing", url: "https://www.mongodb.com/pricing" }, limits: { title: "Atlas Free cluster limits", url: "https://www.mongodb.com/docs/atlas/reference/free-shared-limitations/" } }, checkedAt: "2026-12-29" }, { id: "neon-free", name: "Neon Free", provider: "Neon", summary: "Serverless Postgres with branching. It scales to zero when idle.", categories: ["database", "auth"], kind: "always-free", caveats: [{ text: "Compute sleeps after 5 minutes without use.", source: "plans", quote: "After 5 min | After 5 min, can be disabled" }], keywords: ["postgres", "sql", "serverless", "pgvector"], signupUrl: "https://console.neon.tech/signup", limits: [{ metric: "Compute", scope: "project", amount: 100, unit: "CU-hours", period: "month", source: "plans", quote: "100 CU-hours/project" }, { metric: "Storage", scope: "project", note: "Up to 20 GB across the account", amount: 1, unit: "GB", period: "total", source: "plans", quote: "1 GB/project, 20 GB account total" }, { metric: "Projects", amount: 100, unit: "projects", period: "total", source: "plans", quote: "Free: 100 projects" }, { metric: "Branches", scope: "project", amount: 10, unit: "branches", period: "total", source: "plans", quote: "Free: 10 branches/project" }, { metric: "Network transfer", scope: "project", amount: 5, unit: "GB", period: "month", source: "plans", quote: "5 GB per project included" }, { metric: "Neon Auth users", scope: "project", amount: 6e4, unit: "users", period: "month", source: "plans", quote: "Up to 60k MAU/project" }, { metric: "Autoscaling size", amount: 2, unit: "CU", period: "total", source: "plans", quote: "Up to 2 CU (8 GB RAM)" }], card: { value: "not-required", source: "pricing", quote: "The Free plan is permanent, not a trial, and doesn't require a credit card" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "stops", note: "Going over the storage limit blocks writes. Your data is kept.", source: "pricing", quote: "that project's compute is suspended until the next billing period" }, agent: { env: ["DATABASE_URL", "NEON_API_KEY"], docs: "https://neon.com/docs" }, sources: { plans: { title: "Neon plans", url: "https://neon.com/docs/introduction/plans" }, pricing: { title: "Neon pricing", url: "https://neon.com/pricing" } }, checkedAt: "2026-12-29" }, { id: "netlify-free", name: "Netlify Free", provider: "Netlify", summary: "Host sites and functions, with forms, a database, file storage and AI models, all paid from 300 credits a month.", categories: ["hosting", "compute"], kind: "always-free", caveats: [{ text: "Accounts made before 4 September 2025 may still be on an older plan with different limits.", source: "credits", quote: "Starting on September 4, 2025, all new Netlify accounts will use the new credit-based pricing plans" }, "The deploy and bandwidth figures are our own division of 300 credits by Netlify's rate."], keywords: ["static site", "jamstack", "forms", "frontend"], signupUrl: "https://app.netlify.com/signup", limits: [{ metric: "Credits, shared by everything", scope: "team", amount: 300, unit: "credits", period: "month", source: "credits", quote: "300 credits/month" }, { metric: "Production deploys (15 credits each)", note: "If you spend every credit on deploys", amount: 20, unit: "deploys", period: "month", source: "credits", quote: "15 credits each" }, { metric: "Bandwidth (20 credits per GB)", note: "If you spend every credit on bandwidth", amount: 15, unit: "GB", period: "month", source: "credits", quote: "20 credits per GB" }, { metric: "Deploy previews", amount: "unlimited", unit: "deploys", period: "month", source: "credits", quote: "Deploy Previews or branch deploys 0 credits" }, { metric: "Form submissions", amount: "unlimited", unit: "submissions", period: "month", source: "credits", quote: "Netlify Forms submissions Free for all credit plans" }], card: { value: "unknown" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "stops", note: "A hard limit. You cannot buy more on the Free plan.", source: "credits", quote: "Hard limit Option to purchase more credits" }, agent: { env: ["NETLIFY_AUTH_TOKEN"], docs: "https://docs.netlify.com/", example: "npx netlify deploy --prod" }, sources: { credits: { title: "How Netlify credits work", url: "https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/" } }, checkedAt: "2026-12-29" }, { id: "nvidia-nim", name: "NVIDIA NIM API", provider: "NVIDIA", summary: "Free prototyping access to models hosted by NVIDIA, through the free NVIDIA Developer Program.", categories: ["ai-text", "ai-image", "embeddings"], kind: "always-free", caveats: [], keywords: ["llm", "nemotron", "llama", "gpu"], signupUrl: "https://build.nvidia.com/", limits: [{ metric: "Requests", note: "The FAQ gives no rate limit", unpublished: !0, seeUrl: "https://build.nvidia.com/", source: "faq", quote: "have free access to NIM API endpoints for prototyping" }], card: { value: "unknown" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "not-allowed", note: "No production use.", source: "faq", quote: "is for prototyping, research, development and testing purposes only" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["NVIDIA_API_KEY"], docs: "https://docs.api.nvidia.com/" }, sources: { faq: { title: "NVIDIA NIM FAQ", url: "https://docs.api.nvidia.com/nim/docs/product" } }, checkedAt: "2026-12-29" }, { id: "opencode-free-models", name: "OpenCode free models", provider: "OpenCode", summary: "Free coding models inside the OpenCode agent, such as DeepSeek V4.1 Flash and MiMo.", categories: ["ai-coding"], kind: "always-free", caveats: ["The free chat models only work inside OpenCode, not from other apps.", "Each model is free for a limited time."], keywords: ["coding agent", "deepseek", "cli", "terminal"], signupUrl: "https://opencode.ai/", limits: [{ metric: "Price of the free models", applies: "Models marked Free", amount: 0, unit: "USD", period: "total", source: "zen", quote: "DeepSeek V4.1 Flash 1214 Free | Free | Free | Free" }, { metric: "Requests", unpublished: !0, source: "zen", quote: "DeepSeek V4.1 Flash 1214 Free is free on OpenCode for a limited time" }], card: { value: "unknown" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "varies", note: "Differs per model. Some have zero retention.", source: "zen", quote: "The team is using this time to collect feedback and improve the model" }, atLimit: { value: "unknown" }, agent: { env: ["OPENCODE_API_KEY"], docs: "https://opencode.ai/docs/zen/" }, sources: { zen: { title: "OpenCode Zen", url: "https://opencode.ai/docs/zen/" } }, checkedAt: "2026-12-29" }, { id: "openrouter-free-models", name: "OpenRouter free models", provider: "OpenRouter", summary: "More than 25 free models behind one OpenAI-compatible API. Use model IDs that end in :free.", categories: ["ai-text"], kind: "always-free", caveats: ["Failed attempts count towards the daily cap.", "A fallback to a paid model is billed."], keywords: ["llm", "deepseek", "qwen", "llama", "router"], signupUrl: "https://openrouter.ai/sign-up", limits: [{ metric: "Requests", scope: "account", amount: 20, unit: "requests", period: "minute", source: "pricing", quote: "Free models are capped at 20 requests per minute and 50 per day, rising to 1,000 per day once your account has bought at least $10 of credits" }, { metric: "Requests", scope: "account", resets: "Each UTC day", amount: 50, unit: "requests", period: "day", source: "pricing", quote: "Free models are capped at 20 requests per minute and 50 per day, rising to 1,000 per day once your account has bought at least $10 of credits" }, { metric: "Requests after buying $10 of credits", scope: "account", amount: 1e3, unit: "requests", period: "day", source: "pricing", quote: "Free models are capped at 20 requests per minute and 50 per day, rising to 1,000 per day once your account has bought at least $10 of credits" }], card: { value: "not-required", source: "free", quote: "You don't need to buy credits to use free models" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "varies", note: "Depends on the provider behind each model. There is a setting for free models.", source: "data", quote: "you can set whether you would like to allow routing to providers that may train on your data" }, atLimit: { value: "stops", source: "pricing", quote: "Free models are capped at 20 requests per minute and 50 per day, rising to 1,000 per day once your account has bought at least $10 of credits" }, agent: { env: ["OPENROUTER_API_KEY"], docs: "https://openrouter.ai/docs/quickstart", example: `curl https://openrouter.ai/api/v1/chat/completions \\
  -H "Authorization: Bearer $OPENROUTER_API_KEY" -H "Content-Type: application/json" \\
  -d '{"model":"openrouter/free","messages":[{"role":"user","content":"Hello"}]}'` }, sources: { pricing: { title: "OpenRouter pricing", url: "https://openrouter.ai/pricing" }, free: { title: "Free model variants", url: "https://openrouter.ai/docs/guides/routing/model-variants/free" }, data: { title: "Provider logging", url: "https://openrouter.ai/docs/guides/privacy/provider-logging" } }, checkedAt: "2026-12-29" }, { id: "oracle-free-trial", name: "Oracle Cloud $300 trial", provider: "Oracle", summary: "$300 to try any Oracle Cloud service for 30 days.", categories: ["cloud"], kind: "trial-credit", expires: "30 days", caveats: [], keywords: ["oci", "credit"], signupUrl: "https://signup.oraclecloud.com/", limits: [{ metric: "Credit", amount: 300, unit: "USD", period: "once", source: "tier", quote: "provides you with $300 of cloud credits that are valid for up to 30 days" }], card: { value: "required", note: "Used to check who you are. Not charged unless you upgrade.", source: "tier", quote: "most users need a mobile phone number and a credit card to create an account" }, phone: { value: "required", source: "tier", quote: "most users need a mobile phone number and a credit card to create an account" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "stops", note: "Always Free resources keep running.", source: "tier", quote: "Paid resources that were provisioned with your credits during your free trial are reclaimed by Oracle unless you upgrade your account" }, agent: { env: [], docs: "https://docs.oracle.com/iaas/" }, sources: { tier: { title: "Oracle Cloud Free Tier", url: "https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier.htm" } }, checkedAt: "2026-12-29" }, { id: "oracle-always-free", name: "Oracle Cloud Always Free", provider: "Oracle", summary: "Virtual machines, disks and databases that stay free, including an Arm server with 12 GB of memory.", categories: ["cloud", "compute", "database", "storage"], kind: "always-free", caveats: [{ text: "The Arm allowance is 2 OCPUs and 12 GB. Older guides say 4 and 24.", source: "free", quote: "first 1,500 OCPU hours and 9,000 GB hours per month for free" }, { text: "Oracle may take back virtual machines that sit idle for 7 days.", source: "free", quote: "as idle if, during a 7-day period, the following are true" }, "You can create these only in your home region."], keywords: ["oci", "vm", "vps", "arm", "server"], signupUrl: "https://signup.oraclecloud.com/", limits: [{ metric: "Arm compute (Ampere A1)", scope: "tenancy", note: "Equals 2 OCPUs running all month", amount: 1500, unit: "OCPU hours", period: "month", source: "free", quote: "first 1,500 OCPU hours and 9,000 GB hours per month for free" }, { metric: "Arm memory", scope: "tenancy", note: "Equals 12 GB running all month", amount: 9e3, unit: "GB hours", period: "month", source: "free", quote: "first 1,500 OCPU hours and 9,000 GB hours per month for free" }, { metric: "AMD micro VMs", amount: 2, unit: "instances", period: "total", source: "free", quote: "up to two Always Free VM instances using the VM.Standard.E2.1.Micro shape" }, { metric: "Block storage", amount: 200, unit: "GB", period: "total", source: "free", quote: "200 GB total of combined boot volume and block volume" }, { metric: "Object storage", amount: 20, unit: "GB", period: "total", source: "free", quote: "20 GB of combined Standard tier, Infrequent Access tier, and Archive tier data" }, { metric: "Autonomous databases", note: "20 GB each", amount: 2, unit: "databases", period: "total", source: "free", quote: "All tenancies get two Always Free Oracle Autonomous AI Databases" }], card: { value: "required", note: "Used to check who you are. Not charged unless you upgrade.", source: "tier", quote: "most users need a mobile phone number and a credit card to create an account" }, phone: { value: "required", source: "tier", quote: "most users need a mobile phone number and a credit card to create an account" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: [], docs: "https://docs.oracle.com/iaas/" }, sources: { free: { title: "Oracle Always Free resources", url: "https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm" }, tier: { title: "Oracle Cloud Free Tier", url: "https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier.htm" } }, checkedAt: "2026-12-29" }, { id: "ovhcloud-ai-endpoints", name: "OVHcloud AI Endpoints", provider: "OVHcloud", summary: "A few free models hosted in Europe, for text and text to speech. You can call them without an account.", categories: ["ai-text", "text-to-speech"], kind: "always-free", caveats: ["Most models in the catalogue are paid. Only those marked Free cost nothing."], keywords: ["llm", "tts", "europe", "no signup", "anonymous"], signupUrl: "https://www.ovhcloud.com/en/public-cloud/ai-endpoints/", limits: [{ metric: "Requests without a key", scope: "IP address and model", amount: 2, unit: "requests", period: "minute", source: "docs", quote: "Anonymous : 2 requests per minute, per IP and per model" }, { metric: "Requests with a key", scope: "project and model", amount: 400, unit: "requests", period: "minute", source: "docs", quote: "Authenticated with an API access key : 400 requests per minute" }, { metric: "Token price", applies: "Olala-v1.0-mini-7A1B", amount: 0, unit: "EUR", period: "total", source: "catalogue", quote: "Olala-v1.0-mini-7A1B Function Calling Reasoning Streaming Structured Output Free" }, { metric: "Price", applies: "nvr-tts-en-us (English speech)", note: "Spanish, Italian and German voices are free too", amount: 0, unit: "EUR", period: "total", source: "catalogue", quote: "nvr-tts-en-us Free" }], card: { value: "not-required", note: "You can call it with no account at all.", source: "docs", quote: "Anonymous : 2 requests per minute, per IP and per model" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "throttles", source: "docs", quote: "If you exceed this limit, a 429 error code will be returned" }, agent: { env: ["OVH_AI_ENDPOINTS_ACCESS_TOKEN"], docs: "https://help.ovhcloud.com/csm/en-public-cloud-ai-endpoints-getting-started" }, sources: { docs: { title: "AI Endpoints getting started", url: "https://help.ovhcloud.com/csm/en-public-cloud-ai-endpoints-getting-started" }, catalogue: { title: "AI Endpoints catalogue", url: "https://www.ovhcloud.com/en/public-cloud/ai-endpoints/catalog/" } }, checkedAt: "2026-12-29" }, { id: "pinecone-starter", name: "Pinecone Starter", provider: "Pinecone", summary: "Managed vector database with embedding and reranking built in.", categories: ["vector-database", "embeddings"], kind: "always-free", caveats: [], keywords: ["rag", "semantic search", "rerank"], signupUrl: "https://app.pinecone.io/", limits: [{ metric: "Storage", amount: 2, unit: "GB", period: "total", source: "pricing", quote: "Storage | Up to 2 GB" }, { metric: "Write units", amount: 2e6, unit: "units", period: "month", source: "pricing", quote: "Write Units | Up to 2M/mo" }, { metric: "Read units", amount: 1e6, unit: "units", period: "month", source: "pricing", quote: "Read Units | Up to 1M/mo" }, { metric: "Embedding tokens", scope: "model", note: "Doubled to 10M until 31 December 2026", amount: 5e6, unit: "tokens", period: "month", source: "pricing", quote: "5M tokens/mo incl." }, { metric: "Rerank requests", applies: "bge-reranker-v2-m3", amount: 500, unit: "requests", period: "month", source: "pricing", quote: "500 requests/mo incl." }], card: { value: "unknown" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["PINECONE_API_KEY"], docs: "https://docs.pinecone.io/" }, sources: { pricing: { title: "Pinecone pricing", url: "https://www.pinecone.io/pricing/" } }, checkedAt: "2026-12-29" }, { id: "posthog-free", name: "PostHog free tier", provider: "PostHog", summary: "Product analytics, session replay, feature flags, error tracking and AI observability.", categories: ["monitoring"], kind: "always-free", caveats: [{ text: "Without a card you get 1 project and 1 year of data.", source: "pricing", quote: "1 project. 1 year data retention" }, "All projects in an organisation share the allowance."], keywords: ["analytics", "feature flags", "heatmap", "llm observability"], signupUrl: "https://us.posthog.com/signup", limits: [{ metric: "Analytics events", amount: 1e6, unit: "events", period: "month", source: "pricing", quote: "Product analytics 1,000,000 events" }, { metric: "Session replays", amount: 5e3, unit: "recordings", period: "month", source: "pricing", quote: "Session replay 5,000 recordings" }, { metric: "Feature flag requests", amount: 1e6, unit: "requests", period: "month", source: "pricing", quote: "Feature flags & Experiments 1,000,000 requests" }, { metric: "Exceptions", amount: 1e5, unit: "exceptions", period: "month", source: "pricing", quote: "Error tracking 100,000 exceptions" }, { metric: "AI observability events", amount: 1e5, unit: "events", period: "month", source: "pricing", quote: "AI Observability 100,000 events" }, { metric: "Survey responses", amount: 1500, unit: "responses", period: "month", source: "pricing", quote: "Surveys 1,500 survey responses" }, { metric: "Logs", amount: 10, unit: "GB", period: "month", source: "pricing", quote: "Logs 10 GB" }], card: { value: "not-required", source: "pricing", quote: "No credit card required. Generous monthly usage limits on every product" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["POSTHOG_API_KEY"], docs: "https://posthog.com/docs" }, sources: { pricing: { title: "PostHog pricing", url: "https://posthog.com/pricing" } }, checkedAt: "2026-12-29" }, { id: "postmark-developer", name: "Postmark Developer plan", provider: "ActiveCampaign Postmark", summary: "100 test emails a month that never expire.", categories: ["email"], kind: "always-free", caveats: [], keywords: ["smtp", "transactional email"], signupUrl: "https://account.postmarkapp.com/sign_up", limits: [{ metric: "Emails", amount: 100, unit: "emails", period: "month", source: "pricing", quote: "which includes 100 emails every month" }], card: { value: "not-required", source: "pricing", quote: "Try Postmark Free No Credit Card Required" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["POSTMARK_SERVER_TOKEN"], docs: "https://postmarkapp.com/developer" }, sources: { pricing: { title: "Postmark pricing", url: "https://postmarkapp.com/pricing" } }, checkedAt: "2026-12-29" }, { id: "qdrant-cloud-free", name: "Qdrant Cloud free cluster", provider: "Qdrant", summary: "A small managed vector database cluster.", categories: ["vector-database"], kind: "always-free", caveats: [{ text: "Unused clusters are suspended after 1 week and deleted after 4 weeks.", source: "cluster", quote: "free tier clusters are automatically suspended after 1 week, and deleted after 4 weeks of inactivity" }], keywords: ["rag", "embeddings", "semantic search"], signupUrl: "https://cloud.qdrant.io/", limits: [{ metric: "Memory", amount: 1, unit: "GB", period: "total", source: "pricing", quote: "Single Node: 0.5 vCPU / 1 GB RAM / 4 GB disk" }, { metric: "Disk", amount: 4, unit: "GB", period: "total", source: "pricing", quote: "Single Node: 0.5 vCPU / 1 GB RAM / 4 GB disk" }, { metric: "CPU", amount: 0.5, unit: "vCPU", period: "total", source: "pricing", quote: "Single Node: 0.5 vCPU / 1 GB RAM / 4 GB disk" }], card: { value: "required", source: "cluster", quote: "Add a credit card on the Billing Details screen to create a free cluster. You will not be charged" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["QDRANT_URL", "QDRANT_API_KEY"], docs: "https://qdrant.tech/documentation/" }, sources: { pricing: { title: "Qdrant pricing", url: "https://qdrant.tech/pricing/" }, cluster: { title: "Create a Qdrant cluster", url: "https://qdrant.tech/documentation/cloud/create-cluster/" } }, checkedAt: "2026-12-29" }, { id: "railway-free", name: "Railway Free", provider: "Railway", summary: "$5 of usage a month for small apps and databases that can sleep when idle.", categories: ["hosting", "compute", "database"], kind: "always-free", caveats: [{ text: "New accounts also get a one-time $5 trial for 30 days with higher limits.", source: "plan", quote: "New accounts start with a 30-day trial that has higher limits and a one-time $5 grant" }, { text: "Services sleep after 5 to 10 minutes without outbound traffic.", source: "plan", quote: "A service sleeps after 5 to 10 minutes without outbound traffic" }], keywords: ["docker", "postgres", "redis", "backend"], signupUrl: "https://railway.com/", limits: [{ metric: "Usage", resets: "Each billing cycle, no rollover", amount: 5, unit: "USD", period: "month", source: "plan", quote: "includes $5 of resource usage each month" }, { metric: "Services", amount: 3, unit: "services", period: "total", source: "plan", quote: "1 project with up to 3 services, each up to 1 vCPU and 0.5 GB RAM" }, { metric: "Memory", scope: "service", amount: 0.5, unit: "GB", period: "total", source: "plan", quote: "1 project with up to 3 services, each up to 1 vCPU and 0.5 GB RAM" }, { metric: "Volume", amount: 0.5, unit: "GB", period: "total", source: "plan", quote: "1 volume (0.5 GB) and 1 bucket (10 GB)" }], card: { value: "not-required", source: "plan", quote: "There is no subscription fee and no credit card" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "stops", source: "plan", quote: "When the $5 runs out, your services stop until the next billing cycle or until you upgrade" }, agent: { env: ["RAILWAY_TOKEN"], docs: "https://docs.railway.com/" }, sources: { plan: { title: "Railway free plan", url: "https://docs.railway.com/pricing/free-plan" } }, checkedAt: "2026-12-29" }, { id: "render-free", name: "Render free instances", provider: "Render", summary: "Free web services, a small Postgres for 30 days, a Redis-compatible store and static sites.", categories: ["hosting", "compute", "database"], kind: "always-free", caveats: ["Render says not to use free instances for production.", "Outbound mail ports are blocked."], keywords: ["docker", "node", "python", "postgres", "backend"], signupUrl: "https://dashboard.render.com/register", limits: [{ metric: "Instance hours", scope: "workspace", resets: "Start of the month", amount: 750, unit: "hours", period: "month", source: "free", quote: "750 Free instance hours to each workspace per calendar month" }, { metric: "Bandwidth", scope: "workspace", amount: 5, unit: "GB", period: "month", source: "pricing", quote: "5 GB of bandwidth included" }, { metric: "Postgres storage", amount: 1, unit: "GB", period: "total", source: "free", quote: "fixed storage capacity of 1 GB" }, { metric: "Postgres lifetime", amount: 30, unit: "days", period: "once", source: "free", quote: "Free Render Postgres databases expire 30 days after creation" }, { metric: "Idle time before sleep", note: "Waking takes about a minute", amount: 15, unit: "minutes", period: "total", source: "free", quote: "goes 15 minutes without receiving any inbound traffic" }], card: { value: "not-required", source: "free", quote: "If you haven't added a payment method, Render instead suspends all of your Free services" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "depends", note: "Suspends without a payment method. Bills extra bandwidth with one.", source: "free", quote: "If you haven't added a payment method, Render instead suspends all of your Free services" }, agent: { env: ["RENDER_API_KEY"], docs: "https://render.com/docs" }, sources: { free: { title: "Render free instances", url: "https://render.com/docs/free" }, pricing: { title: "Render pricing", url: "https://render.com/pricing" } }, checkedAt: "2026-12-29" }, { id: "resend-free", name: "Resend Free", provider: "Resend", summary: "Email API for developers, with React templates.", categories: ["email"], kind: "always-free", caveats: [], keywords: ["transactional email", "smtp", "newsletter"], signupUrl: "https://resend.com/signup", limits: [{ metric: "Emails", note: "Sent and received together", amount: 3e3, unit: "emails", period: "month", source: "quotas", quote: "daily email quota of 100 emails/day and 3,000 emails/month" }, { metric: "Emails", resets: "00:00 UTC", amount: 100, unit: "emails", period: "day", source: "quotas", quote: "daily email quota of 100 emails/day and 3,000 emails/month" }, { metric: "Domains", amount: 3, unit: "domains", period: "total", source: "pricing", quote: "100 emails a day, 3 domains, 3 inboxes" }], card: { value: "unknown" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "stops", source: "quotas", quote: "When a quota stops a send, the API returns a 429 error" }, agent: { env: ["RESEND_API_KEY"], docs: "https://resend.com/docs", example: `curl https://api.resend.com/emails \\
  -H "Authorization: Bearer $RESEND_API_KEY" -H "Content-Type: application/json" \\
  -d '{"from":"onboarding@resend.dev","to":"you@example.com","subject":"Hello","text":"It works"}'` }, sources: { quotas: { title: "Resend quotas", url: "https://resend.com/docs/knowledge-base/account-quotas-and-limits" }, pricing: { title: "Resend pricing", url: "https://resend.com/pricing" } }, checkedAt: "2026-12-29" }, { id: "samudra-inference", name: "Samudra Inference free tokens", provider: "Samudra Corporation", summary: "DeepSeek V4.1 Flash and gpt-oss-120b free every day through one OpenAI and Anthropic compatible API. Run from Indonesia.", categories: ["ai-text"], kind: "always-free", caveats: ["A reseller: the models run at outside providers, and Samudra is not connected to the model makers.", "A top-up cannot be turned back into money.", "The free quota is a promotion that can change or end at any time."], keywords: ["llm", "deepseek", "gpt-oss", "indonesia", "rupiah"], signupUrl: "https://inference.samudracorp.web.id/", limits: [{ metric: "Tokens, without a top-up", scope: "account", resets: "00:00 WIB (UTC+7)", note: "Sign in with a Gmail address, or a GitHub account at least 14 days old", amount: 1e6, unit: "tokens", period: "day", source: "billing", quote: "signed in through Google with a `@gmail.com` address | 1 million" }, { metric: "Tokens, with a balance of Rp10.000 or more", scope: "account", resets: "00:00 WIB (UTC+7)", note: "The free tokens never take from that balance", amount: 7e6, unit: "tokens", period: "day", source: "billing", quote: "Balance of at least Rp10.000 (about $0.53) | 7 million" }, { metric: "Requests per minute", note: "The error message states your limit when you hit it", unpublished: !0, source: "limits", quote: "Every account has a requests-per-minute limit" }], card: { value: "not-required", note: "The 1 million a day needs no payment. The optional top-up is by QRIS, bank transfer or crypto, not card.", source: "billing", quote: "Pick a method (QRIS or Virtual Account) and an amount" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "varies", note: "Samudra says it does not store prompts. It sends them to outside model providers.", source: "privacy", quote: "Those providers process the data under their own policies" }, atLimit: { value: "stops", note: 'Unless you turn on "Continue paid".', source: "billing", quote: "Refuse** (default): the request is refused" }, agent: { env: ["SAMUDRA_API_KEY"], docs: "https://samudracorp.web.id/docs/en/", example: `curl https://samudracorp.web.id/v1/chat/completions \\
  -H "Authorization: Bearer $SAMUDRA_API_KEY" -H "Content-Type: application/json" \\
  -d '{"model":"deepseek-v4.1-flash-1214:free","messages":[{"role":"user","content":"Hello"}]}'` }, sources: { billing: { title: "Samudra billing docs", url: "https://samudracorp.web.id/docs/en/billing/index.md" }, limits: { title: "Samudra limits docs", url: "https://samudracorp.web.id/docs/en/limits/index.md" }, privacy: { title: "Samudra privacy policy", url: "https://samudracorp.web.id/privacy/en/" } }, checkedAt: "2026-12-29" }, { id: "sentry-developer", name: "Sentry Developer", provider: "Sentry", summary: "Error tracking, tracing, logs and session replay for one person.", categories: ["monitoring"], kind: "always-free", caveats: [{ text: "New organisations start on a 14-day Business trial, then move to this plan.", source: "docs", quote: "New organizations start on a free 14-day Business trial" }], keywords: ["errors", "crash reporting", "tracing", "logs"], signupUrl: "https://sentry.io/signup/", limits: [{ metric: "Errors", amount: 5e3, unit: "errors", period: "month", source: "pricing", quote: "Errors 5,000 50,000" }, { metric: "Spans", amount: 5e6, unit: "spans", period: "month", source: "pricing", quote: "Spans 5M" }, { metric: "Session replays", amount: 50, unit: "replays", period: "month", source: "pricing", quote: "Session replays 50" }, { metric: "Logs", amount: 5, unit: "GB", period: "month", source: "pricing", quote: "Logs 5 GB" }, { metric: "Uptime monitors", amount: 1, unit: "monitor", period: "total", source: "pricing", quote: "Uptime monitors 1" }, { metric: "Cron monitors", amount: 1, unit: "monitor", period: "total", source: "pricing", quote: "Cron monitors 1" }, { metric: "Users", amount: 1, unit: "user", period: "total", source: "pricing", quote: "One user" }], card: { value: "unknown" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["SENTRY_DSN", "SENTRY_AUTH_TOKEN"], docs: "https://docs.sentry.io/" }, sources: { pricing: { title: "Sentry pricing", url: "https://sentry.io/pricing/" }, docs: { title: "Sentry pricing docs", url: "https://docs.sentry.io/pricing/" } }, checkedAt: "2026-12-29" }, { id: "supabase-free", name: "Supabase Free", provider: "Supabase", summary: "Postgres with sign-in, file storage, realtime and edge functions.", categories: ["database", "auth", "storage"], kind: "always-free", caveats: [{ text: "Free projects pause after 1 week without activity.", source: "pricing", quote: "Free projects are paused after 1 week of inactivity" }], keywords: ["postgres", "backend", "auth", "realtime"], signupUrl: "https://supabase.com/dashboard/sign-up", limits: [{ metric: "Database size", scope: "project", amount: 500, unit: "MB", period: "total", source: "pricing", quote: "500 MB database size per project included" }, { metric: "Active projects", amount: 2, unit: "projects", period: "total", source: "pricing", quote: "Limit of 2 active projects" }, { metric: "Monthly active users", amount: 5e4, unit: "users", period: "month", source: "pricing", quote: "50,000 monthly active users" }, { metric: "Egress", scope: "organization", amount: 5, unit: "GB", period: "month", source: "pricing", quote: "5 GB egress" }, { metric: "File storage", scope: "organization", amount: 1, unit: "GB", period: "total", source: "pricing", quote: "1 GB file storage" }, { metric: "API requests", amount: "unlimited", unit: "requests", period: "month", source: "pricing", quote: "Unlimited API requests" }], card: { value: "unknown" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["SUPABASE_URL", "SUPABASE_ANON_KEY"], docs: "https://supabase.com/docs" }, sources: { pricing: { title: "Supabase pricing", url: "https://supabase.com/pricing" } }, checkedAt: "2026-12-29" }, { id: "tavily", name: "Tavily search API", provider: "Tavily", summary: "Web search, extract and crawl made for AI agents.", categories: ["web-search"], kind: "always-free", caveats: [], keywords: ["search", "agent", "rag", "scrape"], signupUrl: "https://app.tavily.com/", limits: [{ metric: "Credits", amount: 1e3, unit: "credits", period: "month", source: "credits", quote: "You get 1,000 free API Credits every month" }], card: { value: "not-required", source: "credits", quote: "No credit card required" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["TAVILY_API_KEY"], docs: "https://docs.tavily.com/" }, sources: { credits: { title: "Tavily credits", url: "https://docs.tavily.com/documentation/api-credits" } }, checkedAt: "2026-12-29" }, { id: "tigris", name: "Tigris object storage", provider: "Tigris Data", summary: "Global S3-compatible storage with no egress fees.", categories: ["storage"], kind: "always-free", caveats: [], keywords: ["s3", "object storage", "bucket"], signupUrl: "https://console.storage.dev/", limits: [{ metric: "Storage", amount: 5, unit: "GB", period: "month", source: "pricing", quote: "5 GB data storage per month, standard tier" }, { metric: "Writes and lists", amount: 1e4, unit: "requests", period: "month", source: "pricing", quote: "10,000 PUT, COPY, POST and LIST requests per month" }, { metric: "Reads", amount: 1e5, unit: "requests", period: "month", source: "pricing", quote: "100,000 GET, SELECT and all other requests per month" }], card: { value: "not-required", source: "pricing", quote: "No card to start" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["AWS_ACCESS_KEY_ID", "AWS_SECRET_ACCESS_KEY"], docs: "https://www.tigrisdata.com/docs/" }, sources: { pricing: { title: "Tigris pricing", url: "https://www.tigrisdata.com/pricing/" } }, checkedAt: "2026-12-29" }, { id: "turso-free", name: "Turso Free", provider: "Turso", summary: "SQLite databases in the cloud, up to 100 of them.", categories: ["database"], kind: "always-free", caveats: [], keywords: ["sqlite", "libsql", "edge"], signupUrl: "https://app.turso.tech/signup", limits: [{ metric: "Databases", amount: 100, unit: "databases", period: "total", source: "pricing", quote: "Databases 100 Storage 5GB Monthly Rows Read 500 Million Monthly Rows Written 10 Million" }, { metric: "Storage", amount: 5, unit: "GB", period: "total", source: "pricing", quote: "Databases 100 Storage 5GB Monthly Rows Read 500 Million Monthly Rows Written 10 Million" }, { metric: "Rows read", amount: 5e8, unit: "rows", period: "month", source: "pricing", quote: "Databases 100 Storage 5GB Monthly Rows Read 500 Million Monthly Rows Written 10 Million" }, { metric: "Rows written", amount: 1e7, unit: "rows", period: "month", source: "pricing", quote: "Databases 100 Storage 5GB Monthly Rows Read 500 Million Monthly Rows Written 10 Million" }, { metric: "Syncs", amount: 3, unit: "GB", period: "month", source: "pricing", quote: "Monthly Syncs 3GB" }], card: { value: "not-required", source: "pricing", quote: "Start free, no credit card required" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "stops", source: "usage", quote: "any query that exceeds these limits will result in a failure, indicated by the BLOCKED error code" }, agent: { env: ["TURSO_DATABASE_URL", "TURSO_AUTH_TOKEN"], docs: "https://docs.turso.tech/" }, sources: { pricing: { title: "Turso pricing", url: "https://turso.tech/pricing" }, usage: { title: "Turso usage and billing", url: "https://docs.turso.tech/help/usage-and-billing" } }, checkedAt: "2026-12-29" }, { id: "upstash-qstash", name: "Upstash QStash Free", provider: "Upstash", summary: "Message queue and scheduler that calls your HTTP endpoints.", categories: ["queue"], kind: "always-free", caveats: [], keywords: ["cron", "background jobs", "scheduler"], signupUrl: "https://console.upstash.com/", limits: [{ metric: "Messages", amount: 1e3, unit: "messages", period: "day", source: "pricing", quote: "Messages/day 1,000" }, { metric: "Active schedules", amount: 10, unit: "schedules", period: "total", source: "pricing", quote: "Active schedules 10 1000" }, { metric: "Message size", amount: 1, unit: "MB", period: "total", source: "pricing", quote: "Max message size 1 MB" }, { metric: "Bandwidth", amount: 50, unit: "GB", period: "month", source: "pricing", quote: "Max bandwidth 50 GB" }], card: { value: "not-required", note: "Adding a card moves all your free Upstash resources to paid plans.", source: "billing", quote: "Adding your first payment method moves every free resource on the account to its paid plan" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["QSTASH_TOKEN"], docs: "https://upstash.com/docs/qstash" }, sources: { pricing: { title: "Upstash QStash pricing", url: "https://upstash.com/pricing/qstash" }, billing: { title: "Upstash payment methods", url: "https://upstash.com/docs/common/account/addapaymentmethod" } }, checkedAt: "2026-12-29" }, { id: "upstash-redis", name: "Upstash Redis Free", provider: "Upstash", summary: "Serverless Redis with a REST API.", categories: ["database"], kind: "always-free", caveats: [{ text: "Agents can also get a temporary database with no sign-up. It is deleted after 3 days unless you claim it.", source: "pricing", quote: "Unclaimed databases are deleted after 3 days" }], keywords: ["redis", "cache", "rate limiting", "key value"], signupUrl: "https://console.upstash.com/", limits: [{ metric: "Commands", amount: 5e5, unit: "commands", period: "month", source: "pricing", quote: "Free tier includes 250MB data size and 500K commands per month" }, { metric: "Data size", amount: 250, unit: "MB", period: "total", source: "pricing", quote: "Free tier includes 250MB data size and 500K commands per month" }, { metric: "Bandwidth", amount: 10, unit: "GB", period: "month", source: "pricing", quote: "Free | $0/month | - | 250 MB | 10 GB" }, { metric: "Databases", scope: "account", amount: 1, unit: "database", period: "total", source: "pricing", quote: "A free account can have 1 database" }], card: { value: "not-required", note: "Adding a card moves all your free Upstash resources to paid plans.", source: "billing", quote: "Upstash does not require a credit card for Free databases" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["UPSTASH_REDIS_REST_URL", "UPSTASH_REDIS_REST_TOKEN"], docs: "https://upstash.com/docs/redis", example: 'curl "$UPSTASH_REDIS_REST_URL/set/foo/bar" -H "Authorization: Bearer $UPSTASH_REDIS_REST_TOKEN"' }, sources: { pricing: { title: "Upstash Redis pricing", url: "https://upstash.com/pricing/redis" }, billing: { title: "Upstash payment methods", url: "https://upstash.com/docs/common/account/addapaymentmethod" } }, checkedAt: "2026-12-29" }, { id: "upstash-vector", name: "Upstash Vector Free", provider: "Upstash", summary: "Serverless vector database with a REST API.", categories: ["vector-database"], kind: "always-free", caveats: [], keywords: ["rag", "embeddings", "semantic search"], signupUrl: "https://console.upstash.com/", limits: [{ metric: "Queries", amount: 1e4, unit: "queries", period: "day", source: "pricing", quote: "Daily query limit: 10K" }, { metric: "Vectors x dimensions", amount: 2e8, unit: "dimensions", period: "total", source: "pricing", quote: "Max vectors \xD7 dimensions: 200M" }, { metric: "Data and metadata", amount: 1, unit: "GB", period: "total", source: "pricing", quote: "Max total data/metadata size: 1 GB" }], card: { value: "not-required", note: "Adding a card moves all your free Upstash resources to paid plans.", source: "billing", quote: "Upstash does not require a credit card for Free databases" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["UPSTASH_VECTOR_REST_URL", "UPSTASH_VECTOR_REST_TOKEN"], docs: "https://upstash.com/docs/vector" }, sources: { pricing: { title: "Upstash Vector pricing", url: "https://upstash.com/pricing/vector" }, billing: { title: "Upstash payment methods", url: "https://upstash.com/docs/common/account/addapaymentmethod" } }, checkedAt: "2026-12-29" }, { id: "vercel-ai-gateway", name: "Vercel AI Gateway", provider: "Vercel", summary: "$5 of credit each month to call models from many providers through one key.", categories: ["ai-text"], kind: "always-free", caveats: ["Only for models marked as free-tier eligible.", "The monthly credit ends for good once you buy credits."], keywords: ["llm", "router", "ai sdk", "claude", "gpt"], signupUrl: "https://vercel.com/signup", limits: [{ metric: "Credit", scope: "team", resets: "Starts with your first request", amount: 5, unit: "USD", period: "month", source: "pricing", quote: "$5/month included" }, { metric: "Requests per model", unpublished: !0, source: "pricing", quote: "Free tier requests are also rate limited per model, with lower limits than the paid tier" }], card: { value: "unknown" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "stops", source: "pricing", quote: "If you exceed a limit, AI Gateway returns a 429 error" }, agent: { env: ["AI_GATEWAY_API_KEY"], docs: "https://vercel.com/docs/ai-gateway" }, sources: { pricing: { title: "Vercel AI Gateway pricing", url: "https://vercel.com/docs/ai-gateway/pricing" } }, checkedAt: "2026-12-29" }, { id: "vercel-blob", name: "Vercel Blob", provider: "Vercel", summary: "File storage for Vercel apps, included in the Hobby plan.", categories: ["storage"], kind: "always-free", caveats: [], keywords: ["files", "upload", "images"], signupUrl: "https://vercel.com/signup", limits: [{ metric: "Storage", amount: 1, unit: "GB", period: "month", source: "blob", quote: "Regional Usage-based 1GB/month" }, { metric: "Simple operations (reads)", amount: 1e4, unit: "operations", period: "month", source: "blob", quote: "Regional Usage-based First 10,000" }, { metric: "Advanced operations (writes)", amount: 2e3, unit: "operations", period: "month", source: "blob", quote: "Regional Usage-based First 2,000" }, { metric: "Data transfer", amount: 10, unit: "GB", period: "month", source: "blob", quote: "Flat Rate CDN | First 10 GB" }], card: { value: "unknown" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "not-allowed", source: "terms", quote: "You shall only use the Services under a Hobby plan for your personal or non-commercial use" }, trainsOnData: { value: "opt-out", note: "On by default for Hobby. You can turn it off in the team settings.", source: "terms", quote: "if you are on a Hobby plan or trial Pro plan, you agree that we may use Your Content to train our artificial intelligence" }, atLimit: { value: "unknown" }, agent: { env: ["BLOB_READ_WRITE_TOKEN"], docs: "https://vercel.com/docs/vercel-blob" }, sources: { blob: { title: "Vercel Blob pricing", url: "https://vercel.com/docs/vercel-blob/usage-and-pricing" }, terms: { title: "Vercel terms", url: "https://vercel.com/legal/terms" } }, checkedAt: "2026-12-29" }, { id: "vercel-hobby", name: "Vercel Hobby", provider: "Vercel", summary: "Host front ends and functions from Git. Made for Next.js and works with most frameworks. Personal use only.", categories: ["hosting", "compute"], kind: "always-free", caveats: [], keywords: ["nextjs", "frontend", "serverless", "static site"], signupUrl: "https://vercel.com/signup", limits: [{ metric: "Data transfer", amount: 100, unit: "GB", period: "month", source: "plan", quote: "Fast Data Transfer \u2026 First 100 GB" }, { metric: "CDN requests", amount: 1e6, unit: "requests", period: "month", source: "plan", quote: "CDN Requests First 1,000,000" }, { metric: "Function calls", amount: 1e6, unit: "calls", period: "month", source: "plan", quote: "Function Invocations First 1,000,000" }, { metric: "Active CPU", amount: 4, unit: "CPU hours", period: "month", source: "plan", quote: "Active CPU \u2026 4 CPU-hrs" }, { metric: "Memory", amount: 360, unit: "GB-hours", period: "month", source: "plan", quote: "Provisioned Memory \u2026 360 GB-hrs" }, { metric: "Function duration", scope: "call", amount: 300, unit: "seconds", period: "total", source: "plan", quote: "300s (5 minutes)" }, { metric: "Image transformations", amount: 5e3, unit: "images", period: "month", source: "plan", quote: "Image Transformations \u2026 First 5,000" }, { metric: "Deployments", amount: 100, unit: "deployments", period: "day", source: "plan", quote: "Deployments per day 100" }, { metric: "Projects", amount: 200, unit: "projects", period: "total", source: "plan", quote: "Projects 200" }], card: { value: "unknown" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "not-allowed", source: "terms", quote: "You shall only use the Services under a Hobby plan for your personal or non-commercial use" }, trainsOnData: { value: "opt-out", note: "On by default for Hobby. You can turn it off in the team settings.", source: "terms", quote: "if you are on a Hobby plan or trial Pro plan, you agree that we may use Your Content to train our artificial intelligence" }, atLimit: { value: "stops", source: "plan", quote: "if you exceed your usage limits on the Hobby plan, you will have to wait until 30 days have passed before you can use the feature again" }, agent: { env: ["VERCEL_TOKEN"], docs: "https://vercel.com/docs", example: "npx vercel deploy" }, sources: { plan: { title: "Vercel Hobby plan", url: "https://vercel.com/docs/plans/hobby" }, terms: { title: "Vercel terms", url: "https://vercel.com/legal/terms" } }, checkedAt: "2026-12-29" }, { id: "voyage-ai", name: "Voyage AI free tokens", provider: "MongoDB", summary: "The first 200 million embedding tokens are free for every account.", categories: ["embeddings"], kind: "trial-credit", caveats: ["The published rate limits start at the tier with a payment method. Limits without one are not given."], keywords: ["rag", "vectors", "semantic search", "code search"], signupUrl: "https://dashboard.voyageai.com/", limits: [{ metric: "Tokens", applies: "voyage-4 family, voyage-context-4, voyage-code-4", scope: "account", amount: 2e8, unit: "tokens", period: "once", source: "pricing", quote: "The first 200 million tokens for voyage-4-large" }, { metric: "Tokens", applies: "voyage-finance-2, voyage-law-2", scope: "account", amount: 5e7, unit: "tokens", period: "once", source: "pricing", quote: "or the first 50 million tokens for voyage-finance-2" }, { metric: "Pixels", applies: "voyage-multimodal-3.5, voyage-multimodal-3", scope: "account", amount: 15e10, unit: "pixels", period: "once", source: "pricing", quote: "The first 200M text tokens and 150B pixels" }], card: { value: "unknown" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "opt-out", note: "Opting out needs a payment method on file.", source: "faq", quote: "To opt out, you must have a payment method on file" }, atLimit: { value: "bills", source: "pricing", quote: "Subsequent usage is priced per token" }, agent: { env: ["VOYAGE_API_KEY"], docs: "https://docs.voyageai.com/docs/quickstart-tutorial" }, sources: { pricing: { title: "Voyage AI pricing", url: "https://docs.voyageai.com/docs/pricing" }, faq: { title: "Voyage AI FAQ", url: "https://docs.voyageai.com/docs/faq" } }, checkedAt: "2026-12-29" }, { id: "workos-authkit", name: "WorkOS AuthKit", provider: "WorkOS", summary: "User management, free for the first million active users.", categories: ["auth"], kind: "always-free", caveats: ["Enterprise SSO and directory sync cost extra per connection."], keywords: ["login", "sso", "users", "oauth"], signupUrl: "https://dashboard.workos.com/signup", limits: [{ metric: "Monthly active users", amount: 1e6, unit: "users", period: "month", source: "pricing", quote: "First 1 million monthly active users free" }], card: { value: "unknown" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["WORKOS_API_KEY", "WORKOS_CLIENT_ID"], docs: "https://workos.com/docs" }, sources: { pricing: { title: "WorkOS pricing", url: "https://workos.com/pricing" } }, checkedAt: "2026-12-29" }, { id: "zai-glm-flash", name: "Z.ai GLM Flash models", provider: "Z.ai", summary: "GLM-4.7-Flash, GLM-4.5-Flash and the vision model GLM-4.6V-Flash cost nothing on the API.", categories: ["ai-text"], kind: "always-free", caveats: [], keywords: ["llm", "glm", "zhipu", "vision"], signupUrl: "https://z.ai/manage-apikey/apikey-list", limits: [{ metric: "Token price", applies: "GLM-4.7-Flash", amount: 0, unit: "USD", period: "total", source: "pricing", quote: "GLM-4.7-Flash | Free | Free | Free | Free" }, { metric: "Token price", applies: "GLM-4.5-Flash", amount: 0, unit: "USD", period: "total", source: "pricing", quote: "GLM-4.5-Flash | Free | Free | Free | Free" }, { metric: "Token price", applies: "GLM-4.6V-Flash", amount: 0, unit: "USD", period: "total", source: "pricing", quote: "GLM-4.6V-Flash | Free | Free | Free | Free" }, { metric: "Requests", note: "Shown only after you sign in", unpublished: !0, seeUrl: "https://z.ai/manage-apikey/rate-limits", source: "pricing", quote: "GLM-4.7-Flash | Free | Free | Free | Free" }], card: { value: "unknown" }, phone: { value: "unknown" }, region: null, commercialUse: { value: "unknown" }, trainsOnData: { value: "unknown" }, atLimit: { value: "unknown" }, agent: { env: ["ZAI_API_KEY"], docs: "https://docs.z.ai/guides/overview/quick-start" }, sources: { pricing: { title: "Z.ai pricing", url: "https://docs.z.ai/guides/overview/pricing" } }, checkedAt: "2026-12-29" }], gone: [{ id: "github-models", name: "GitHub Models", provider: "GitHub", text: "Retired on 30 July 2026. The playground and API are gone for everyone.", keywords: ["llm", "inference"], instead: ["openrouter-free-models", "groq", "gemini-api-text"], title: "GitHub Models", url: "https://docs.github.com/en/github-models", quote: "As of July 30, 2026, GitHub Models has been fully retired", checkedAt: "2026-12-29" }, { id: "mistral-api", name: "Mistral API free tier", provider: "Mistral AI", text: "Free mode now covers only Vibe. API use needs a paid plan or prepaid credits.", keywords: ["llm", "experiment plan"], instead: ["groq", "openrouter-free-models", "mistral-free-mode"], title: "Mistral subscriptions", url: "https://docs.mistral.ai/admin/billing-usage/subscriptions", quote: "Free mode includes only Vibe usage", checkedAt: "2026-12-29" }, { id: "hugging-face-inference-credits", name: "Hugging Face Inference Providers free credits", provider: "Hugging Face", text: "Free accounts no longer get monthly credits. PRO accounts get $2.", keywords: ["llm", "inference api"], instead: ["hugging-face-pro-credits", "cloudflare-workers-ai"], title: "Inference Providers pricing", url: "https://huggingface.co/docs/inference-providers/pricing", quote: "Free Users None", checkedAt: "2026-12-29" }, { id: "cerebras-free-tier", name: "Cerebras free tier", provider: "Cerebras", text: "No permanent free tier. New accounts get a $5 trial after adding a payment method.", keywords: ["llm", "fast inference"], instead: ["cerebras-free-trial", "groq"], title: "Cerebras rate limits", url: "https://inference-docs.cerebras.ai/support/rate-limits", quote: "doesn't currently offer a no-cost tier that renews automatically", checkedAt: "2026-12-29" }, { id: "gemini-api-image", name: "Gemini API image generation (Nano Banana)", provider: "Google", text: 'Not on the free tier. The rate limit table says "Not supported" for free projects.', keywords: ["image generation", "nano banana", "picture"], instead: ["cloudflare-workers-ai", "hugging-face-zerogpu"], title: "Gemini API rate limits", url: "https://ai.google.dev/gemini-api/docs/rate-limits", quote: "Free Not supported Not supported Not supported Tier 1 100 500,000 1,000", checkedAt: "2026-12-29" }, { id: "gemini-api-music", name: "Gemini API music generation (Lyria)", provider: "Google", text: 'Not on the free tier. The rate limit table says "Not supported" for free projects.', keywords: ["music", "lyria", "song"], instead: ["elevenlabs-free"], title: "Gemini API rate limits", url: "https://ai.google.dev/gemini-api/docs/rate-limits", quote: "Free Not supported Not supported Not supported Tier 1 150 4,000,000 500", checkedAt: "2026-12-29" }] };

// src/cli/main.ts
import { parseArgs } from "node:util";

// freesources.config.json
var freesources_config_default = {
  name: "freesources",
  displayName: "Freesources",
  tagline: "Free tiers and free credits, with the real limits.",
  repo: "akalstack/freesources",
  npm: "@akalstack/freesources",
  siteUrl: "https://freesources.akalstack.com",
  staleAfterDays: 45
};

// src/core/config.ts
var PROJECT = freesources_config_default, REPO_URL = `https://github.com/${freesources_config_default.repo}`, DATA_URL = `${freesources_config_default.siteUrl}/data`, CATEGORIES = {
  "ai-text": "AI text",
  "ai-coding": "AI coding",
  "ai-image": "AI images",
  "text-to-speech": "Text to speech",
  "speech-to-text": "Speech to text",
  "realtime-voice": "Live and realtime AI",
  embeddings: "Embeddings and reranking",
  "web-search": "Web search and scraping",
  compute: "Compute and functions",
  gpu: "GPUs and notebooks",
  hosting: "Web hosting",
  database: "Databases",
  "vector-database": "Vector databases",
  storage: "File storage",
  queue: "Queues and jobs",
  email: "Email",
  auth: "Sign-in and bot checks",
  ci: "CI and code hosting",
  monitoring: "Monitoring and analytics",
  cloud: "Whole clouds"
}, CATEGORY_IDS = Object.keys(CATEGORIES), KINDS = {
  "always-free": "Always free",
  "trial-credit": "Trial or one-time credit",
  "included-with-plan": "Included with a paid plan",
  program: "Students, open source or startups"
}, KIND_IDS = Object.keys(KINDS);

// node_modules/zod/v4/core/util.js
var util_exports = {};
__export(util_exports, {
  BIGINT_FORMAT_RANGES: () => BIGINT_FORMAT_RANGES,
  CONSTANT_CATCH: () => CONSTANT_CATCH,
  Class: () => Class,
  NUMBER_FORMAT_RANGES: () => NUMBER_FORMAT_RANGES,
  aborted: () => aborted,
  allowsEval: () => allowsEval,
  assert: () => assert,
  assertEqual: () => assertEqual,
  assertIs: () => assertIs,
  assertNever: () => assertNever,
  assertNotEqual: () => assertNotEqual,
  assignProp: () => assignProp,
  attachSchema: () => attachSchema,
  base64ToUint8Array: () => base64ToUint8Array,
  base64urlToUint8Array: () => base64urlToUint8Array,
  cached: () => cached,
  captureStackTrace: () => captureStackTrace,
  cleanEnum: () => cleanEnum,
  cleanRegex: () => cleanRegex,
  clone: () => clone,
  cloneDef: () => cloneDef,
  codePointLength: () => codePointLength,
  constantCatch: () => constantCatch,
  createTransparentProxy: () => createTransparentProxy,
  defineLazy: () => defineLazy,
  defineLazyInternal: () => defineLazyInternal,
  derived: () => derived,
  esc: () => esc,
  escapeRegex: () => escapeRegex,
  explicitlyAborted: () => explicitlyAborted,
  extend: () => extend,
  finalizeIssue: () => finalizeIssue,
  floatSafeRemainder: () => floatSafeRemainder,
  getElementAtPath: () => getElementAtPath,
  getEnumValues: () => getEnumValues,
  getLengthableOrigin: () => getLengthableOrigin,
  getParsedType: () => getParsedType,
  getSizableOrigin: () => getSizableOrigin,
  hexToUint8Array: () => hexToUint8Array,
  hide: () => hide,
  installLazyProp: () => installLazyProp,
  isObject: () => isObject,
  isPlainObject: () => isPlainObject,
  issue: () => issue,
  joinValues: () => joinValues,
  jsonStringifyReplacer: () => jsonStringifyReplacer,
  members: () => members,
  merge: () => merge,
  mergeDefs: () => mergeDefs,
  normalizeParams: () => normalizeParams,
  nullish: () => nullish,
  numKeys: () => numKeys,
  objectClone: () => objectClone,
  omit: () => omit,
  optionalKeys: () => optionalKeys,
  own: () => own,
  parsedType: () => parsedType,
  partial: () => partial,
  pick: () => pick,
  prefixIssues: () => prefixIssues,
  primitiveTypes: () => primitiveTypes,
  promiseAllObject: () => promiseAllObject,
  propertyKeyTypes: () => propertyKeyTypes,
  randomString: () => randomString,
  rawShape: () => rawShape,
  required: () => required,
  safeExtend: () => safeExtend,
  shallowClone: () => shallowClone,
  sizeCaps: () => sizeCaps,
  slugify: () => slugify,
  stringifyPrimitive: () => stringifyPrimitive,
  toZod: () => toZod,
  uint8ArrayToBase64: () => uint8ArrayToBase64,
  uint8ArrayToBase64url: () => uint8ArrayToBase64url,
  uint8ArrayToHex: () => uint8ArrayToHex,
  unwrapMessage: () => unwrapMessage
});
function assertEqual(val) {
  return val;
}
function assertNotEqual(val) {
  return val;
}
function toZod() {
  return (schema) => schema;
}
function assertIs(_arg) {
}
function assertNever(_x) {
  throw new Error("Unexpected value in exhaustive check");
}
function assert(_) {
}
function getEnumValues(entries) {
  let numericValues = Object.values(entries).filter((v) => typeof v == "number");
  return Object.entries(entries).filter(([k, _]) => numericValues.indexOf(+k) === -1).map(([_, v]) => v);
}
function joinValues(array2, separator = "|") {
  return array2.map((val) => stringifyPrimitive(val)).join(separator);
}
function jsonStringifyReplacer(_, value) {
  return typeof value == "bigint" ? value.toString() : value;
}
var Cached = class {
  constructor(getter) {
    this._getter = getter, this._value = void 0;
  }
  get value() {
    let getter = this._getter;
    return getter !== void 0 && (this._value = getter(), this._getter = void 0), this._value;
  }
};
function cached(getter) {
  return new Cached(getter);
}
function nullish(input) {
  return input == null;
}
function cleanRegex(source2) {
  let start = source2.startsWith("^") ? 1 : 0, end = source2.endsWith("$") ? source2.length - 1 : source2.length;
  return source2.slice(start, end);
}
function floatSafeRemainder(val, step) {
  let ratio = val / step, roundedRatio = Math.round(ratio), tolerance = 4 * Number.EPSILON * Math.max(Math.abs(ratio), 1);
  return Math.abs(ratio - roundedRatio) < tolerance ? 0 : ratio - roundedRatio;
}
var EVALUATING = /* @__PURE__ */ Symbol("evaluating");
function defineLazy(object, key, getter) {
  let value;
  Object.defineProperty(object, key, {
    get() {
      if (value !== EVALUATING)
        return value === void 0 && (value = EVALUATING, value = getter()), value;
    },
    set(v) {
      Object.defineProperty(object, key, {
        value: v
        // configurable: true,
      });
    },
    configurable: !0
  });
}
function objectClone(obj) {
  return Object.create(Object.getPrototypeOf(obj), Object.getOwnPropertyDescriptors(obj));
}
function assignProp(target, prop, value) {
  Object.defineProperty(target, prop, {
    value,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}
function rawShape(def) {
  let desc = Object.getOwnPropertyDescriptor(def, "shape");
  return desc?.get ? desc.get.raw : desc?.value;
}
function sourceShape(schema) {
  return rawShape(schema._zod.def) ?? schema._zod.def.shape;
}
function deferProp(target, key, getter) {
  Object.defineProperty(target, key, {
    get() {
      let value = getter();
      return assignProp(this, key, value), value;
    },
    enumerable: !0,
    configurable: !0
  });
}
function putProp(target, key, value) {
  key in target ? assignProp(target, key, value) : target[key] = value;
}
function mirrorShape(target, source2, keys, wrap) {
  let raw = sourceShape(source2);
  for (let key of keys) {
    let desc = Object.getOwnPropertyDescriptor(raw, key);
    desc.enumerable && (desc.get ? deferProp(target, key, () => {
      let value = source2._zod.def.shape[key];
      return wrap ? wrap(value, key) : value;
    }) : putProp(target, key, wrap ? wrap(desc.value, key) : desc.value));
  }
}
function mirrorProps(target, source2) {
  for (let key of Reflect.ownKeys(source2)) {
    let desc = Object.getOwnPropertyDescriptor(source2, key);
    desc.enumerable && (desc.get ? deferProp(target, key, () => source2[key]) : putProp(target, key, desc.value));
  }
}
function mergeDefs(...defs) {
  let mergedDescriptors = {};
  for (let def of defs) {
    let descriptors = Object.getOwnPropertyDescriptors(def);
    Object.assign(mergedDescriptors, descriptors);
  }
  return Object.defineProperties({}, mergedDescriptors);
}
function cloneDef(schema) {
  return mergeDefs(schema._zod.def);
}
function getElementAtPath(obj, path) {
  return path ? path.reduce((acc, key) => acc?.[key], obj) : obj;
}
function promiseAllObject(promisesObj) {
  let keys = Object.keys(promisesObj), promises = keys.map((key) => promisesObj[key]);
  return Promise.all(promises).then((results) => {
    let resolvedObj = {};
    for (let i = 0; i < keys.length; i++)
      resolvedObj[keys[i]] = results[i];
    return resolvedObj;
  });
}
function randomString(length = 10) {
  let chars = "abcdefghijklmnopqrstuvwxyz", str = "";
  for (let i = 0; i < length; i++)
    str += chars[Math.floor(Math.random() * chars.length)];
  return str;
}
function esc(str) {
  return JSON.stringify(str);
}
function slugify(input) {
  return input.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var captureStackTrace = "captureStackTrace" in Error ? Error.captureStackTrace : (..._args) => {
};
function isObject(data) {
  return typeof data == "object" && data !== null && !Array.isArray(data);
}
var allowsEval = /* @__PURE__ */ cached(() => {
  if (globalConfig.jitless || typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare"))
    return !1;
  try {
    let F = Function;
    return new F(""), !0;
  } catch {
    return !1;
  }
});
function isPlainObject(o) {
  if (isObject(o) === !1)
    return !1;
  let ctor = o.constructor;
  if (ctor === void 0 || typeof ctor != "function")
    return !0;
  let prot = ctor.prototype;
  return !(isObject(prot) === !1 || Object.prototype.hasOwnProperty.call(prot, "isPrototypeOf") === !1);
}
function shallowClone(o) {
  return isPlainObject(o) ? { ...o } : Array.isArray(o) ? [...o] : o instanceof Map ? new Map(o) : o instanceof Set ? new Set(o) : o;
}
function numKeys(data) {
  let keyCount = 0;
  for (let key in data)
    Object.prototype.hasOwnProperty.call(data, key) && keyCount++;
  return keyCount;
}
var getParsedType = (data) => {
  let t = typeof data;
  switch (t) {
    case "undefined":
      return "undefined";
    case "string":
      return "string";
    case "number":
      return Number.isNaN(data) ? "nan" : "number";
    case "boolean":
      return "boolean";
    case "function":
      return "function";
    case "bigint":
      return "bigint";
    case "symbol":
      return "symbol";
    case "object":
      return Array.isArray(data) ? "array" : data === null ? "null" : data.then && typeof data.then == "function" && data.catch && typeof data.catch == "function" ? "promise" : typeof Map < "u" && data instanceof Map ? "map" : typeof Set < "u" && data instanceof Set ? "set" : typeof Date < "u" && data instanceof Date ? "date" : typeof File < "u" && data instanceof File ? "file" : "object";
    default:
      throw new Error(`Unknown data type: ${t}`);
  }
}, propertyKeyTypes = /* @__PURE__ */ new Set(["string", "number", "symbol"]), primitiveTypes = /* @__PURE__ */ new Set([
  "string",
  "number",
  "bigint",
  "boolean",
  "symbol",
  "undefined"
]);
function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function clone(inst, def, params) {
  let cl = new inst._zod.constr(def ?? inst._zod.def);
  return (!def || params?.parent) && (cl._zod.parent = inst), cl;
}
function normalizeParams(_params) {
  let params = _params;
  if (!params)
    return {};
  if (typeof params == "string")
    return { error: () => params };
  if (params?.message !== void 0) {
    if (params?.error !== void 0)
      throw new Error("Cannot specify both `message` and `error` params");
    params.error = params.message;
  }
  return delete params.message, typeof params.error == "string" ? { ...params, error: () => params.error } : params;
}
function createTransparentProxy(getter) {
  let target;
  return new Proxy({}, {
    get(_, prop, receiver) {
      return target ?? (target = getter()), Reflect.get(target, prop, receiver);
    },
    set(_, prop, value, receiver) {
      return target ?? (target = getter()), Reflect.set(target, prop, value, receiver);
    },
    has(_, prop) {
      return target ?? (target = getter()), Reflect.has(target, prop);
    },
    deleteProperty(_, prop) {
      return target ?? (target = getter()), Reflect.deleteProperty(target, prop);
    },
    ownKeys(_) {
      return target ?? (target = getter()), Reflect.ownKeys(target);
    },
    getOwnPropertyDescriptor(_, prop) {
      return target ?? (target = getter()), Reflect.getOwnPropertyDescriptor(target, prop);
    },
    defineProperty(_, prop, descriptor) {
      return target ?? (target = getter()), Reflect.defineProperty(target, prop, descriptor);
    }
  });
}
function stringifyPrimitive(value) {
  return typeof value == "bigint" ? value.toString() + "n" : typeof value == "string" ? `"${value}"` : `${value}`;
}
function optionalKeys(shape) {
  return Object.keys(shape).filter((k) => shape[k]._zod.optin !== void 0 && shape[k]._zod.optout === "optional");
}
var NUMBER_FORMAT_RANGES = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}, BIGINT_FORMAT_RANGES = {
  int64: [/* @__PURE__ */ BigInt("-9223372036854775808"), /* @__PURE__ */ BigInt("9223372036854775807")],
  uint64: [/* @__PURE__ */ BigInt(0), /* @__PURE__ */ BigInt("18446744073709551615")]
};
function pick(schema, mask) {
  let currDef = schema._zod.def, checks = currDef.checks;
  if (checks && checks.length > 0)
    throw new Error(".pick() cannot be used on object schemas containing refinements");
  let newShape = {};
  return mirrorShape(newShape, schema, maskedKeys(schema, mask)), clone(schema, mergeDefs(currDef, { shape: newShape, checks: [] }));
}
function maskedKeys(schema, mask) {
  let raw = sourceShape(schema), keys = [];
  for (let key of Reflect.ownKeys(mask)) {
    if (!Object.getOwnPropertyDescriptor(raw, key)?.enumerable)
      throw new Error(`Unrecognized key: "${String(key)}"`);
    mask[key] && keys.push(key);
  }
  return keys;
}
function omit(schema, mask) {
  let currDef = schema._zod.def, checks = currDef.checks;
  if (checks && checks.length > 0)
    throw new Error(".omit() cannot be used on object schemas containing refinements");
  let omitted = new Set(maskedKeys(schema, mask)), newShape = {};
  return mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)).filter((key) => !omitted.has(key))), clone(schema, mergeDefs(currDef, { shape: newShape, checks: [] }));
}
function extend(schema, shape) {
  if (!isPlainObject(shape))
    throw new Error("Invalid input to extend: expected a plain object");
  let checks = schema._zod.def.checks;
  if (checks && checks.length > 0) {
    let existingShape = sourceShape(schema);
    for (let key of Reflect.ownKeys(shape))
      if (Object.getOwnPropertyDescriptor(existingShape, key) !== void 0)
        throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
  }
  return clone(schema, mergeDefs(schema._zod.def, { shape: extended(schema, shape) }));
}
function extended(schema, shape) {
  let newShape = {};
  return mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema))), mirrorProps(newShape, shape), newShape;
}
function safeExtend(schema, shape) {
  if (!isPlainObject(shape))
    throw new Error("Invalid input to safeExtend: expected a plain object");
  return clone(schema, mergeDefs(schema._zod.def, { shape: extended(schema, shape) }));
}
function merge(a, b) {
  if (!b?._zod?.def)
    throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
  if (a._zod.def.checks?.length)
    throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  let newShape = {};
  mirrorShape(newShape, a, Reflect.ownKeys(sourceShape(a))), mirrorShape(newShape, b, Reflect.ownKeys(sourceShape(b)));
  let def = mergeDefs(a._zod.def, {
    shape: newShape,
    get catchall() {
      return b._zod.def.catchall;
    },
    checks: b._zod.def.checks ?? []
  });
  return clone(a, def);
}
function partial(Class2, schema, mask, name = "partial") {
  let checks = schema._zod.def.checks;
  if (checks && checks.length > 0)
    throw new Error(`.${name}() cannot be used on object schemas containing refinements`);
  let selected = mask ? new Set(maskedKeys(schema, mask)) : void 0, newShape = {};
  return mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)), Class2 && ((value, key) => selected && !selected.has(key) ? value : new Class2({ type: "optional", innerType: value }))), clone(schema, mergeDefs(schema._zod.def, { shape: newShape, checks: [] }));
}
function required(Class2, schema, mask) {
  let selected = mask ? new Set(maskedKeys(schema, mask)) : void 0, newShape = {};
  return mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)), (value, key) => (
    // overwrite with non-optional
    selected && !selected.has(key) ? value : new Class2({ type: "nonoptional", innerType: value })
  )), clone(schema, mergeDefs(schema._zod.def, { shape: newShape }));
}
function aborted(x, startIndex = 0) {
  if (x.aborted === !0)
    return !0;
  for (let i = startIndex; i < x.issues.length; i++)
    if (x.issues[i]?.continue !== !0)
      return !0;
  return !1;
}
function explicitlyAborted(x, startIndex = 0) {
  if (x.aborted === !0)
    return !0;
  for (let i = startIndex; i < x.issues.length; i++)
    if (x.issues[i]?.continue === !1)
      return !0;
  return !1;
}
function prefixIssues(path, issues) {
  return issues.map((iss) => {
    var _a3;
    return (_a3 = iss).path ?? (_a3.path = []), iss.path.unshift(path), iss;
  });
}
function unwrapMessage(message) {
  return typeof message == "string" ? message : message?.message;
}
function sizeCaps(defChecks) {
  let caps = [];
  for (let ch of defChecks ?? []) {
    let d = ch._zod.def;
    if (!/_(length|size)$|_equals$/.test(d.check))
      break;
    let max = d.maximum ?? d.length ?? d.size;
    max >= 0 && caps.push([max, ch]);
  }
  return caps;
}
function attachSchema(issues, start, inst) {
  var _a3;
  for (let i = start; i < issues.length; i++)
    (_a3 = issues[i]).schema ?? (_a3.schema = inst);
}
function finalizeIssue(iss, ctx, config2) {
  var _a3;
  let traits = iss.inst?._zod?.traits;
  traits?.has("$ZodType") && (traits.has("$ZodCheck") ? (_a3 = iss).schema ?? (_a3.schema = iss.inst) : iss.schema = iss.inst);
  let schemaError = iss.schema !== iss.inst ? iss.schema?._zod.def?.error : void 0, message = iss.message ? iss.message : unwrapMessage(iss.inst?._zod.def?.error?.(iss)) ?? unwrapMessage(schemaError?.(iss)) ?? unwrapMessage(ctx?.error?.(iss)) ?? unwrapMessage(config2.customError?.(iss)) ?? unwrapMessage(config2.localeError?.(iss)) ?? "Invalid input", full = {};
  for (let k of Object.keys(iss))
    k === "inst" || k === "schema" || k === "continue" || k === "input" || k === "__proto__" || (full[k] = iss[k]);
  return full.path ?? (full.path = []), full.message = message, ctx?.reportInput && (full.input = iss.input), full;
}
function getSizableOrigin(input) {
  return input instanceof Set ? "set" : input instanceof Map ? "map" : input instanceof File ? "file" : "unknown";
}
var highSurrogate = /[\uD800-\uDBFF]/;
function codePointLength(str) {
  let units = str.length;
  if (!highSurrogate.test(str))
    return units;
  let count = units;
  for (let i = 0; i < units - 1; i++)
    (str.charCodeAt(i) & 64512) === 55296 && (str.charCodeAt(i + 1) & 64512) === 56320 && (count--, i++);
  return count;
}
function getLengthableOrigin(input) {
  return Array.isArray(input) ? "array" : typeof input == "string" ? "string" : "unknown";
}
function parsedType(data) {
  let t = typeof data;
  switch (t) {
    case "number":
      return Number.isNaN(data) ? "nan" : "number";
    case "object": {
      if (data === null)
        return "null";
      if (Array.isArray(data))
        return "array";
      let obj = data;
      if (obj && Object.getPrototypeOf(obj) !== Object.prototype && "constructor" in obj && obj.constructor)
        return obj.constructor.name;
    }
  }
  return t;
}
function issue(...args) {
  let [iss, input, inst] = args;
  return typeof iss == "string" ? {
    message: iss,
    code: "custom",
    input,
    inst
  } : { ...iss };
}
function cleanEnum(obj) {
  return Object.entries(obj).filter(([k, _]) => Number.isNaN(Number.parseInt(k, 10))).map((el) => el[1]);
}
function base64ToUint8Array(base642) {
  let binaryString = atob(base642), bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++)
    bytes[i] = binaryString.charCodeAt(i);
  return bytes;
}
function uint8ArrayToBase64(bytes) {
  let binaryString = "";
  for (let i = 0; i < bytes.length; i++)
    binaryString += String.fromCharCode(bytes[i]);
  return btoa(binaryString);
}
function base64urlToUint8Array(base64url2) {
  let base642 = base64url2.replace(/-/g, "+").replace(/_/g, "/"), padding = "=".repeat((4 - base642.length % 4) % 4);
  return base64ToUint8Array(base642 + padding);
}
function uint8ArrayToBase64url(bytes) {
  return uint8ArrayToBase64(bytes).replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
}
function hexToUint8Array(hex) {
  let cleanHex = hex.replace(/^0x/, "");
  if (cleanHex.length % 2 !== 0)
    throw new Error("Invalid hex string length");
  let bytes = new Uint8Array(cleanHex.length / 2);
  for (let i = 0; i < cleanHex.length; i += 2)
    bytes[i / 2] = Number.parseInt(cleanHex.slice(i, i + 2), 16);
  return bytes;
}
function uint8ArrayToHex(bytes) {
  return Array.from(bytes).map((b) => b.toString(16).padStart(2, "0")).join("");
}
var Class = class {
  constructor(..._args) {
  }
};
function members(proto, table) {
  for (let key in table) {
    let desc = Object.getOwnPropertyDescriptor(table, key);
    desc.get ? Object.defineProperty(proto, key, { ...desc, enumerable: !1 }) : defineBound(proto, key, desc.value);
  }
}
function own(inst, key, value, enumerable = !0) {
  return Object.defineProperty(inst, key, { configurable: !0, writable: !0, enumerable, value }), value;
}
function hide(inst, key, value) {
  return own(inst, key, value, !1);
}
// @__NO_SIDE_EFFECTS__
function derived(computes, table) {
  for (let key in computes) {
    let compute = computes[key];
    Object.defineProperty(table, key, {
      configurable: !0,
      enumerable: !0,
      get() {
        return own(this, key, compute(this));
      },
      set(value) {
        own(this, key, value);
      }
    });
  }
  return table;
}
function defineBound(proto, key, fn) {
  Object.defineProperty(proto, key, {
    configurable: !0,
    get() {
      return this == null ? fn : own(this, key, fn.bind(this));
    },
    set(value) {
      own(this, key, value);
    }
  });
}
function claim(inst, sentinel) {
  let proto = Object.getPrototypeOf(inst);
  return sentinel in proto ? void 0 : proto;
}
var installing, broke = !1, breaker = {
  configurable: !0,
  get() {
    broke = !0;
  }
};
function defineLazyInternal(inst, key, compute) {
  let proto = Object.getPrototypeOf(inst._zod);
  if (key in proto && installing !== inst._zod) {
    installing = void 0;
    return;
  }
  installing = inst._zod, Object.defineProperty(proto, key, {
    configurable: !0,
    get() {
      Object.defineProperty(this, key, breaker);
      let outer = broke;
      broke = !1;
      try {
        let value = compute(this);
        return broke ? delete this[key] : Object.defineProperty(this, key, { configurable: !0, writable: !0, value }), broke = broke || outer, value;
      } catch (err) {
        throw delete this[key], broke = broke || outer, err;
      }
    },
    set(value) {
      Object.defineProperty(this, key, { configurable: !0, writable: !0, value });
    }
  });
}
function installLazyProp(inst, key, make, enumerable) {
  let proto = claim(inst, key);
  proto && Object.defineProperty(proto, key, {
    configurable: !0,
    get() {
      let desc = { configurable: !0, writable: !0, enumerable, value: void 0 };
      return Object.defineProperty(this, key, desc), desc.value = make(this), Object.defineProperty(this, key, desc), desc.value;
    },
    set(value) {
      Object.defineProperty(this, key, { configurable: !0, writable: !0, enumerable, value });
    }
  });
}
var CONSTANT_CATCH = "~constantCatch";
function constantCatch(value) {
  let fn = () => value;
  return fn[CONSTANT_CATCH] = !0, fn;
}

// node_modules/zod/v4/core/core.js
var _a;
var _zodDesc = { value: void 0, enumerable: !1 }, _E = "captureStackTrace" in Error ? Error : null;
function newError(Definition) {
  let E = _E;
  if (E) {
    let saved = E.stackTraceLimit;
    if (typeof saved == "number") {
      try {
        E.stackTraceLimit = 0;
      } catch {
        return _E = null, new Definition();
      }
      try {
        return new Definition();
      } finally {
        E.stackTraceLimit = saved;
      }
    }
  }
  return new Definition();
}
// @__NO_SIDE_EFFECTS__
function $constructor(name, initializer3, proto, params) {
  let zodProto = {};
  function Internals(def) {
    this.def = def, this.constr = _, this.traits = /* @__PURE__ */ new Set();
  }
  Internals.prototype = zodProto;
  let protoMembers = proto, initialized = protoMembers && /* @__PURE__ */ new WeakSet();
  function init(inst, def) {
    if (inst._zod) {
      if (inst._zod.traits.has(name))
        return;
    } else {
      _zodDesc.value = new Internals(def);
      try {
        Object.defineProperty(inst, "_zod", _zodDesc);
      } finally {
        _zodDesc.value = void 0;
      }
    }
    if (inst._zod.traits.add(name), initializer3(inst, def), initialized) {
      let own2 = Object.getPrototypeOf(inst), ctorProto = inst._zod.constr.prototype, up = own2;
      for (; up && up !== ctorProto; )
        up = Object.getPrototypeOf(up);
      let target = up ?? own2;
      initialized.has(target) || (initialized.add(target), members(target, protoMembers));
    }
    let proto2 = _.prototype;
    for (let k in proto2)
      Object.prototype.hasOwnProperty.call(proto2, k) && (k in inst || (inst[k] = proto2[k].bind(inst)));
  }
  let Parent = params?.Parent ?? Object;
  class Definition extends Parent {
  }
  Object.defineProperty(Definition, "name", { value: name });
  function _(def) {
    let inst = params?.Parent ? newError(Definition) : this;
    init(inst, def);
    let deferred = inst._zod.deferred;
    if (deferred) {
      for (let fn of deferred)
        fn();
      inst._zod.deferred = void 0;
    }
    let pp = globalThis.__zod_globalConfig?.postProcessor;
    return pp && pp(inst), inst;
  }
  return Object.defineProperty(_, "init", { value: init }), Object.defineProperty(_, Symbol.hasInstance, {
    value: (inst) => params?.Parent && inst instanceof params.Parent ? !0 : inst?._zod?.traits?.has(name)
  }), Object.defineProperty(_, "name", { value: name }), _;
}
var $ZodAsyncError = class extends Error {
  constructor() {
    super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
  }
}, $ZodEncodeError = class extends Error {
  constructor(name) {
    super(`Encountered unidirectional transform during encode: ${name}`), this.name = "ZodEncodeError";
  }
};
(_a = globalThis).__zod_globalConfig ?? (_a.__zod_globalConfig = {});
var globalConfig = globalThis.__zod_globalConfig;
function config(newConfig) {
  return newConfig && Object.assign(globalConfig, newConfig), globalConfig;
}

// node_modules/zod/v4/core/errors.js
function _getMessage() {
  let internals = this._zod;
  return internals.message ?? (internals.message = JSON.stringify(internals.def, jsonStringifyReplacer, 2)), internals.message;
}
function _setMessage(value) {
  this._zod.message = value;
}
var _messageDesc = {
  get: _getMessage,
  set: _setMessage,
  enumerable: !0,
  configurable: !0
}, _issuesDesc = { value: void 0, enumerable: !1 }, _installedToString = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]), initializer = (inst, def) => {
  inst.name = "$ZodError", _issuesDesc.value = def, Object.defineProperty(inst, "issues", _issuesDesc), _issuesDesc.value = void 0, Object.defineProperty(inst, "message", _messageDesc);
  let proto = Object.getPrototypeOf(inst);
  _installedToString.has(proto) || (_installedToString.add(proto), Object.defineProperty(proto, "toString", {
    configurable: !0,
    enumerable: !1,
    get() {
      let value = () => this.message;
      return Object.defineProperty(this, "toString", { value, configurable: !0, writable: !0 }), value;
    },
    set(value) {
      Object.defineProperty(this, "toString", { value, configurable: !0, writable: !0 });
    }
  }));
}, $ZodError = $constructor("$ZodError", initializer), $ZodRealError = $constructor("$ZodError", initializer, void 0, {
  Parent: Error
});
function node(obj, key, make) {
  return Object.prototype.hasOwnProperty.call(obj, key) || (key === "__proto__" ? Object.defineProperty(obj, key, { value: make(), writable: !0, enumerable: !0, configurable: !0 }) : obj[key] = make()), obj[key];
}
function flattenError(error2, mapper = (issue2) => issue2.message) {
  let fieldErrors = {}, formErrors = [];
  for (let sub of error2.issues)
    sub.path.length > 0 ? node(fieldErrors, sub.path[0], () => []).push(mapper(sub)) : formErrors.push(mapper(sub));
  return { formErrors, fieldErrors };
}
function formatError(error2, mapper = (issue2) => issue2.message) {
  let fieldErrors = { _errors: [] }, processError = (error3, path = []) => {
    for (let issue2 of error3.issues)
      if (issue2.code === "invalid_union" && issue2.errors.length)
        issue2.errors.map((issues) => processError({ issues }, [...path, ...issue2.path]));
      else if (issue2.code === "invalid_key")
        processError({ issues: issue2.issues }, [...path, ...issue2.path]);
      else if (issue2.code === "invalid_element")
        processError({ issues: issue2.issues }, [...path, ...issue2.path]);
      else {
        let fullpath = [...path, ...issue2.path];
        if (fullpath.length === 0)
          fieldErrors._errors.push(mapper(issue2));
        else {
          let curr = fieldErrors, i = 0;
          for (; i < fullpath.length; ) {
            let el = fullpath[i], terminal = i === fullpath.length - 1;
            if (el === "_errors") {
              terminal && curr._errors.push(mapper(issue2)), i++;
              continue;
            }
            Object.prototype.hasOwnProperty.call(curr, el) || Object.defineProperty(curr, el, {
              value: { _errors: [] },
              enumerable: !0,
              writable: !0,
              configurable: !0
            });
            let node2 = curr[el];
            terminal && node2._errors.push(mapper(issue2)), curr = node2, i++;
          }
        }
      }
  };
  return processError(error2), fieldErrors;
}

// node_modules/zod/v4/core/parse.js
function finalizeParams(callee, params) {
  return { callee: params?.callee ?? callee, Err: params?.Err };
}
var _parse = (_Err) => {
  let fn = (schema, value, _ctx, _params) => {
    let ctx = _ctx ? { ..._ctx, async: !1 } : { async: !1 }, result = schema._zod.run({ value, issues: [] }, ctx);
    if (result instanceof Promise)
      throw new $ZodAsyncError();
    if (result.issues.length) {
      let e = new (_params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
      throw captureStackTrace(e, _params?.callee ?? fn), e;
    }
    return result.value;
  };
  return fn;
};
var _parseAsync = (_Err) => {
  let fn = async (schema, value, _ctx, params) => {
    let ctx = _ctx ? { ..._ctx, async: !0 } : { async: !0 }, result = schema._zod.run({ value, issues: [] }, ctx);
    if (result instanceof Promise && (result = await result), result.issues.length) {
      let e = new (params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
      throw captureStackTrace(e, params?.callee ?? fn), e;
    }
    return result.value;
  };
  return fn;
};
var _safeParse = (_Err) => (schema, value, _ctx) => {
  let ctx = _ctx ? { ..._ctx, async: !1 } : { async: !1 }, result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    throw new $ZodAsyncError();
  return result.issues.length ? failure(_Err, result.issues, ctx) : { success: !0, data: result.value };
};
function failure(Err, issues, ctx) {
  let error2;
  return {
    success: !1,
    get error() {
      return error2 || (error2 = new Err(issues.map((iss) => finalizeIssue(iss, ctx, config()))), issues = void 0, ctx = void 0), error2;
    },
    set error(e) {
      error2 = e, issues = void 0, ctx = void 0;
    }
  };
}
var _safeParseAsync = (_Err) => async (schema, value, _ctx) => {
  let ctx = _ctx ? { ..._ctx, async: !0 } : { async: !0 }, result = schema._zod.run({ value, issues: [] }, ctx);
  return result instanceof Promise && (result = await result), result.issues.length ? failure(_Err, result.issues, ctx) : { success: !0, data: result.value };
};
var COMPILE_INVALID = /* @__PURE__ */ Symbol.for("zod.compile.invalid"), COMPILE_FALLBACK = /* @__PURE__ */ Symbol.for("zod.compile.fallback"), validate = ((schema, value, _ctx) => {
  let validator = schema._zod.bag.validator;
  if (validator !== void 0) {
    if (validator(value) !== COMPILE_INVALID)
      return !0;
    if (validator.definite === !0 && _ctx === void 0)
      return !1;
  }
  return validateFallback(schema, value, _ctx);
});
function validateFallback(schema, value, _ctx) {
  let ctx = _ctx ? { ..._ctx, async: !1, abortEarly: !0 } : { async: !1, abortEarly: !0 }, fallbackRun = schema._zod.bag.fallbackRun, result;
  if (fallbackRun ? (ctx[COMPILE_FALLBACK] = !0, result = fallbackRun({ value, issues: [] }, ctx)) : result = schema._zod.run({ value, issues: [] }, ctx), result instanceof Promise)
    throw new $ZodAsyncError();
  return result.issues.length === 0;
}
var validateAsync = async (schema, value, _ctx) => {
  let ctx = _ctx ? { ..._ctx, async: !0, abortEarly: !0 } : { async: !0, abortEarly: !0 }, result = schema._zod.run({ value, issues: [] }, ctx);
  return result instanceof Promise && (result = await result), result.issues.length === 0;
}, _encode = (_Err) => {
  let parse3 = _parse(_Err), fn = (schema, value, _ctx, _params) => {
    let ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
    return parse3(schema, value, ctx, finalizeParams(fn, _params));
  };
  return fn;
};
var _decode = (_Err) => {
  let parse3 = _parse(_Err), fn = (schema, value, _ctx, _params) => parse3(schema, value, _ctx, finalizeParams(fn, _params));
  return fn;
};
var _encodeAsync = (_Err) => {
  let parseAsync2 = _parseAsync(_Err), fn = async (schema, value, _ctx, _params) => {
    let ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
    return await parseAsync2(schema, value, ctx, finalizeParams(fn, _params));
  };
  return fn;
};
var _decodeAsync = (_Err) => {
  let parseAsync2 = _parseAsync(_Err), fn = async (schema, value, _ctx, _params) => await parseAsync2(schema, value, _ctx, finalizeParams(fn, _params));
  return fn;
};
var _safeEncode = (_Err) => (schema, value, _ctx) => {
  let ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _safeParse(_Err)(schema, value, ctx);
};
var _safeDecode = (_Err) => (schema, value, _ctx) => _safeParse(_Err)(schema, value, _ctx);
var _safeEncodeAsync = (_Err) => async (schema, value, _ctx) => {
  let ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _safeParseAsync(_Err)(schema, value, ctx);
};
var _safeDecodeAsync = (_Err) => async (schema, value, _ctx) => _safeParseAsync(_Err)(schema, value, _ctx);

// node_modules/zod/v4/core/regexes.js
var cuid = /^[cC][0-9a-z]{6,}$/, cuid2 = /^[0-9a-z]+$/, ulid = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/, xid = /^[0-9a-vA-V]{20}$/, ksuid = /^[A-Za-z0-9]{27}$/, nanoid = /^[a-zA-Z0-9_-]{21}$/;
function nanoidOfLength(length) {
  return new RegExp(`^[a-zA-Z0-9_-]{${length}}$`);
}
var duration = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/;
var guid = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, uuid = (version2) => version2 ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${version2}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/;
var email = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;
var _emoji = "^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";
function emoji() {
  return new RegExp(_emoji, "u");
}
var ipv4 = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, ipv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/;
var cidrv4 = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, cidrv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, base64 = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, base64url = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/;
var httpProtocol = /^https?$/, e164 = /^\+[1-9]\d{6,14}$/;
var dateSource = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";
function anchor(source2) {
  return new RegExp(`^${source2}$`);
}
var date = /* @__PURE__ */ anchor(dateSource);
function timeSource(args) {
  let hhmm = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof args.precision == "number" ? args.precision === -1 ? `${hhmm}` : args.precision === 0 ? `${hhmm}:[0-5]\\d` : `${hhmm}:[0-5]\\d\\.\\d{${args.precision}}` : args.seconds ? `${hhmm}:[0-5]\\d(?:\\.\\d+)?` : `${hhmm}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function time(args) {
  return new RegExp(`^${timeSource(args)}$`);
}
function datetime(args) {
  let opts = ["Z"];
  args.offset && opts.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
  let qualified = `${timeSource({ precision: args.precision, seconds: !0 })}(?:${opts.join("|")})`, timeRegex = args.local ? `${qualified}|${timeSource({ precision: args.precision })}` : qualified;
  return new RegExp(`^${dateSource}T(?:${timeRegex})$`);
}
var anyString = /^[\s\S]{0,}$/;
var integer = /^-?\d+$/, number = /^-?\d+(?:\.\d+)?$/;
var _null = /^null$/i;
var lowercase = /^[^A-Z]*$/, uppercase = /^[^a-z]*$/;

// node_modules/zod/v4/core/checks.js
var $ZodCheck = /* @__PURE__ */ $constructor("$ZodCheck", (inst, def) => {
  var _a3;
  inst._zod ?? (inst._zod = {}), inst._zod.def = def, (_a3 = inst._zod).onattach ?? (_a3.onattach = []);
});
var _whenHasLength = (payload) => {
  let val = payload.value;
  return !nullish(val) && val.length !== void 0;
}, numericOriginMap = {
  number: "number",
  bigint: "bigint",
  object: "date"
}, $ZodCheckLessThan = /* @__PURE__ */ $constructor("$ZodCheckLessThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  let origin = numericOriginMap[typeof def.value];
  inst._zod.check = (payload) => {
    (def.inclusive ? payload.value <= def.value : payload.value < def.value) || payload.issues.push({
      origin: numericOriginMap[typeof payload.value] ?? origin,
      code: "too_big",
      maximum: typeof def.value == "object" ? def.value.getTime() : def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
}), $ZodCheckGreaterThan = /* @__PURE__ */ $constructor("$ZodCheckGreaterThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  let origin = numericOriginMap[typeof def.value];
  inst._zod.check = (payload) => {
    (def.inclusive ? payload.value >= def.value : payload.value > def.value) || payload.issues.push({
      origin: numericOriginMap[typeof payload.value] ?? origin,
      code: "too_small",
      minimum: typeof def.value == "object" ? def.value.getTime() : def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
}), $ZodCheckMultipleOf = /* @__PURE__ */ $constructor("$ZodCheckMultipleOf", (inst, def) => {
  $ZodCheck.init(inst, def), inst._zod.check = (payload) => {
    if (typeof payload.value != typeof def.value)
      throw new Error("Cannot mix number and bigint in multiple_of check.");
    (typeof payload.value == "bigint" ? (
      // `value % 0n` throws, and nothing is a multiple of zero — the number branch already fails this way via NaN
      def.value !== BigInt(0) && payload.value % def.value === BigInt(0)
    ) : floatSafeRemainder(payload.value, def.value) === 0) || payload.issues.push({
      origin: typeof payload.value,
      code: "not_multiple_of",
      divisor: def.value,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
}), $ZodCheckNumberFormat = /* @__PURE__ */ $constructor("$ZodCheckNumberFormat", (inst, def) => {
  $ZodCheck.init(inst, def), def.format = def.format || "float64";
  let isInt = def.format?.includes("int"), origin = isInt ? "int" : "number", [minimum, maximum] = NUMBER_FORMAT_RANGES[def.format];
  inst._zod.check = (payload) => {
    let input = payload.value;
    if (isInt) {
      if (!Number.isInteger(input)) {
        payload.issues.push({
          expected: origin,
          format: def.format,
          code: "invalid_type",
          continue: !1,
          input,
          inst
        });
        return;
      }
      if (!Number.isSafeInteger(input)) {
        input > 0 ? payload.issues.push({
          input,
          code: "too_big",
          maximum: Number.MAX_SAFE_INTEGER,
          note: "Integers must be within the safe integer range.",
          inst,
          origin,
          inclusive: !0,
          continue: !def.abort
        }) : payload.issues.push({
          input,
          code: "too_small",
          minimum: Number.MIN_SAFE_INTEGER,
          note: "Integers must be within the safe integer range.",
          inst,
          origin,
          inclusive: !0,
          continue: !def.abort
        });
        return;
      }
    }
    input < minimum && payload.issues.push({
      origin: "number",
      input,
      code: "too_small",
      minimum,
      inclusive: !0,
      inst,
      continue: !def.abort
    }), input > maximum && payload.issues.push({
      origin: "number",
      input,
      code: "too_big",
      maximum,
      inclusive: !0,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMaxLength = /* @__PURE__ */ $constructor("$ZodCheckMaxLength", (inst, def) => {
  var _a3;
  $ZodCheck.init(inst, def), (_a3 = inst._zod.def).when ?? (_a3.when = _whenHasLength), inst._zod.check = (payload) => {
    let input = payload.value, units = input.length;
    if ((typeof input == "string" && units > def.maximum ? codePointLength(input) : units) <= def.maximum)
      return;
    let origin = getLengthableOrigin(input);
    payload.issues.push({
      origin,
      code: "too_big",
      maximum: def.maximum,
      inclusive: !0,
      input,
      inst,
      continue: !def.abort
    });
  };
}), $ZodCheckMinLength = /* @__PURE__ */ $constructor("$ZodCheckMinLength", (inst, def) => {
  var _a3;
  $ZodCheck.init(inst, def), (_a3 = inst._zod.def).when ?? (_a3.when = _whenHasLength), inst._zod.check = (payload) => {
    let input = payload.value, units = input.length;
    if ((typeof input == "string" && units >= def.minimum && units < def.minimum * 2 ? codePointLength(input) : units) >= def.minimum)
      return;
    let origin = getLengthableOrigin(input);
    payload.issues.push({
      origin,
      code: "too_small",
      minimum: def.minimum,
      inclusive: !0,
      input,
      inst,
      continue: !def.abort
    });
  };
}), $ZodCheckLengthEquals = /* @__PURE__ */ $constructor("$ZodCheckLengthEquals", (inst, def) => {
  var _a3;
  $ZodCheck.init(inst, def), (_a3 = inst._zod.def).when ?? (_a3.when = _whenHasLength), inst._zod.check = (payload) => {
    let input = payload.value, units = input.length, length = typeof input == "string" && units >= def.length && units <= def.length * 2 ? codePointLength(input) : units;
    if (length === def.length)
      return;
    let origin = getLengthableOrigin(input), tooBig = length > def.length;
    payload.issues.push({
      origin,
      ...tooBig ? { code: "too_big", maximum: def.length } : { code: "too_small", minimum: def.length },
      inclusive: !0,
      exact: !0,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
}), $ZodCheckStringFormat = /* @__PURE__ */ $constructor("$ZodCheckStringFormat", (inst, def) => {
  var _a3, _b;
  $ZodCheck.init(inst, def), def.pattern ? (_a3 = inst._zod).check ?? (_a3.check = (payload) => {
    def.pattern.lastIndex = 0, !def.pattern.test(payload.value) && payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: def.format,
      input: payload.value,
      ...def.pattern ? { pattern: def.pattern.toString() } : {},
      inst,
      continue: !def.abort
    });
  }) : (_b = inst._zod).check ?? (_b.check = () => {
  });
}), $ZodCheckRegex = /* @__PURE__ */ $constructor("$ZodCheckRegex", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def), inst._zod.check = (payload) => {
    def.pattern.lastIndex = 0, !def.pattern.test(payload.value) && payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "regex",
      input: payload.value,
      pattern: def.pattern.toString(),
      inst,
      continue: !def.abort
    });
  };
}), $ZodCheckLowerCase = /* @__PURE__ */ $constructor("$ZodCheckLowerCase", (inst, def) => {
  def.pattern ?? (def.pattern = lowercase), $ZodCheckStringFormat.init(inst, def);
}), $ZodCheckUpperCase = /* @__PURE__ */ $constructor("$ZodCheckUpperCase", (inst, def) => {
  def.pattern ?? (def.pattern = uppercase), $ZodCheckStringFormat.init(inst, def);
}), $ZodCheckIncludes = /* @__PURE__ */ $constructor("$ZodCheckIncludes", (inst, def) => {
  $ZodCheck.init(inst, def);
  let escapedRegex = escapeRegex(def.includes), pattern = new RegExp(typeof def.position == "number" ? `^.{${def.position},}${escapedRegex}` : escapedRegex);
  def.pattern = pattern, inst._zod.check = (payload) => {
    payload.value.includes(def.includes, def.position) || payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "includes",
      includes: def.includes,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
}), $ZodCheckStartsWith = /* @__PURE__ */ $constructor("$ZodCheckStartsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  let pattern = new RegExp(`^${escapeRegex(def.prefix)}.*`);
  def.pattern ?? (def.pattern = pattern), inst._zod.check = (payload) => {
    payload.value.startsWith(def.prefix) || payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "starts_with",
      prefix: def.prefix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
}), $ZodCheckEndsWith = /* @__PURE__ */ $constructor("$ZodCheckEndsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  let pattern = new RegExp(`.*${escapeRegex(def.suffix)}$`);
  def.pattern ?? (def.pattern = pattern), inst._zod.check = (payload) => {
    payload.value.endsWith(def.suffix) || payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "ends_with",
      suffix: def.suffix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckOverwrite = /* @__PURE__ */ $constructor("$ZodCheckOverwrite", (inst, def) => {
  $ZodCheck.init(inst, def), inst._zod.check = (payload) => {
    payload.value = def.tx(payload.value);
  };
});

// node_modules/zod/v4/core/doc.js
var Doc = class {
  constructor(args = [], closed = {}) {
    this.content = [], this.indent = 0, this.args = args, this.closed = closed;
  }
  // the compiler catches a child's throw and keeps writing into this doc, so the indent has to unwind with it
  indented(fn) {
    this.indent += 1;
    try {
      fn(this);
    } finally {
      this.indent -= 1;
    }
  }
  write(arg) {
    if (typeof arg == "function") {
      arg(this, { execution: "sync" }), arg(this, { execution: "async" });
      return;
    }
    let lines = arg.split(`
`).filter((x) => x), minIndent = Math.min(...lines.map((x) => x.length - x.trimStart().length)), dedented = lines.map((x) => x.slice(minIndent)).map((x) => " ".repeat(this.indent * 2) + x);
    for (let line2 of dedented)
      this.content.push(line2);
  }
  compile() {
    let F = Function, content = this?.content ?? [""];
    return new F(...Object.keys(this.closed), `return function (${this.args.join(", ")}) {
${content.join(`
`)}
};`)(...Object.values(this.closed));
  }
};

// node_modules/zod/v4/core/versions.js
var version = {
  major: 4,
  minor: 6,
  patch: 7
};

// node_modules/zod/v4/core/schemas.js
var $ZodType = /* @__PURE__ */ $constructor("$ZodType", (inst, def) => {
  var _a3;
  inst ?? (inst = {}), inst._zod.def = def, inst._zod.bag = inst._zod.bag || {}, inst._zod.version = version;
  let defChecks = inst._zod.def.checks, checks = inst._zod.traits.has("$ZodCheck") ? [inst, ...defChecks ?? []] : defChecks?.length ? [...defChecks] : [];
  for (let ch of checks)
    for (let fn of ch._zod.onattach)
      fn(inst);
  if (checks.length === 0)
    (_a3 = inst._zod).deferred ?? (_a3.deferred = []), inst._zod.deferred?.push(() => {
      inst._zod.run = inst._zod.parse;
    });
  else {
    let runChecks = (payload, checks2, ctx) => {
      if (payload.memo)
        return payload;
      let isAborted = aborted(payload), asyncResult;
      for (let ch of checks2) {
        if (ch._zod.def.when) {
          if (explicitlyAborted(payload) || !ch._zod.def.when(payload))
            continue;
        } else if (isAborted)
          continue;
        let currLen = payload.issues.length, _ = ch._zod.check(payload);
        if (_ instanceof Promise && ctx?.async === !1)
          throw new $ZodAsyncError();
        if (asyncResult || _ instanceof Promise)
          asyncResult = (asyncResult ?? Promise.resolve()).then(async () => {
            await _, payload.issues.length !== currLen && (attachSchema(payload.issues, currLen, inst), isAborted || (isAborted = aborted(payload, currLen)));
          });
        else {
          if (payload.issues.length === currLen)
            continue;
          attachSchema(payload.issues, currLen, inst), isAborted || (isAborted = aborted(payload, currLen));
        }
      }
      return asyncResult ? asyncResult.then(() => payload) : payload;
    }, handleCanaryResult = (canary, payload, ctx) => {
      if (aborted(canary))
        return canary.aborted = !0, canary;
      let checkResult = runChecks(payload, checks, ctx);
      if (checkResult instanceof Promise) {
        if (ctx.async === !1)
          throw new $ZodAsyncError();
        return checkResult.then((checkResult2) => inst._zod.parse(checkResult2, ctx));
      }
      return inst._zod.parse(checkResult, ctx);
    };
    inst._zod.run = (payload, ctx) => {
      if (ctx.skipChecks)
        return inst._zod.parse(payload, ctx);
      if (ctx.direction === "backward") {
        let canary = inst._zod.parse({ value: payload.value, issues: [] }, { ...ctx, skipChecks: !0 });
        return canary instanceof Promise ? canary.then((canary2) => handleCanaryResult(canary2, payload, ctx)) : handleCanaryResult(canary, payload, ctx);
      }
      let result = inst._zod.parse(payload, ctx);
      if (result instanceof Promise) {
        if (ctx.async === !1)
          throw new $ZodAsyncError();
        return result.then((result2) => runChecks(result2, checks, ctx));
      }
      return runChecks(result, checks, ctx);
    };
  }
}, {
  // Wrappers extend this by installing a richer factory over it; reading it eagerly would defeat the laziness.
  get "~standard"() {
    return hide(this, "~standard", standardProps(this));
  },
  set "~standard"(value) {
    own(this, "~standard", value);
  }
}), toStandardResult = (r, ctx) => r.issues.length ? { issues: r.issues.map((iss) => finalizeIssue(iss, ctx, config())) } : { value: r.value };
async function validateAsync2(inst, value) {
  let ctx = { async: !0 };
  return toStandardResult(await inst._zod.run({ value, issues: [] }, ctx), ctx);
}
function standardProps(inst) {
  return {
    validate: (value) => {
      let ctx = { async: !1 };
      try {
        let r = inst._zod.run({ value, issues: [] }, ctx);
        if (!(r instanceof Promise))
          return toStandardResult(r, ctx);
      } catch {
      }
      return validateAsync2(inst, value);
    },
    vendor: "zod",
    version: 1
  };
}
var $ZodString = /* @__PURE__ */ $constructor("$ZodString", (inst, def) => {
  $ZodType.init(inst, def), inst._zod.pattern = def.pattern ?? anyString, inst._zod.parse = (payload, _) => {
    if (def.coerce)
      try {
        payload.value = String(payload.value);
      } catch {
      }
    return typeof payload.value == "string" || payload.issues.push({
      expected: "string",
      code: "invalid_type",
      input: payload.value,
      inst
    }), payload;
  };
}), $ZodStringFormat = /* @__PURE__ */ $constructor("$ZodStringFormat", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def), $ZodString.init(inst, def);
}), $ZodGUID = /* @__PURE__ */ $constructor("$ZodGUID", (inst, def) => {
  def.pattern ?? (def.pattern = guid), $ZodStringFormat.init(inst, def);
}), $ZodUUID = /* @__PURE__ */ $constructor("$ZodUUID", (inst, def) => {
  if (def.version) {
    let v = {
      v1: 1,
      v2: 2,
      v3: 3,
      v4: 4,
      v5: 5,
      v6: 6,
      v7: 7,
      v8: 8
    }[def.version];
    if (v === void 0)
      throw new Error(`Invalid UUID version: "${def.version}"`);
    def.pattern ?? (def.pattern = uuid(v));
  } else
    def.pattern ?? (def.pattern = uuid());
  $ZodStringFormat.init(inst, def);
}), $ZodEmail = /* @__PURE__ */ $constructor("$ZodEmail", (inst, def) => {
  def.pattern ?? (def.pattern = email), $ZodStringFormat.init(inst, def);
}), URL_BAD_FORMAT = 1, URL_UNPARSEABLE = 2;
function canParseURL(input) {
  try {
    return typeof URL < "u" && typeof URL.canParse == "function" ? URL.canParse(input) : (new URL(input), !0);
  } catch {
    return !1;
  }
}
function validateURL(trimmed, def) {
  return !("normalize" in def) && !("hostname" in def) && !("protocol" in def) ? canParseURL(trimmed) || URL_UNPARSEABLE : parseURLObject(trimmed, def);
}
function parseURLObject(trimmed, def) {
  if (!def.normalize && def.protocol?.source === httpProtocol.source && !/^https?:\/\//i.test(trimmed))
    return URL_BAD_FORMAT;
  try {
    if (typeof URL < "u") {
      let URLStatic = URL;
      if (typeof URLStatic.parse == "function")
        return URLStatic.parse(trimmed) ?? URL_UNPARSEABLE;
    }
    return new URL(trimmed);
  } catch {
    return URL_UNPARSEABLE;
  }
}
var asciiTabOrNewline = /[\t\n\r]/g;
function stripTabAndNewline(value) {
  return value.replace(asciiTabOrNewline, "");
}
function urlHostnameOk(url2, hostname) {
  return hostname.lastIndex = 0, hostname.test(url2.hostname);
}
function urlProtocolOk(url2, protocol) {
  return protocol.lastIndex = 0, protocol.test(url2.protocol.endsWith(":") ? url2.protocol.slice(0, -1) : url2.protocol);
}
var $ZodURL = /* @__PURE__ */ $constructor("$ZodURL", (inst, def) => {
  $ZodStringFormat.init(inst, def), inst._zod.check = (payload) => {
    try {
      let trimmed = payload.value.trim(), url2 = validateURL(trimmed, def);
      if (url2 === URL_BAD_FORMAT) {
        payload.issues.push({
          code: "invalid_format",
          format: "url",
          note: "Invalid URL format",
          input: payload.value,
          inst,
          continue: !def.abort
        });
        return;
      }
      if (url2 === URL_UNPARSEABLE) {
        payload.issues.push({
          code: "invalid_format",
          format: "url",
          input: payload.value,
          inst,
          continue: !def.abort
        });
        return;
      }
      if (url2 === !0) {
        payload.value = stripTabAndNewline(trimmed);
        return;
      }
      def.hostname && !urlHostnameOk(url2, def.hostname) && payload.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid hostname",
        pattern: def.hostname.source,
        input: payload.value,
        inst,
        continue: !def.abort
      }), def.protocol && !urlProtocolOk(url2, def.protocol) && payload.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid protocol",
        pattern: def.protocol.source,
        input: payload.value,
        inst,
        continue: !def.abort
      }), payload.value = def.normalize ? url2.href : stripTabAndNewline(trimmed);
      return;
    } catch {
      payload.issues.push({
        code: "invalid_format",
        format: "url",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
}), $ZodEmoji = /* @__PURE__ */ $constructor("$ZodEmoji", (inst, def) => {
  def.pattern ?? (def.pattern = emoji()), $ZodStringFormat.init(inst, def);
}), $ZodNanoID = /* @__PURE__ */ $constructor("$ZodNanoID", (inst, def) => {
  if (def.length !== void 0 && (!Number.isInteger(def.length) || def.length < 1))
    throw new Error(`Invalid nanoid length: ${def.length}`);
  def.pattern ?? (def.pattern = def.length === void 0 ? nanoid : nanoidOfLength(def.length)), $ZodStringFormat.init(inst, def);
}), $ZodCUID = /* @__PURE__ */ $constructor("$ZodCUID", (inst, def) => {
  def.pattern ?? (def.pattern = cuid), $ZodStringFormat.init(inst, def);
}), $ZodCUID2 = /* @__PURE__ */ $constructor("$ZodCUID2", (inst, def) => {
  def.pattern ?? (def.pattern = cuid2), $ZodStringFormat.init(inst, def);
}), $ZodULID = /* @__PURE__ */ $constructor("$ZodULID", (inst, def) => {
  def.pattern ?? (def.pattern = ulid), $ZodStringFormat.init(inst, def);
}), $ZodXID = /* @__PURE__ */ $constructor("$ZodXID", (inst, def) => {
  def.pattern ?? (def.pattern = xid), $ZodStringFormat.init(inst, def);
}), $ZodKSUID = /* @__PURE__ */ $constructor("$ZodKSUID", (inst, def) => {
  def.pattern ?? (def.pattern = ksuid), $ZodStringFormat.init(inst, def);
}), $ZodISODateTime = /* @__PURE__ */ $constructor("$ZodISODateTime", (inst, def) => {
  def.pattern ?? (def.pattern = datetime(def)), $ZodStringFormat.init(inst, def);
}), $ZodISODate = /* @__PURE__ */ $constructor("$ZodISODate", (inst, def) => {
  def.pattern ?? (def.pattern = date), $ZodStringFormat.init(inst, def);
}), $ZodISOTime = /* @__PURE__ */ $constructor("$ZodISOTime", (inst, def) => {
  def.pattern ?? (def.pattern = time(def)), $ZodStringFormat.init(inst, def);
}), $ZodISODuration = /* @__PURE__ */ $constructor("$ZodISODuration", (inst, def) => {
  def.pattern ?? (def.pattern = duration), $ZodStringFormat.init(inst, def);
}), $ZodIPv4 = /* @__PURE__ */ $constructor("$ZodIPv4", (inst, def) => {
  def.pattern ?? (def.pattern = ipv4), $ZodStringFormat.init(inst, def);
}), ipv6Alphabet = /^[0-9a-fA-F:.]+$/;
function isValidIPv6(value) {
  return ipv6Alphabet.test(value) ? canParseURL(`http://[${value}]`) : !1;
}
var $ZodIPv6 = /* @__PURE__ */ $constructor("$ZodIPv6", (inst, def) => {
  def.pattern ?? (def.pattern = ipv6), $ZodStringFormat.init(inst, def), inst._zod.check = (payload) => {
    isValidIPv6(payload.value) || payload.issues.push({
      code: "invalid_format",
      format: "ipv6",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCIDRv4 = /* @__PURE__ */ $constructor("$ZodCIDRv4", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv4), $ZodStringFormat.init(inst, def);
});
function isValidCIDRv6(value) {
  let parts = value.split("/");
  if (parts.length !== 2)
    return !1;
  let [address, prefix] = parts;
  if (!prefix)
    return !1;
  let prefixNum = Number(prefix);
  return `${prefixNum}` !== prefix || prefixNum < 0 || prefixNum > 128 ? !1 : isValidIPv6(address);
}
var $ZodCIDRv6 = /* @__PURE__ */ $constructor("$ZodCIDRv6", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv6), $ZodStringFormat.init(inst, def), inst._zod.check = (payload) => {
    isValidCIDRv6(payload.value) || payload.issues.push({
      code: "invalid_format",
      format: "cidrv6",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
function isValidBase64(data) {
  if (data === "")
    return !0;
  if (/\s/.test(data) || data.length % 4 !== 0)
    return !1;
  try {
    return atob(data), !0;
  } catch {
    return !1;
  }
}
var base64Charset = /^[0-9a-zA-Z+/]*={0,2}$/, $ZodBase64 = /* @__PURE__ */ $constructor("$ZodBase64", (inst, def) => {
  def.pattern ?? (def.pattern = base64Charset), $ZodStringFormat.init(inst, def), inst._zod.check = (payload) => {
    isValidBase64(payload.value) || payload.issues.push({
      code: "invalid_format",
      format: "base64",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
}), base64urlCharset = /^[A-Za-z0-9_-]*$/;
function isValidBase64URL(data) {
  if (!base64urlCharset.test(data))
    return !1;
  let base642 = data.replace(/[-_]/g, (c) => c === "-" ? "+" : "/"), padded = base642.padEnd(Math.ceil(base642.length / 4) * 4, "=");
  return isValidBase64(padded);
}
var $ZodBase64URL = /* @__PURE__ */ $constructor("$ZodBase64URL", (inst, def) => {
  def.pattern ?? (def.pattern = base64urlCharset), $ZodStringFormat.init(inst, def), inst._zod.check = (payload) => {
    isValidBase64URL(payload.value) || payload.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
}), $ZodE164 = /* @__PURE__ */ $constructor("$ZodE164", (inst, def) => {
  def.pattern ?? (def.pattern = e164), $ZodStringFormat.init(inst, def);
});
function isValidJWT(token, algorithm = null) {
  try {
    let tokensParts = token.split(".");
    if (tokensParts.length !== 3)
      return !1;
    let [header] = tokensParts;
    if (!header)
      return !1;
    let parsedHeader = JSON.parse(atob(header));
    return !("typ" in parsedHeader && parsedHeader?.typ !== "JWT" || !parsedHeader.alg || algorithm && (!("alg" in parsedHeader) || parsedHeader.alg !== algorithm));
  } catch {
    return !1;
  }
}
var $ZodJWT = /* @__PURE__ */ $constructor("$ZodJWT", (inst, def) => {
  $ZodStringFormat.init(inst, def), inst._zod.check = (payload) => {
    isValidJWT(payload.value, def.alg) || payload.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodNumber = /* @__PURE__ */ $constructor("$ZodNumber", (inst, def) => {
  $ZodType.init(inst, def), inst._zod.pattern = number, inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = Number(payload.value);
      } catch {
      }
    let input = payload.value;
    if (typeof input == "number" && !Number.isNaN(input) && Number.isFinite(input))
      return payload;
    let received = typeof input == "number" ? Number.isNaN(input) ? "NaN" : Number.isFinite(input) ? void 0 : String(input) : void 0;
    return payload.issues.push({
      expected: "number",
      code: "invalid_type",
      input,
      inst,
      ...received ? { received } : {}
    }), payload;
  };
}), $ZodNumberFormat = /* @__PURE__ */ $constructor("$ZodNumberFormat", (inst, def) => {
  $ZodCheckNumberFormat.init(inst, def), $ZodNumber.init(inst, def);
});
var $ZodNull = /* @__PURE__ */ $constructor("$ZodNull", (inst, def) => {
  $ZodType.init(inst, def), inst._zod.pattern = _null, inst._zod.values = /* @__PURE__ */ new Set([null]), inst._zod.parse = (payload, _ctx) => {
    let input = payload.value;
    return input === null || payload.issues.push({
      expected: "null",
      code: "invalid_type",
      input,
      inst
    }), payload;
  };
});
var $ZodUnknown = /* @__PURE__ */ $constructor("$ZodUnknown", (inst, def) => {
  $ZodType.init(inst, def), inst._zod.parse = (payload) => payload;
}), $ZodNever = /* @__PURE__ */ $constructor("$ZodNever", (inst, def) => {
  $ZodType.init(inst, def), inst._zod.parse = (payload, _ctx) => (payload.issues.push({
    expected: "never",
    code: "invalid_type",
    input: payload.value,
    inst
  }), payload);
});
function capSize(inst, size) {
  let caps = sizeCaps(inst._zod.def.checks);
  if (!caps.length)
    return;
  let cap = Math.min(...caps.map((c) => c[0])), parse3 = inst._zod.parse;
  inst._zod.parse = (payload, ctx) => {
    let n = size(payload.value);
    if (n > cap && !ctx?.skipChecks && ctx?.direction !== "backward") {
      for (let [max, ch] of sizeCaps(inst._zod.def.checks))
        if (n > max && ch._zod.def.when(payload)) {
          let start = payload.issues.length;
          return ch._zod.check(payload), payload.issues[start].continue = !1, attachSchema(payload.issues, start, inst), payload;
        }
    }
    return parse3(payload, ctx);
  };
}
var arraySize = (input) => Array.isArray(input) ? input.length : -1;
function handleArrayResult(result, final, index) {
  result.issues.length && final.issues.push(...prefixIssues(index, result.issues)), final.value[index] = result.value;
}
var $ZodArray = /* @__PURE__ */ $constructor("$ZodArray", (inst, def) => {
  $ZodType.init(inst, def);
  let memo2 = globalConfig.memoizer;
  memo2?.attach(inst), inst._zod.parse = (payload, ctx) => {
    let input = payload.value;
    if (!Array.isArray(input))
      return payload.issues.push({
        expected: "array",
        code: "invalid_type",
        input,
        inst
      }), payload;
    payload.value = memo2 ? memo2.alloc(inst, payload, Array(input.length), ctx) : Array(input.length);
    let proms = [], abortEarly = ctx?.abortEarly;
    for (let i = 0; i < input.length; i++) {
      let item = input[i], result = def.element._zod.run({
        value: item,
        issues: []
      }, ctx);
      if (result instanceof Promise)
        proms.push(result.then((result2) => handleArrayResult(result2, payload, i)));
      else if (handleArrayResult(result, payload, i), abortEarly && result.issues.length !== 0 && aborted(result))
        break;
    }
    return proms.length ? Promise.all(proms).then(() => payload) : payload;
  }, capSize(inst, arraySize);
});
function handlePropertyResult(result, final, key, input, optin, optout) {
  let isPresent = key in input, isOptionalOut = optout === "optional";
  if (!(!isPresent && isOptionalOut && optin === "optional")) {
    if (result.issues.length) {
      if (optin !== void 0 && isOptionalOut && !isPresent)
        return;
      final.issues.push(...prefixIssues(key, result.issues));
    }
    if (!isPresent && optin === void 0) {
      result.issues.length || final.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: void 0,
        path: [key]
      });
      return;
    }
    result.value === void 0 ? (isPresent || optin === "defaulted" && !isOptionalOut) && (final.value[key] = void 0) : final.value[key] = result.value;
  }
}
var NO_SYMBOL_KEYS = [];
function normalizeDef(def) {
  let keys = Object.keys(def.shape), ownSymbols = Object.getOwnPropertySymbols(def.shape), symbolKeys = ownSymbols.length ? ownSymbols : NO_SYMBOL_KEYS, allKeys = symbolKeys.length ? [...keys, ...symbolKeys] : keys;
  for (let k of allKeys)
    if (!def.shape?.[k]?._zod?.traits?.has("$ZodType"))
      throw new Error(`Invalid element at key "${String(k)}": expected a Zod schema`);
  let okeys = optionalKeys(def.shape);
  return {
    ...def,
    allKeys,
    symbolKeys,
    // string-only: handleCatchall matches it against `for...in`, which never yields a symbol
    keySet: new Set(keys),
    numKeys: keys.length,
    optionalKeys: new Set(okeys)
  };
}
function handleCatchall(proms, input, payload, ctx, def, inst, abortEarly) {
  let unrecognized = [], keySet = def.keySet, _catchall = def.catchall._zod, t = _catchall.def.type, optin = _catchall.optin, optout = _catchall.optout, seen = 0;
  for (let key in input) {
    if (abortEarly && payload.issues.length !== seen) {
      if (aborted(payload, seen))
        break;
      seen = payload.issues.length;
    }
    if (keySet.has(key))
      continue;
    if (key === "__proto__") {
      t === "never" && unrecognized.push(key);
      continue;
    }
    if (t === "never") {
      unrecognized.push(key);
      continue;
    }
    let r = _catchall.run({ value: input[key], issues: [] }, ctx);
    r instanceof Promise ? proms.push(r.then((r2) => handlePropertyResult(r2, payload, key, input, optin, optout))) : handlePropertyResult(r, payload, key, input, optin, optout);
  }
  return unrecognized.length && payload.issues.push({
    code: "unrecognized_keys",
    keys: unrecognized,
    input,
    inst,
    // Describes the shape of the input, not the validity of the parsed value, so it never aborts. The parse still fails; the schema's own checks just get to run first, and an enclosing intersection can reconcile the key against a sibling operand.
    continue: !0
  }), proms.length ? Promise.all(proms).then(() => payload) : payload;
}
var $ZodObject = /* @__PURE__ */ $constructor("$ZodObject", (inst, def) => {
  $ZodType.init(inst, def);
  let desc = Object.getOwnPropertyDescriptor(def, "shape"), sh = desc?.get ? desc.get.raw : def.shape ?? {};
  if (sh) {
    let get = () => {
      let newSh = { ...sh };
      return Object.defineProperty(def, "shape", { value: newSh }), get.raw = newSh, newSh;
    };
    get.raw = sh, Object.defineProperty(def, "shape", { get });
  }
  let _normalized = cached(() => normalizeDef(def));
  defineLazyInternal(inst, "propValues", (zod) => {
    let shape = zod.def.shape, propValues = {};
    for (let key in shape) {
      let field = shape[key]._zod;
      if (field.values) {
        Object.prototype.hasOwnProperty.call(propValues, key) || assignProp(propValues, key, /* @__PURE__ */ new Set());
        for (let v of field.values)
          propValues[key].add(v);
        field.optin !== void 0 && propValues[key].add(void 0);
      }
    }
    return propValues;
  });
  let isObject2 = isObject, catchall = def.catchall, value, memo2 = globalConfig.memoizer;
  memo2?.attach(inst), inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    let input = payload.value;
    if (!isObject2(input))
      return payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input,
        inst
      }), payload;
    payload.value = memo2 ? memo2.alloc(inst, payload, {}, ctx) : {};
    let proms = [], shape = value.shape, abortEarly = ctx?.abortEarly, seen = payload.issues.length;
    for (let key of value.allKeys) {
      if (abortEarly && payload.issues.length !== seen) {
        if (aborted(payload, seen))
          break;
        seen = payload.issues.length;
      }
      if (key === "__proto__")
        continue;
      let el = shape[key], optin = el._zod.optin, optout = el._zod.optout, r = el._zod.run({ value: input[key], issues: [] }, ctx);
      r instanceof Promise ? proms.push(r.then((r2) => handlePropertyResult(r2, payload, key, input, optin, optout))) : handlePropertyResult(r, payload, key, input, optin, optout);
    }
    return catchall ? handleCatchall(proms, input, payload, ctx, _normalized.value, inst, abortEarly === !0) : proms.length ? Promise.all(proms).then(() => payload) : payload;
  };
}), $ZodObjectJIT = /* @__PURE__ */ $constructor("$ZodObjectJIT", (inst, def) => {
  $ZodObject.init(inst, def);
  let superParse = inst._zod.parse, _normalized = cached(() => normalizeDef(def)), memo2 = globalConfig.memoizer, generateFastpass = (shape) => {
    let normalized = _normalized.value, syms = normalized.symbolKeys, doc = new Doc(["payload", "ctx"], { shape, inst, memo: memo2, syms }), parseStr = (k) => `shape[${k}]._zod.run({ value: input[${k}], issues: [] }, ctx)`, prefixStr = (id, k) => `
          let ${id}_ab = false;
          for (let i = 0; i < ${id}.issues.length; i++) {
            const iss = ${id}.issues[i];
            iss.path = iss.path ? [${k}, ...iss.path] : [${k}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${id}_ab = true;
          }
          if (${id}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
    doc.write("const input = payload.value;");
    let ids = /* @__PURE__ */ Object.create(null), counter = 0;
    for (let key of normalized.allKeys)
      ids[key] = `key_${counter++}`;
    doc.write(memo2 ? "const newResult = memo.alloc(inst, payload, {}, ctx);" : "const newResult = {};");
    for (let key of normalized.allKeys) {
      if (key === "__proto__")
        continue;
      let id = ids[key], k = typeof key == "symbol" ? `syms[${syms.indexOf(key)}]` : esc(key), isPresent = `${k} in input`, schema = shape[key], optin = schema?._zod?.optin, isOptionalIn = optin !== void 0, isOptionalOut = schema?._zod?.optout === "optional";
      if (doc.write(`const ${id} = ${parseStr(k)};`), isOptionalIn && isOptionalOut) {
        let assign = optin === "optional" ? `${id}_present` : `${id}.value !== undefined || ${id}_present`;
        doc.write(`
        const ${id}_present = ${isPresent};
        if (!${id}.issues.length || ${id}_present) {
          if (${id}.issues.length) {${prefixStr(id, k)}
          }

          if (${assign}) {
            newResult[${k}] = ${id}.value;
          }
        }

      `);
      } else isOptionalIn ? (doc.write(`
        if (${id}.issues.length) {${prefixStr(id, k)}
        }
      `), optin === "defaulted" ? doc.write(`newResult[${k}] = ${id}.value;`) : doc.write(`
        if (${id}.value !== undefined || ${isPresent}) {
          newResult[${k}] = ${id}.value;
        }
      `)) : doc.write(`
        const ${id}_present = ${isPresent};
        if (${id}.issues.length) {${prefixStr(id, k)}
        }
        if (!${id}_present && !${id}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${k}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${id}_present) {
          newResult[${k}] = ${id}.value;
        }

      `);
    }
    return doc.write("payload.value = newResult;"), doc.write("return payload;"), doc.compile();
  }, fastpass, isObject2 = isObject, jit = !globalConfig.jitless, fastEnabled = jit && allowsEval.value, catchall = def.catchall, value;
  inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    let input = payload.value;
    return isObject2(input) ? jit && fastEnabled && ctx?.async === !1 && ctx.jitless !== !0 ? (fastpass || (fastpass = generateFastpass(def.shape)), payload = fastpass(payload, ctx), catchall ? handleCatchall([], input, payload, ctx, value, inst, ctx?.abortEarly === !0) : payload) : superParse(payload, ctx) : (payload.issues.push({
      expected: "object",
      code: "invalid_type",
      input,
      inst
    }), payload);
  };
});
function handleUnionResults(results, final, inst, ctx) {
  for (let result of results)
    if (result.issues.length === 0)
      return final.value = result.value, final;
  let nonaborted = results.filter((r) => !aborted(r));
  return nonaborted.length === 1 ? (final.value = nonaborted[0].value, nonaborted[0]) : (final.issues.push({
    code: "invalid_union",
    input: final.value,
    inst,
    errors: results.map((result) => result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  }), final);
}
var $ZodUnion = /* @__PURE__ */ $constructor("$ZodUnion", (inst, def) => {
  $ZodType.init(inst, def), defineLazyInternal(inst, "optin", (zod) => zod.def.options.some((o) => o._zod.optin === "defaulted") ? "defaulted" : zod.def.options.some((o) => o._zod.optin !== void 0) ? "optional" : void 0), defineLazyInternal(inst, "optout", (zod) => zod.def.options.some((o) => o._zod.optout === "optional") ? "optional" : void 0), defineLazyInternal(inst, "values", (zod) => {
    if (zod.def.options.every((o) => o._zod.values))
      return new Set(zod.def.options.flatMap((option) => Array.from(option._zod.values)));
  }), defineLazyInternal(inst, "pattern", (zod) => {
    if (zod.def.options.every((o) => o._zod.pattern)) {
      let patterns = zod.def.options.map((o) => o._zod.pattern);
      return new RegExp(`^(${patterns.map((p) => cleanRegex(p.source)).join("|")})$`);
    }
  });
  let first = def.options.length === 1 ? def.options[0]._zod.run : null;
  inst._zod.parse = (payload, ctx) => {
    if (first)
      return first(payload, ctx);
    let async = !1, results = [];
    for (let option of def.options) {
      let result = option._zod.run({
        value: payload.value,
        issues: []
      }, ctx);
      if (result instanceof Promise)
        results.push(result), async = !0;
      else {
        if (result.issues.length === 0)
          return result;
        results.push(result);
      }
    }
    return async ? Promise.all(results).then((results2) => handleUnionResults(results2, payload, inst, ctx)) : handleUnionResults(results, payload, inst, ctx);
  };
});
var $ZodIntersection = /* @__PURE__ */ $constructor("$ZodIntersection", (inst, def) => {
  $ZodType.init(inst, def), inst._zod.parse = (payload, ctx) => {
    let input = payload.value, left = def.left._zod.run({ value: input, issues: [] }, ctx), right = def.right._zod.run({ value: input, issues: [] }, ctx);
    return left instanceof Promise || right instanceof Promise ? Promise.all([left, right]).then(([left2, right2]) => handleIntersectionResults(payload, left2, right2)) : handleIntersectionResults(payload, left, right);
  };
});
function mergeValues(a, b) {
  if (a === b)
    return { valid: !0, data: a };
  if (a instanceof Date && b instanceof Date && +a == +b)
    return { valid: !0, data: a };
  if (isPlainObject(a) && isPlainObject(b)) {
    let bKeys = Object.keys(b), sharedKeys = Object.keys(a).filter((key) => bKeys.indexOf(key) !== -1), newObj = { ...a, ...b };
    Object.prototype.hasOwnProperty.call(newObj, "__proto__") && delete newObj.__proto__;
    for (let key of sharedKeys) {
      if (key === "__proto__")
        continue;
      let sharedValue = mergeValues(a[key], b[key]);
      if (!sharedValue.valid)
        return {
          valid: !1,
          mergeErrorPath: [key, ...sharedValue.mergeErrorPath]
        };
      newObj[key] = sharedValue.data;
    }
    return { valid: !0, data: newObj };
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length)
      return { valid: !1, mergeErrorPath: [] };
    let newArray = [];
    for (let index = 0; index < a.length; index++) {
      let itemA = a[index], itemB = b[index], sharedValue = mergeValues(itemA, itemB);
      if (!sharedValue.valid)
        return {
          valid: !1,
          mergeErrorPath: [index, ...sharedValue.mergeErrorPath]
        };
      newArray.push(sharedValue.data);
    }
    return { valid: !0, data: newArray };
  }
  return { valid: !1, mergeErrorPath: [] };
}
function handleIntersectionResults(result, left, right) {
  let unrecKeys = /* @__PURE__ */ new Map(), unrecIssue, keyIssues = /* @__PURE__ */ new Map(), collect = (iss, side) => {
    let keys;
    if (iss.code === "unrecognized_keys" && !iss.path?.length)
      unrecIssue ?? (unrecIssue = iss), keys = iss.keys;
    else if (iss.code === "invalid_key" && iss.origin === "record" && iss.path?.length === 1) {
      let k = String(iss.path[0]);
      keyIssues.has(k) || keyIssues.set(k, iss), keys = [k];
    } else
      return !1;
    for (let k of keys)
      unrecKeys.has(k) || unrecKeys.set(k, {}), unrecKeys.get(k)[side] = !0;
    return !0;
  };
  for (let iss of left.issues)
    collect(iss, "l") || result.issues.push(iss);
  for (let iss of right.issues)
    collect(iss, "r") || result.issues.push(iss);
  let bothKeys = [...unrecKeys].filter(([, f]) => f.l && f.r).map(([k]) => k);
  if (bothKeys.length) {
    let aggregated = unrecIssue ? bothKeys.filter((k) => unrecIssue.keys.includes(k)) : [];
    aggregated.length && result.issues.push({ ...unrecIssue, keys: aggregated });
    for (let k of bothKeys)
      !aggregated.includes(k) && keyIssues.has(k) && result.issues.push(keyIssues.get(k));
  }
  let merged = mergeValues(left.value, right.value);
  if (!merged.valid) {
    if (aborted(result))
      return result;
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(merged.mergeErrorPath)}`);
  }
  return result.value = merged.data, result;
}
var $ZodRecord = /* @__PURE__ */ $constructor("$ZodRecord", (inst, def) => {
  $ZodType.init(inst, def);
  let memo2 = globalConfig.memoizer;
  memo2?.attach(inst), inst._zod.parse = (payload, ctx) => {
    let input = payload.value;
    if (!isPlainObject(input))
      return payload.issues.push({
        expected: "record",
        code: "invalid_type",
        input,
        inst
      }), payload;
    let proms = [], values = def.keyType._zod.values;
    if (values && !def.partial) {
      payload.value = memo2 ? memo2.alloc(inst, payload, {}, ctx) : {};
      let recordKeys = /* @__PURE__ */ new Set();
      for (let key of values)
        if (typeof key == "string" || typeof key == "number" || typeof key == "symbol") {
          if (recordKeys.add(typeof key == "number" ? key.toString() : key), key === "__proto__")
            continue;
          let keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
          if (keyResult instanceof Promise)
            throw new Error("Async schemas not supported in object keys currently");
          if (keyResult.issues.length) {
            payload.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
              input: key,
              path: [key],
              inst
            });
            continue;
          }
          let outKey = keyResult.value;
          if (outKey === "__proto__")
            continue;
          let result = def.valueType._zod.run({ value: input[key], issues: [] }, ctx);
          result instanceof Promise ? proms.push(result.then((result2) => {
            result2.issues.length && payload.issues.push(...prefixIssues(key, result2.issues)), payload.value[outKey] = result2.value;
          })) : (result.issues.length && payload.issues.push(...prefixIssues(key, result.issues)), payload.value[outKey] = result.value);
        }
      let unrecognized;
      for (let key in input)
        if (!recordKeys.has(key))
          if (def.mode === "loose") {
            if (key === "__proto__")
              continue;
            payload.value[key] = input[key];
          } else
            unrecognized = unrecognized ?? [], unrecognized.push(key);
      unrecognized && unrecognized.length > 0 && payload.issues.push({
        code: "unrecognized_keys",
        input,
        inst,
        keys: unrecognized,
        continue: !0
      });
    } else {
      payload.value = memo2 ? memo2.alloc(inst, payload, {}, ctx) : {};
      let unrecognized;
      for (let key of Reflect.ownKeys(input)) {
        if (key === "__proto__" || !Object.prototype.propertyIsEnumerable.call(input, key))
          continue;
        let keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
        if (keyResult instanceof Promise)
          throw new Error("Async schemas not supported in object keys currently");
        if (typeof key == "string" && number.test(key) && keyResult.issues.length) {
          let retryResult = def.keyType._zod.run({ value: Number(key), issues: [] }, ctx);
          if (retryResult instanceof Promise)
            throw new Error("Async schemas not supported in object keys currently");
          retryResult.issues.length === 0 && (keyResult = retryResult);
        }
        if (keyResult.issues.length) {
          def.mode === "loose" ? payload.value[key] = input[key] : values ? (unrecognized = unrecognized ?? [], unrecognized.push(key)) : payload.issues.push({
            code: "invalid_key",
            origin: "record",
            issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
            input: key,
            path: [key],
            inst
          });
          continue;
        }
        let outKey = keyResult.value;
        if (outKey === "__proto__")
          continue;
        let result = def.valueType._zod.run({ value: input[key], issues: [] }, ctx);
        result instanceof Promise ? proms.push(result.then((result2) => {
          result2.issues.length && payload.issues.push(...prefixIssues(key, result2.issues)), payload.value[outKey] = result2.value;
        })) : (result.issues.length && payload.issues.push(...prefixIssues(key, result.issues)), payload.value[outKey] = result.value);
      }
      unrecognized && unrecognized.length > 0 && payload.issues.push({
        code: "unrecognized_keys",
        input,
        inst,
        keys: unrecognized,
        continue: !0
      });
    }
    return proms.length ? Promise.all(proms).then(() => payload) : payload;
  };
});
var $ZodEnum = /* @__PURE__ */ $constructor("$ZodEnum", (inst, def) => {
  $ZodType.init(inst, def);
  let values = getEnumValues(def.entries), valuesSet = new Set(values);
  inst._zod.values = valuesSet, defineLazyInternal(inst, "pattern", (zod) => {
    let patternValues = getEnumValues(zod.def.entries).filter((k) => propertyKeyTypes.has(typeof k));
    return new RegExp(patternValues.length ? `^(${patternValues.map((o) => escapeRegex(o.toString())).join("|")})$` : "^[^\\s\\S]$");
  }), inst._zod.parse = (payload, _ctx) => {
    let input = payload.value;
    return valuesSet.has(input) || payload.issues.push({
      code: "invalid_value",
      values,
      input,
      inst
    }), payload;
  };
}), $ZodLiteral = /* @__PURE__ */ $constructor("$ZodLiteral", (inst, def) => {
  $ZodType.init(inst, def);
  let values = new Set(def.values);
  inst._zod.values = values, defineLazyInternal(inst, "pattern", (zod) => {
    let vals = zod.def.values;
    return new RegExp(vals.length ? `^(${vals.map((o) => typeof o == "string" ? escapeRegex(o) : o ? escapeRegex(o.toString()) : String(o)).join("|")})$` : "^[^\\s\\S]$");
  }), inst._zod.parse = (payload, _ctx) => {
    let input = payload.value;
    return values.has(input) || payload.issues.push({
      code: "invalid_value",
      values: def.values,
      input,
      inst
    }), payload;
  };
});
var $ZodTransform = /* @__PURE__ */ $constructor("$ZodTransform", (inst, def) => {
  $ZodType.init(inst, def), inst._zod.optin = "optional", globalConfig.memoizer?.guard(inst), inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward")
      throw new $ZodEncodeError(inst.constructor.name);
    let _out = def.transform(payload.value, payload);
    if (ctx.async)
      return (_out instanceof Promise ? _out : Promise.resolve(_out)).then((output2) => (payload.value = output2, payload));
    if (_out instanceof Promise)
      throw new $ZodAsyncError();
    return payload.value = _out, payload;
  };
});
function handleOptionalResult(payload, result) {
  return payload.value = result.issues.length ? void 0 : result.value, payload;
}
var $ZodOptional = /* @__PURE__ */ $constructor("$ZodOptional", (inst, def) => {
  $ZodType.init(inst, def), defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), inst._zod.optout = "optional", defineLazyInternal(inst, "values", (zod) => {
    let values = zod.def.innerType._zod.values;
    return values ? /* @__PURE__ */ new Set([...values, void 0]) : void 0;
  }), defineLazyInternal(inst, "pattern", (zod) => {
    let pattern = zod.def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)})?$`) : void 0;
  }), inst._zod.parse = (payload, ctx) => {
    if (payload.value === void 0) {
      if (def.innerType._zod.optin !== "defaulted")
        return payload;
      let result = def.innerType._zod.run({ value: payload.value, issues: [] }, ctx);
      return result instanceof Promise ? result.then((result2) => handleOptionalResult(payload, result2)) : handleOptionalResult(payload, result);
    }
    return def.innerType._zod.run(payload, ctx);
  };
}), $ZodExactOptional = /* @__PURE__ */ $constructor("$ZodExactOptional", (inst, def) => {
  $ZodOptional.init(inst, def), defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values), defineLazyInternal(inst, "pattern", (zod) => zod.def.innerType._zod.pattern), inst._zod.parse = (payload, ctx) => def.innerType._zod.run(payload, ctx);
}), $ZodNullable = /* @__PURE__ */ $constructor("$ZodNullable", (inst, def) => {
  $ZodType.init(inst, def), defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin), defineLazyInternal(inst, "optout", (zod) => zod.def.innerType._zod.optout), defineLazyInternal(inst, "pattern", (zod) => {
    let pattern = zod.def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)}|null)$`) : void 0;
  }), defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values ? /* @__PURE__ */ new Set([...zod.def.innerType._zod.values, null]) : void 0), inst._zod.parse = (payload, ctx) => payload.value === null ? payload : def.innerType._zod.run(payload, ctx);
}), $ZodDefault = /* @__PURE__ */ $constructor("$ZodDefault", (inst, def) => {
  $ZodType.init(inst, def), inst._zod.optin = "defaulted", defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values), inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward")
      return def.innerType._zod.run(payload, ctx);
    if (payload.value === void 0)
      return payload.value = def.defaultValue, payload;
    let result = def.innerType._zod.run(payload, ctx);
    return result instanceof Promise ? result.then((result2) => handleDefaultResult(result2, def)) : handleDefaultResult(result, def);
  };
});
function handleDefaultResult(payload, def) {
  return payload.value === void 0 && (payload.value = def.defaultValue), payload;
}
var $ZodPrefault = /* @__PURE__ */ $constructor("$ZodPrefault", (inst, def) => {
  $ZodType.init(inst, def), inst._zod.optin = "defaulted", defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values), inst._zod.parse = (payload, ctx) => (ctx.direction === "backward" || payload.value === void 0 && (payload.value = def.defaultValue), def.innerType._zod.run(payload, ctx));
}), $ZodNonOptional = /* @__PURE__ */ $constructor("$ZodNonOptional", (inst, def) => {
  $ZodType.init(inst, def), defineLazyInternal(inst, "values", (zod) => {
    let v = zod.def.innerType._zod.values;
    return v ? new Set([...v].filter((x) => x !== void 0)) : void 0;
  }), inst._zod.parse = (payload, ctx) => {
    let result = def.innerType._zod.run(payload, ctx);
    return result instanceof Promise ? result.then((result2) => handleNonOptionalResult(result2, inst)) : handleNonOptionalResult(result, inst);
  };
});
function handleNonOptionalResult(payload, inst) {
  return !payload.issues.length && payload.value === void 0 && payload.issues.push({
    code: "invalid_type",
    expected: "nonoptional",
    input: payload.value,
    inst
  }), payload;
}
function handleCatchResult(payload, result, def, ctx) {
  return result.issues.length ? (payload.value = def.catchValue({
    ...result,
    value: payload.value,
    error: {
      issues: result.issues.map((iss) => finalizeIssue(iss, ctx, config()))
    },
    input: payload.value
  }), payload) : (payload.value = result.value, result.memo && (payload.memo = !0), payload);
}
var $ZodCatch = /* @__PURE__ */ $constructor("$ZodCatch", (inst, def) => {
  $ZodType.init(inst, def), defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), defineLazyInternal(inst, "optout", (zod) => zod.def.innerType._zod.optout), defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values), inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward")
      return def.innerType._zod.run(payload, ctx);
    let result = def.innerType._zod.run({ value: payload.value, issues: [] }, ctx);
    return result instanceof Promise ? result.then((result2) => handleCatchResult(payload, result2, def, ctx)) : handleCatchResult(payload, result, def, ctx);
  };
});
var $ZodPipe = /* @__PURE__ */ $constructor("$ZodPipe", (inst, def) => {
  $ZodType.init(inst, def), defineLazyInternal(inst, "values", (zod) => zod.def.in._zod.values), defineLazyInternal(inst, "optin", (zod) => zod.def.in._zod.optin), defineLazyInternal(inst, "optout", (zod) => zod.def.out._zod.optout), defineLazyInternal(inst, "propValues", (zod) => zod.def.in._zod.propValues), inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      let right = def.out._zod.run(payload, ctx);
      return right instanceof Promise ? right.then((right2) => handlePipeResult(right2, def.in, ctx)) : handlePipeResult(right, def.in, ctx);
    }
    let left = def.in._zod.run(payload, ctx);
    return left instanceof Promise ? left.then((left2) => handlePipeResult(left2, def.out, ctx)) : handlePipeResult(left, def.out, ctx);
  };
});
function handlePipeResult(left, next, ctx) {
  return left.issues.some((iss) => iss.code !== "unrecognized_keys") ? (left.aborted = !0, left) : next._zod.run({ value: left.value, issues: left.issues }, ctx);
}
var $ZodReadonly = /* @__PURE__ */ $constructor("$ZodReadonly", (inst, def) => {
  $ZodType.init(inst, def), defineLazyInternal(inst, "propValues", (zod) => zod.def.innerType._zod.propValues), defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values), defineLazyInternal(inst, "optin", (zod) => zod.def.innerType?._zod?.optin), defineLazyInternal(inst, "optout", (zod) => zod.def.innerType?._zod?.optout), inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward")
      return def.innerType._zod.run(payload, ctx);
    let result = def.innerType._zod.run(payload, ctx);
    return result instanceof Promise ? result.then(handleReadonlyResult) : handleReadonlyResult(result);
  };
});
function handleReadonlyResult(payload) {
  return payload.memo || (payload.value = Object.freeze(payload.value)), payload;
}
var $ZodCustom = /* @__PURE__ */ $constructor("$ZodCustom", (inst, def) => {
  $ZodCheck.init(inst, def), $ZodType.init(inst, def), inst._zod.parse = (payload, _) => payload, inst._zod.check = (payload) => {
    let input = payload.value, r = def.fn(input);
    if (r instanceof Promise)
      return r.then((r2) => handleRefineResult(r2, payload, input, inst));
    handleRefineResult(r, payload, input, inst);
  };
});
function handleRefineResult(result, payload, input, inst) {
  if (!result) {
    let _iss = {
      code: "custom",
      input,
      inst,
      // incorporates params.error into issue reporting
      path: [...inst._zod.def.path ?? []],
      // incorporates params.error into issue reporting
      continue: !inst._zod.def.abort
      // params: inst._zod.def.params,
    };
    inst._zod.def.params && (_iss.params = inst._zod.def.params), payload.issues.push(issue(_iss));
  }
}

// node_modules/zod/v4/core/memoizer.js
var $ZodCyclicError = class extends Error {
  constructor() {
    super("Cannot parse a reference cycle that closes through a transform"), this.name = "ZodCyclicError";
  }
}, STATE = "~memo", NO_ISSUES = [];
function isRef(value) {
  return value !== null && typeof value == "object";
}
function cloneIssues(issues) {
  return issues.map((iss) => iss.path ? { ...iss, path: iss.path.slice() } : { ...iss });
}
var recursive = /* @__PURE__ */ new WeakMap(), NONE = 0, ASSUMED = 1, PROVEN = 2;
function isRecursive(inst, stack, resolve) {
  let cached2 = recursive.get(inst);
  if (cached2 !== void 0)
    return cached2 ? PROVEN : NONE;
  if (stack.has(inst))
    return PROVEN;
  stack.add(inst);
  let result = NONE, check = (child) => {
    if (result !== PROVEN && child?._zod) {
      let answer = isRecursive(child, stack, resolve);
      answer > result && (result = answer);
    }
  }, shape = (sh, spread) => {
    let answer = NONE;
    for (let key of Reflect.ownKeys(sh)) {
      let desc = Object.getOwnPropertyDescriptor(sh, key);
      if (spread && !desc.enumerable)
        continue;
      let child = desc.get ? ASSUMED : desc.value?._zod ? isRecursive(desc.value, stack, resolve) : NONE;
      child > answer && (answer = child);
    }
    return answer;
  }, merge2 = (answer) => {
    answer > result && (result = answer);
  }, def = inst._zod.def, kind = def.type;
  switch (kind) {
    case "object": {
      let raw = rawShape(def);
      merge2(raw ? shape(raw, !0) : ASSUMED), check(def.catchall);
      break;
    }
    case "array":
      check(def.element);
      break;
    case "tuple":
      for (let el of def.items)
        check(el);
      check(def.rest);
      break;
    case "record":
    case "map":
      check(def.keyType), check(def.valueType);
      break;
    case "set":
      check(def.valueType);
      break;
    case "union":
      for (let el of def.options)
        check(el);
      break;
    case "intersection":
      check(def.left), check(def.right);
      break;
    case "optional":
    case "nullable":
    case "default":
    case "prefault":
    case "catch":
    case "readonly":
    case "nonoptional":
    case "promise":
    case "success":
      check(def.innerType);
      break;
    case "pipe":
      check(def.in), check(def.out);
      break;
    case "function":
      check(def.input), check(def.output);
      break;
    // `$ZodLazy` caches its inner on the def, so a resolved edge is followed exactly
    case "lazy": {
      let inner = def._cachedInner ?? (resolve ? inst._zod.innerType : void 0);
      merge2(inner ? isRecursive(inner, stack, !1) : ASSUMED);
      break;
    }
    // a leaf by choice: `parts` are regex fragments, not data positions
    case "template_literal":
    // leaves
    case "string":
    case "number":
    case "int":
    case "boolean":
    case "bigint":
    case "symbol":
    case "undefined":
    case "null":
    case "void":
    case "never":
    case "any":
    case "unknown":
    case "date":
    case "nan":
    case "enum":
    case "literal":
    case "file":
    case "transform":
    case "custom":
      break;
    default:
      for (let key in def) {
        let desc = Object.getOwnPropertyDescriptor(def, key);
        if (!desc || desc.get)
          continue;
        let value = desc.value;
        if (!(!value || typeof value != "object")) {
          if (value._zod)
            check(value);
          else if (Array.isArray(value))
            for (let el of value)
              check(el);
        }
      }
  }
  return stack.delete(inst), settle(inst, result);
}
function settle(inst, answer) {
  return answer !== ASSUMED && recursive.set(inst, answer === PROVEN), answer;
}
function bucketFor(state, inst) {
  let bucket = state.buckets.get(inst);
  return bucket || (bucket = /* @__PURE__ */ new WeakMap(), state.buckets.set(inst, bucket)), bucket;
}
var handoff, open = [], memo = {
  alloc(_inst, payload, empty) {
    let bucket = handoff;
    if (!bucket)
      return empty;
    handoff = void 0;
    let entry = { value: empty, issues: null };
    return bucket.set(payload.value, entry), open.push(entry), empty;
  },
  guard(inst) {
    var _a3;
    (_a3 = inst._zod).deferred ?? (_a3.deferred = []), inst._zod.deferred.push(() => {
      let base2 = inst._zod.parse, wrapped = (payload, ctx) => {
        if (ctx.direction !== "backward" && isBackEdge(ctx, payload.value))
          throw new $ZodCyclicError();
        return base2(payload, ctx);
      };
      inst._zod.parse = wrapped, inst._zod.run === base2 && (inst._zod.run = wrapped);
    });
  },
  attach(inst) {
    var _a3;
    let isRecursiveInst, rechecked = !1, lastCtx, lastBucket;
    (_a3 = inst._zod).deferred ?? (_a3.deferred = []), inst._zod.deferred.push(() => {
      let base2 = inst._zod.parse, wrapped = (payload, ctx) => {
        if (isRecursiveInst === void 0) {
          let walked = isRecursive(inst, /* @__PURE__ */ new Set(), !1);
          if (walked === NONE)
            return inst._zod.parse = base2, inst._zod.run === wrapped && (inst._zod.run = base2), base2(payload, ctx);
          walked === PROVEN || rechecked ? isRecursiveInst = !0 : rechecked = !0;
        }
        let input = payload.value;
        if (!isRef(input))
          return base2(payload, ctx);
        let state = ctx[STATE];
        state || (state = { buckets: /* @__PURE__ */ new WeakMap(), backEdges: void 0 }, ctx[STATE] = state);
        let bucket;
        lastCtx === ctx ? bucket = lastBucket : (bucket = bucketFor(state, inst), lastCtx = ctx, lastBucket = bucket);
        let hit = bucket.get(input);
        if (hit)
          return payload.value = hit.value, hit.issues ? hit.issues.length && payload.issues.push(...cloneIssues(hit.issues)) : (payload.memo = !0, state.backEdges ?? (state.backEdges = /* @__PURE__ */ new WeakSet()), state.backEdges.add(hit.value)), payload;
        handoff = bucket;
        let depth = open.length, result = base2(payload, ctx);
        handoff = void 0;
        let entry = open.length > depth ? open.pop() : void 0;
        return result instanceof Promise ? result.then((r) => (entry && (entry.issues = r.issues.length ? cloneIssues(r.issues) : NO_ISSUES), r)) : (entry && (entry.issues = result.issues.length ? cloneIssues(result.issues) : NO_ISSUES), result);
      };
      inst._zod.parse = wrapped, inst._zod.run === base2 && (inst._zod.run = wrapped);
    });
  }
};
function memoizer() {
  return memo;
}
function isBackEdge(ctx, value) {
  let backEdges = ctx[STATE]?.backEdges;
  return backEdges !== void 0 && isRef(value) && backEdges.has(value);
}

// node_modules/zod/v4/locales/en.js
var error = () => {
  let Sizable = {
    string: { unit: "characters", verb: "to have" },
    file: { unit: "bytes", verb: "to have" },
    array: { unit: "items", verb: "to have" },
    set: { unit: "items", verb: "to have" },
    map: { unit: "entries", verb: "to have" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  let FormatDictionary = {
    regex: "input",
    email: "email address",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO datetime",
    date: "ISO date",
    time: "ISO time",
    duration: "ISO duration",
    ipv4: "IPv4 address",
    ipv6: "IPv6 address",
    mac: "MAC address",
    cidrv4: "IPv4 range",
    cidrv6: "IPv6 range",
    base64: "base64-encoded string",
    base64url: "base64url-encoded string",
    json_string: "JSON string",
    e164: "E.164 number",
    currency_code: "currency code",
    credit_card: "credit card number",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "input"
  }, TypeDictionary = {
    // Compatibility: "nan" -> "NaN" for display
    nan: "NaN"
    // All other type names omitted - they fall back to raw values via ?? operator
  };
  function getTypeName(type, input) {
    return type === "number" && typeof input == "number" && !Number.isFinite(input) ? String(input) : TypeDictionary[type] ?? type;
  }
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type": {
        let expected = getTypeName(issue2.expected), receivedType = parsedType(issue2.input), received = getTypeName(receivedType, issue2.input);
        return `Invalid input: expected ${expected}, received ${received}`;
      }
      case "invalid_value":
        return issue2.values.length === 1 ? `Invalid input: expected ${stringifyPrimitive(issue2.values[0])}` : `Invalid option: expected one of ${joinValues(issue2.values, "|")}`;
      case "too_big": {
        let adj = issue2.exact ? "exactly " : issue2.inclusive ? "<=" : "<", sizing = getSizing(issue2.origin);
        return sizing ? `Too big: expected ${issue2.origin ?? "value"} to have ${adj}${issue2.maximum.toString()} ${sizing.unit ?? "elements"}` : `Too big: expected ${issue2.origin ?? "value"} to be ${adj}${issue2.maximum.toString()}`;
      }
      case "too_small": {
        let adj = issue2.exact ? "exactly " : issue2.inclusive ? ">=" : ">", sizing = getSizing(issue2.origin);
        return sizing ? `Too small: expected ${issue2.origin} to have ${adj}${issue2.minimum.toString()} ${sizing.unit}` : `Too small: expected ${issue2.origin} to be ${adj}${issue2.minimum.toString()}`;
      }
      case "invalid_format": {
        let _issue = issue2;
        return _issue.format === "starts_with" ? `Invalid string: must start with "${_issue.prefix}"` : _issue.format === "ends_with" ? `Invalid string: must end with "${_issue.suffix}"` : _issue.format === "includes" ? `Invalid string: must include "${_issue.includes}"` : _issue.format === "regex" ? `Invalid string: must match pattern ${_issue.pattern}` : `Invalid ${FormatDictionary[_issue.format] ?? issue2.format}`;
      }
      case "not_multiple_of":
        return `Invalid number: must be a multiple of ${issue2.divisor}`;
      case "unrecognized_keys":
        return `Unrecognized key${issue2.keys.length > 1 ? "s" : ""}: ${joinValues(issue2.keys, ", ")}`;
      case "invalid_key":
        return `Invalid key in ${issue2.origin}`;
      case "invalid_union":
        return issue2.options && Array.isArray(issue2.options) && issue2.options.length > 0 ? `Invalid discriminator value. Expected ${issue2.options.map((o) => `'${o}'`).join(" | ")}` : issue2.inclusive === !1 ? "Invalid input: more than one option matched" : "Invalid input";
      case "invalid_element":
        return `Invalid value in ${issue2.origin}`;
      default:
        return "Invalid input";
    }
  };
};
function en_default() {
  return {
    localeError: error()
  };
}

// node_modules/zod/v4/core/registries.js
var _a2;
var $ZodRegistry = class {
  constructor() {
    this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map();
  }
  add(schema, ..._meta) {
    let meta2 = _meta[0];
    return this._map.set(schema, meta2), meta2 && typeof meta2 == "object" && "id" in meta2 && this._idmap.set(meta2.id, schema), this;
  }
  clear() {
    return this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map(), this;
  }
  remove(schema) {
    let meta2 = this._map.get(schema);
    return meta2 && typeof meta2 == "object" && "id" in meta2 && this._idmap.delete(meta2.id), this._map.delete(schema), this;
  }
  get(schema) {
    let p = schema._zod.parent;
    if (p) {
      let pm = { ...this.get(p) ?? {} };
      delete pm.id;
      let f = { ...pm, ...this._map.get(schema) };
      return Object.keys(f).length ? f : void 0;
    }
    return this._map.get(schema);
  }
  has(schema) {
    return this._map.has(schema);
  }
};
function registry() {
  return new $ZodRegistry();
}
(_a2 = globalThis).__zod_globalRegistry ?? (_a2.__zod_globalRegistry = registry());
var globalRegistry = globalThis.__zod_globalRegistry;

// node_modules/zod/v4/core/api.js
function snapshotChecks(def) {
  return def.checks && (def.checks = [...def.checks]), def;
}
// @__NO_SIDE_EFFECTS__
function _string(Class2, params) {
  return new Class2(snapshotChecks({ type: "string", ...normalizeParams(params) }));
}
// @__NO_SIDE_EFFECTS__
function _email(Class2, params) {
  return new Class2({
    type: "string",
    format: "email",
    check: "string_format",
    abort: !1,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _guid(Class2, params) {
  return new Class2({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: !1,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uuid(Class2, params) {
  return new Class2({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uuidv4(Class2, params) {
  return new Class2({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v4",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uuidv6(Class2, params) {
  return new Class2({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v6",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uuidv7(Class2, params) {
  return new Class2({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v7",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _url(Class2, params) {
  return new Class2({
    type: "string",
    format: "url",
    check: "string_format",
    abort: !1,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _emoji2(Class2, params) {
  return new Class2({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: !1,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _nanoid(Class2, params) {
  return new Class2({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: !1,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _cuid(Class2, params) {
  return new Class2({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: !1,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _cuid2(Class2, params) {
  return new Class2({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: !1,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _ulid(Class2, params) {
  return new Class2({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: !1,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _xid(Class2, params) {
  return new Class2({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: !1,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _ksuid(Class2, params) {
  return new Class2({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: !1,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _ipv4(Class2, params) {
  return new Class2({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: !1,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _ipv6(Class2, params) {
  return new Class2({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: !1,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _cidrv4(Class2, params) {
  return new Class2({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: !1,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _cidrv6(Class2, params) {
  return new Class2({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: !1,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _base64(Class2, params) {
  return new Class2({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: !1,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _base64url(Class2, params) {
  return new Class2({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: !1,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _e164(Class2, params) {
  return new Class2({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: !1,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _jwt(Class2, params) {
  return new Class2({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: !1,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _isoDateTime(Class2, params) {
  return new Class2({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: !1,
    local: !1,
    precision: null,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _isoDate(Class2, params) {
  return new Class2({
    type: "string",
    format: "date",
    check: "string_format",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _isoTime(Class2, params) {
  return new Class2({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _isoDuration(Class2, params) {
  return new Class2({
    type: "string",
    format: "duration",
    check: "string_format",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _number(Class2, params) {
  return new Class2(snapshotChecks({ type: "number", checks: [], ...normalizeParams(params) }));
}
// @__NO_SIDE_EFFECTS__
function _int(Class2, params) {
  return new Class2({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _null2(Class2, params) {
  return new Class2({
    type: "null",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _unknown(Class2) {
  return new Class2({
    type: "unknown"
  });
}
// @__NO_SIDE_EFFECTS__
function _never(Class2, params) {
  return new Class2({
    type: "never",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _lt(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function _lte(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function _gt(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function _gte(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function _multipleOf(value, params) {
  return new $ZodCheckMultipleOf({
    check: "multiple_of",
    ...normalizeParams(params),
    value
  });
}
// @__NO_SIDE_EFFECTS__
function _maxLength(maximum, params) {
  return new $ZodCheckMaxLength({
    check: "max_length",
    ...normalizeParams(params),
    maximum
  });
}
// @__NO_SIDE_EFFECTS__
function _minLength(minimum, params) {
  return new $ZodCheckMinLength({
    check: "min_length",
    ...normalizeParams(params),
    minimum
  });
}
// @__NO_SIDE_EFFECTS__
function _length(length, params) {
  return new $ZodCheckLengthEquals({
    check: "length_equals",
    ...normalizeParams(params),
    length
  });
}
// @__NO_SIDE_EFFECTS__
function _regex(pattern, params) {
  return new $ZodCheckRegex({
    check: "string_format",
    format: "regex",
    ...normalizeParams(params),
    pattern
  });
}
// @__NO_SIDE_EFFECTS__
function _lowercase(params) {
  return new $ZodCheckLowerCase({
    check: "string_format",
    format: "lowercase",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uppercase(params) {
  return new $ZodCheckUpperCase({
    check: "string_format",
    format: "uppercase",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _includes(includes, params) {
  return new $ZodCheckIncludes({
    check: "string_format",
    format: "includes",
    ...normalizeParams(params),
    includes
  });
}
// @__NO_SIDE_EFFECTS__
function _startsWith(prefix, params) {
  return new $ZodCheckStartsWith({
    check: "string_format",
    format: "starts_with",
    ...normalizeParams(params),
    prefix
  });
}
// @__NO_SIDE_EFFECTS__
function _endsWith(suffix, params) {
  return new $ZodCheckEndsWith({
    check: "string_format",
    format: "ends_with",
    ...normalizeParams(params),
    suffix
  });
}
// @__NO_SIDE_EFFECTS__
function _overwrite(tx) {
  return new $ZodCheckOverwrite({
    check: "overwrite",
    tx
  });
}
// @__NO_SIDE_EFFECTS__
function _normalize(form) {
  return /* @__PURE__ */ _overwrite((input) => input.normalize(form));
}
// @__NO_SIDE_EFFECTS__
function _trim() {
  return /* @__PURE__ */ _overwrite((input) => input.trim());
}
// @__NO_SIDE_EFFECTS__
function _toLowerCase() {
  return /* @__PURE__ */ _overwrite((input) => input.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function _toUpperCase() {
  return /* @__PURE__ */ _overwrite((input) => input.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function _slugify() {
  return /* @__PURE__ */ _overwrite((input) => slugify(input));
}
// @__NO_SIDE_EFFECTS__
function _array(Class2, element, params) {
  return new Class2({
    type: "array",
    element,
    // get element() {
    //   return element;
    // },
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _refine(Class2, fn, _params) {
  return new Class2({
    type: "custom",
    check: "custom",
    fn,
    ...normalizeParams(_params)
  });
}
// @__NO_SIDE_EFFECTS__
function _superRefine(fn, params) {
  let ch = /* @__PURE__ */ _check((payload) => (payload.addIssue = (issue2) => {
    if (typeof issue2 == "string")
      payload.issues.push(issue(issue2, payload.value, ch._zod.def));
    else {
      let _issue = issue2;
      _issue.fatal && (_issue.continue = !1), _issue.code ?? (_issue.code = "custom"), "input" in _issue || (_issue.input = payload.value), _issue.inst ?? (_issue.inst = ch), _issue.continue ?? (_issue.continue = !ch._zod.def.abort), payload.issues.push(issue(_issue));
    }
  }, fn(payload.value, payload)), params);
  return ch;
}
// @__NO_SIDE_EFFECTS__
function _check(fn, params) {
  let ch = new $ZodCheck({
    check: "custom",
    ...normalizeParams(params)
  });
  return ch._zod.check = fn, ch;
}

// node_modules/zod/v4/core/to-json-schema.js
function assignProps(target, ...sources) {
  for (let source2 of sources)
    for (let key of Reflect.ownKeys(source2))
      Object.prototype.propertyIsEnumerable.call(source2, key) && assignProp(target, key, source2[key]);
  return target;
}
function initializeContext(params) {
  let target = params?.target ?? "draft-2020-12";
  return target === "draft-4" && (target = "draft-04"), target === "draft-7" && (target = "draft-07"), {
    processors: params.processors ?? {},
    metadataRegistry: params?.metadata ?? globalRegistry,
    target,
    unrepresentable: params?.unrepresentable ?? "throw",
    override: params?.override ?? (() => {
    }),
    io: params?.io ?? "output",
    counter: 0,
    seen: /* @__PURE__ */ new Map(),
    sharedDefsExtractedFor: void 0,
    sharedEmitDoneFor: void 0,
    cycles: params?.cycles ?? "ref",
    reused: params?.reused ?? "inline",
    intersections: [],
    deferred: [],
    external: params?.external ?? void 0
  };
}
function handleUnrepresentable(schema, ctx, json, params, message) {
  let result = typeof ctx.unrepresentable == "function" ? ctx.unrepresentable({ zodSchema: schema, path: params.path, message }) : ctx.unrepresentable;
  if (result === "any")
    return !1;
  if (result === void 0 || result === "throw")
    throw new Error(message);
  return Object.assign(json, result), !0;
}
function processSchema(schema, ctx, _params = { path: [], schemaPath: [] }) {
  var _a3;
  let def = schema._zod.def, seen = ctx.seen.get(schema);
  if (seen)
    return seen.count++, _params.schemaPath.includes(schema) && (seen.cycle = _params.path), seen.schema;
  let result = { schema: {}, count: 1, cycle: void 0, path: _params.path };
  ctx.seen.set(schema, result), ctx.sharedDefsExtractedFor = void 0, ctx.sharedEmitDoneFor = void 0;
  let overrideSchema = schema._zod.toJSONSchema?.();
  if (overrideSchema)
    result.schema = overrideSchema;
  else {
    let params = {
      ..._params,
      schemaPath: [..._params.schemaPath, schema],
      path: _params.path
    };
    if (schema._zod.processJSONSchema)
      schema._zod.processJSONSchema(ctx, result.schema, params);
    else {
      let _json = result.schema, processor = ctx.processors[def.type];
      if (!processor)
        throw new Error(`[toJSONSchema]: Non-representable type encountered: ${def.type}`);
      processor(schema, ctx, _json, params);
    }
    let parent = schema._zod.parent;
    parent && (result.ref || (result.ref = parent), processSchema(parent, ctx, params), ctx.seen.get(parent).isParent = !0);
  }
  let meta2 = ctx.metadataRegistry.get(schema);
  return meta2 && assignProps(result.schema, meta2), ctx.io === "input" && isTransforming(schema) && (delete result.schema.examples, delete result.schema.default), ctx.io === "input" && "_prefault" in result.schema && ((_a3 = result.schema).default ?? (_a3.default = result.schema._prefault)), delete result.schema._prefault, ctx.seen.get(schema).schema;
}
function encodeJSONPointerSegment(segment) {
  return segment.replace(/~/g, "~0").replace(/\//g, "~1");
}
function extractDefs(ctx, schema) {
  let root = ctx.seen.get(schema);
  if (!root)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  if (ctx.external && ctx.sharedDefsExtractedFor === ctx.external)
    return;
  let idToSchema = /* @__PURE__ */ new Map();
  for (let entry of ctx.seen.entries()) {
    let id = ctx.metadataRegistry.get(entry[0])?.id;
    if (id) {
      let existing = idToSchema.get(id);
      if (existing && existing !== entry[0])
        throw new Error(`Duplicate schema id "${id}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
      idToSchema.set(id, entry[0]);
    }
  }
  let makeURI = (entry) => {
    let defsSegment = ctx.target === "draft-2020-12" ? "$defs" : "definitions";
    if (ctx.external) {
      let externalId = ctx.external.registry.get(entry[0])?.id, uriGenerator = ctx.external.uri ?? ((id2) => id2);
      if (externalId)
        return { ref: uriGenerator(externalId) };
      let id = entry[1].defId ?? entry[1].schema.id ?? `schema${ctx.counter++}`;
      return entry[1].defId = id, { defId: id, ref: `${uriGenerator("__shared")}#/${defsSegment}/${encodeJSONPointerSegment(id)}` };
    }
    let uriPrefix = "#", defUriPrefix = `${uriPrefix}/${defsSegment}/`;
    if (entry[1] === root && !entry[1].schema.id)
      return { ref: uriPrefix };
    let defId = entry[1].schema.id ?? `__schema${ctx.counter++}`;
    return { defId, ref: defUriPrefix + encodeJSONPointerSegment(defId) };
  }, extractToDef = (entry) => {
    if (entry[1].schema.$ref)
      return;
    let seen = entry[1], { ref, defId } = makeURI(entry);
    seen.def = { ...seen.schema }, defId && (seen.defId = defId);
    let schema2 = seen.schema;
    for (let key in schema2)
      delete schema2[key];
    schema2.$ref = ref;
  };
  if (ctx.cycles === "throw")
    for (let entry of ctx.seen.entries()) {
      let seen = entry[1];
      if (seen.cycle)
        throw new Error(`Cycle detected: #/${seen.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
    }
  for (let entry of ctx.seen.entries()) {
    let seen = entry[1];
    if (schema === entry[0]) {
      extractToDef(entry);
      continue;
    }
    if (ctx.external) {
      let ext = ctx.external.registry.get(entry[0])?.id;
      if (schema !== entry[0] && ext) {
        extractToDef(entry);
        continue;
      }
    }
    if (ctx.metadataRegistry.get(entry[0])?.id) {
      extractToDef(entry);
      continue;
    }
    if (seen.cycle) {
      extractToDef(entry);
      continue;
    }
    seen.count > 1 && ctx.reused === "ref" && extractToDef(entry);
  }
  ctx.external && (ctx.sharedDefsExtractedFor = ctx.external);
}
function compactTypeUnion(schema) {
  let options = schema.anyOf;
  if (!Array.isArray(options) || options.length === 0 || schema.type !== void 0)
    return;
  let types = [];
  for (let option of options) {
    if (!option || typeof option != "object")
      return;
    compactTypeUnion(option);
    let keys = Object.keys(option);
    if (keys.length !== 1 || keys[0] !== "type")
      return;
    let type = option.type;
    for (let member of Array.isArray(type) ? type : [type]) {
      if (typeof member != "string")
        return;
      types.includes(member) || types.push(member);
    }
  }
  delete schema.anyOf, schema.type = types.length === 1 ? types[0] : types;
}
var FOLDABLE_KEYS = /* @__PURE__ */ new Set(["type", "properties", "required", "additionalProperties"]), UNION_KEYS = ["oneOf", "anyOf"];
function undeclaredConstraint(member) {
  let extra = member.additionalProperties;
  return extra === void 0 || extra === !1 || typeof extra != "object" || extra === null ? null : Object.keys(extra).length ? extra : null;
}
function foldObjects(members2) {
  let objects = [];
  for (let member of members2) {
    if (typeof member != "object" || member.type !== "object")
      return null;
    for (let key in member)
      if (!FOLDABLE_KEYS.has(key))
        return null;
    objects.push(member);
  }
  let properties = {}, required2 = /* @__PURE__ */ new Set();
  for (let object of objects) {
    for (let key in object.properties) {
      if (Object.prototype.hasOwnProperty.call(properties, key))
        continue;
      let parts = [];
      for (let other of objects) {
        let part = other.properties?.[key] ?? undeclaredConstraint(other);
        part != null && (parts.some((seen) => JSON.stringify(seen) === JSON.stringify(part)) || parts.push(part));
      }
      let merged = parts.length === 1 ? parts[0] : foldObjects(parts) ?? { allOf: parts };
      assignProp(properties, key, merged);
    }
    for (let key of object.required ?? [])
      required2.add(key);
  }
  let folded = { type: "object", properties };
  if (required2.size && (folded.required = [...required2]), objects.every((object) => object.additionalProperties === !1))
    folded.additionalProperties = !1;
  else {
    let constraints = [];
    for (let object of objects) {
      let constraint = undeclaredConstraint(object);
      constraint && !constraints.some((seen) => JSON.stringify(seen) === JSON.stringify(constraint)) && constraints.push(constraint);
    }
    constraints.length === 1 ? folded.additionalProperties = constraints[0] : constraints.length > 1 && (folded.additionalProperties = { allOf: constraints });
  }
  return folded;
}
function foldIntersection(json) {
  let allOf = json.allOf;
  if (!Array.isArray(allOf) || allOf.length < 2)
    return;
  for (let key of FOLDABLE_KEYS)
    if (key in json)
      return;
  let unions = allOf.filter((m) => UNION_KEYS.some((k) => Array.isArray(m[k]))), folded = null;
  if (!unions.length)
    folded = foldObjects(allOf);
  else {
    let union2 = unions[0], keyword = UNION_KEYS.find((k) => Array.isArray(union2[k]));
    if (Object.keys(union2).length !== 1)
      return;
    let rest = allOf.filter((m) => m !== union2), branches = union2[keyword].map((branch) => foldObjects([...rest, branch]));
    if (branches.some((b) => !b))
      return;
    folded = { [keyword]: branches };
  }
  folded && (delete json.allOf, assignProps(json, folded));
}
function finalize(ctx, schema) {
  let root = ctx.seen.get(schema);
  if (!root)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  let flattenRef = (zodSchema) => {
    let seen = ctx.seen.get(zodSchema);
    if (seen.ref === null)
      return;
    let schema2 = seen.def ?? seen.schema, _cached = { ...schema2 }, ref = seen.ref;
    if (seen.ref = null, ref) {
      flattenRef(ref);
      let refSeen = ctx.seen.get(ref), refSchema = refSeen.schema;
      if (refSchema.$ref && (ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0") ? (schema2.allOf = schema2.allOf ?? [], schema2.allOf.push(refSchema)) : assignProps(schema2, refSchema), assignProps(schema2, _cached), zodSchema._zod.parent === ref)
        for (let key in schema2)
          key === "$ref" || key === "allOf" || key in _cached || delete schema2[key];
      if (refSchema.$ref && refSeen.def)
        for (let key in schema2)
          key === "$ref" || key === "allOf" || key in refSeen.def && JSON.stringify(schema2[key]) === JSON.stringify(refSeen.def[key]) && delete schema2[key];
    }
    let parent = zodSchema._zod.parent;
    if (parent && parent !== ref) {
      flattenRef(parent);
      let parentSeen = ctx.seen.get(parent);
      if (parentSeen?.schema.$ref && (schema2.$ref = parentSeen.schema.$ref, parentSeen.def))
        for (let key in schema2)
          key === "$ref" || key === "allOf" || key in parentSeen.def && JSON.stringify(schema2[key]) === JSON.stringify(parentSeen.def[key]) && delete schema2[key];
    }
    ctx.override({
      zodSchema,
      jsonSchema: schema2,
      path: seen.path ?? []
    });
  };
  if (!ctx.external || ctx.sharedEmitDoneFor !== ctx.external) {
    for (let entry of [...ctx.seen.entries()].reverse())
      flattenRef(entry[0]);
    if (ctx.target !== "openapi-3.0")
      for (let entry of ctx.seen.entries())
        compactTypeUnion(entry[1].def ?? entry[1].schema);
    for (let rewrite of ctx.deferred)
      rewrite();
    if (ctx.intersections.length) {
      let carriers = /* @__PURE__ */ new Map();
      for (let seen of ctx.seen.values())
        for (let json of [seen.schema, seen.def]) {
          let allOf = json?.allOf;
          if (!Array.isArray(allOf))
            continue;
          let existing = carriers.get(allOf);
          existing ? existing.push(json) : carriers.set(allOf, [json]);
        }
      for (let allOf of ctx.intersections)
        for (let json of carriers.get(allOf) ?? [])
          foldIntersection(json);
    }
  }
  let result = {};
  if (ctx.target === "draft-2020-12" ? result.$schema = "https://json-schema.org/draft/2020-12/schema" : ctx.target === "draft-07" ? result.$schema = "http://json-schema.org/draft-07/schema#" : ctx.target === "draft-04" ? result.$schema = "http://json-schema.org/draft-04/schema#" : ctx.target, ctx.external?.uri) {
    let id = ctx.external.registry.get(schema)?.id;
    if (!id)
      throw new Error("Schema is missing an `id` property");
    result.$id = ctx.external.uri(id);
  }
  assignProps(result, root.defId ? root.schema : root.def ?? root.schema);
  let rootMetaId = ctx.metadataRegistry.get(schema)?.id;
  rootMetaId !== void 0 && result.id === rootMetaId && delete result.id;
  let defs = ctx.external?.defs ?? {};
  if (!ctx.external || ctx.sharedEmitDoneFor !== ctx.external)
    for (let entry of ctx.seen.entries()) {
      let seen = entry[1];
      seen.def && seen.defId && (seen.def.id === seen.defId && delete seen.def.id, assignProp(defs, seen.defId, seen.def));
    }
  ctx.external && (ctx.sharedEmitDoneFor = ctx.external), ctx.external || Object.keys(defs).length > 0 && (ctx.target === "draft-2020-12" ? result.$defs = defs : result.definitions = defs);
  try {
    let finalized = JSON.parse(JSON.stringify(result));
    return Object.defineProperty(finalized, "~standard", {
      value: {
        ...schema["~standard"],
        jsonSchema: {
          input: createStandardJSONSchemaMethod(schema, "input", ctx.processors),
          output: createStandardJSONSchemaMethod(schema, "output", ctx.processors)
        }
      },
      enumerable: !1,
      writable: !1
    }), finalized;
  } catch {
    throw new Error("Error converting schema to JSON.");
  }
}
function isTransforming(_schema, _ctx) {
  let ctx = _ctx ?? { seen: /* @__PURE__ */ new Set() };
  if (ctx.seen.has(_schema))
    return !1;
  ctx.seen.add(_schema);
  let def = _schema._zod.def;
  if (def.type === "transform")
    return !0;
  if (def.type === "array")
    return isTransforming(def.element, ctx);
  if (def.type === "set")
    return isTransforming(def.valueType, ctx);
  if (def.type === "lazy")
    return isTransforming(def.getter(), ctx);
  if (def.type === "promise" || def.type === "optional" || def.type === "nonoptional" || def.type === "nullable" || def.type === "readonly" || def.type === "default" || def.type === "prefault" || def.type === "catch")
    return isTransforming(def.innerType, ctx);
  if (def.type === "intersection")
    return isTransforming(def.left, ctx) || isTransforming(def.right, ctx);
  if (def.type === "record" || def.type === "map")
    return isTransforming(def.keyType, ctx) || isTransforming(def.valueType, ctx);
  if (def.type === "pipe")
    return _schema._zod.traits.has("$ZodCodec") ? !0 : isTransforming(def.in, ctx) || isTransforming(def.out, ctx);
  if (def.type === "object") {
    for (let key in def.shape)
      if (isTransforming(def.shape[key], ctx))
        return !0;
    return !1;
  }
  if (def.type === "union") {
    for (let option of def.options)
      if (isTransforming(option, ctx))
        return !0;
    return !1;
  }
  if (def.type === "tuple") {
    for (let item of def.items)
      if (isTransforming(item, ctx))
        return !0;
    return !!(def.rest && isTransforming(def.rest, ctx));
  }
  return !1;
}
var createToJSONSchemaMethod = (schema, processors = {}) => (params) => {
  let ctx = initializeContext({ ...params, processors });
  return processSchema(schema, ctx), extractDefs(ctx, schema), finalize(ctx, schema);
}, createStandardJSONSchemaMethod = (schema, io, processors = {}) => (params) => {
  let { libraryOptions, target } = params ?? {}, ctx = initializeContext({ ...libraryOptions ?? {}, target, io, processors });
  return processSchema(schema, ctx), extractDefs(ctx, schema), finalize(ctx, schema);
};

// node_modules/zod/v4/core/json-schema-processors.js
var narrowMin = (agg, key, value) => {
  (agg[key] === void 0 || value > agg[key]) && (agg[key] = value);
}, narrowMax = (agg, key, value) => {
  (agg[key] === void 0 || value < agg[key]) && (agg[key] = value);
}, narrowBoth = (agg, value) => {
  narrowMin(agg, "minimum", value), narrowMax(agg, "maximum", value);
}, addDivisor = (agg, value) => {
  agg.multipleOf ?? (agg.multipleOf = []), agg.multipleOf.includes(value) || agg.multipleOf.push(value);
}, addPattern = (agg, pattern) => {
  agg.patterns ?? (agg.patterns = /* @__PURE__ */ new Set()), agg.patterns.add(pattern);
}, intersectMime = (agg, mime) => {
  agg.mime = agg.mime ? agg.mime.filter((m) => mime.includes(m)) : [...mime];
}, setFormat = (agg, format) => {
  agg.format = format, format.includes("int") && (agg.isInt = !0);
}, minContributor = (agg, def) => narrowMin(agg, "minimum", def.minimum), maxContributor = (agg, def) => narrowMax(agg, "maximum", def.maximum), formatContributor = (ranges) => (agg, def) => {
  setFormat(agg, def.format);
  let [minimum, maximum] = ranges[def.format];
  narrowMin(agg, "minimum", minimum), narrowMax(agg, "maximum", maximum);
}, contributors = {
  greater_than: (agg, def) => narrowMin(agg, def.inclusive ? "minimum" : "exclusiveMinimum", def.value),
  less_than: (agg, def) => narrowMax(agg, def.inclusive ? "maximum" : "exclusiveMaximum", def.value),
  multiple_of: (agg, def) => addDivisor(agg, def.value),
  number_format: formatContributor(NUMBER_FORMAT_RANGES),
  bigint_format: formatContributor(BIGINT_FORMAT_RANGES),
  min_length: minContributor,
  max_length: maxContributor,
  length_equals: (agg, def) => narrowBoth(agg, def.length),
  min_size: minContributor,
  max_size: maxContributor,
  size_equals: (agg, def) => narrowBoth(agg, def.size),
  string_format: (agg, def) => {
    setFormat(agg, def.format), def.pattern && addPattern(agg, def.pattern), (def.format === "base64" || def.format === "base64url") && (agg.contentEncoding = def.format), (def.local || def.precision === -1) && (agg.laxFormat = !0);
  },
  mime_type: (agg, def) => intersectMime(agg, def.mime)
};
function aggregateChecks(schema) {
  let agg = {}, def = schema._zod.def, list = schema._zod.traits.has("$ZodCheck") ? [schema, ...def.checks ?? []] : def.checks ?? [];
  for (let ch of list)
    contributors[ch._zod.def.check]?.(agg, ch._zod.def);
  let bag = schema._zod.bag;
  bag.minimum !== void 0 && narrowMin(agg, "minimum", bag.minimum), bag.exclusiveMinimum !== void 0 && narrowMin(agg, "exclusiveMinimum", bag.exclusiveMinimum), bag.maximum !== void 0 && narrowMax(agg, "maximum", bag.maximum), bag.exclusiveMaximum !== void 0 && narrowMax(agg, "exclusiveMaximum", bag.exclusiveMaximum), bag.multipleOf !== void 0 && addDivisor(agg, bag.multipleOf), bag.format !== void 0 && (agg.format ?? (agg.format = bag.format), bag.format.includes("int") && (agg.isInt = !0)), bag.mime && intersectMime(agg, bag.mime);
  for (let pattern of bag.patterns ?? [])
    addPattern(agg, pattern);
  return agg;
}
var formatMap = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
  // do not set
}, exactPatterns = /* @__PURE__ */ new Map([
  [base64Charset, base64],
  [base64urlCharset, base64url]
]), exactPattern = (p) => exactPatterns.get(p) ?? p, stringProcessor = (schema, ctx, _json, _params) => {
  let json = _json;
  json.type = "string";
  let { minimum, maximum, format, patterns, contentEncoding, laxFormat } = aggregateChecks(schema);
  if (typeof minimum == "number" && (json.minLength = minimum), typeof maximum == "number" && (json.maxLength = maximum), format && (json.format = formatMap[format] ?? format, json.format === "" && delete json.format, (format === "time" || laxFormat) && delete json.format), contentEncoding && (json.contentEncoding = contentEncoding), patterns && patterns.size > 0) {
    let patternList = [...patterns].map(exactPattern);
    patternList.length === 1 ? json.pattern = patternList[0].source : patternList.length > 1 && (json.allOf = [
      ...patternList.map((regex) => ({
        ...ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0" ? { type: "string" } : {},
        pattern: regex.source
      }))
    ]);
  }
}, numberProcessor = (schema, ctx, _json, params) => {
  let json = _json, { minimum, maximum, multipleOf, exclusiveMaximum, exclusiveMinimum, isInt } = aggregateChecks(schema);
  json.type = isInt ? "integer" : "number";
  let exMin = typeof exclusiveMinimum == "number" && exclusiveMinimum >= (minimum ?? Number.NEGATIVE_INFINITY), exMax = typeof exclusiveMaximum == "number" && exclusiveMaximum <= (maximum ?? Number.POSITIVE_INFINITY), legacy = ctx.target === "draft-04" || ctx.target === "openapi-3.0";
  if (exMin ? legacy ? (json.minimum = exclusiveMinimum, json.exclusiveMinimum = !0) : json.exclusiveMinimum = exclusiveMinimum : typeof minimum == "number" && (json.minimum = minimum), exMax ? legacy ? (json.maximum = exclusiveMaximum, json.exclusiveMaximum = !0) : json.exclusiveMaximum = exclusiveMaximum : typeof maximum == "number" && (json.maximum = maximum), multipleOf) {
    let divisors = /* @__PURE__ */ new Set();
    for (let divisor of multipleOf)
      Number.isFinite(divisor) && divisor !== 0 ? divisors.add(Math.abs(divisor)) : handleUnrepresentable(schema, ctx, json, params, `A multipleOf divisor of ${divisor} cannot be represented in JSON Schema`);
    let [first, ...rest] = divisors;
    first !== void 0 && (json.multipleOf = first), rest.length && (json.allOf = [...json.allOf ?? [], ...rest.map((m) => ({ multipleOf: m }))]);
  }
};
var nullProcessor = (_schema, ctx, json, _params) => {
  ctx.target === "openapi-3.0" ? (json.type = "string", json.nullable = !0, json.enum = [null]) : json.type = "null";
};
var neverProcessor = (_schema, _ctx, json, _params) => {
  json.not = {};
};
var unknownProcessor = (_schema, _ctx, _json, _params) => {
};
var enumProcessor = (schema, _ctx, json, _params) => {
  let def = schema._zod.def, values = getEnumValues(def.entries);
  if (values.length === 0) {
    json.not = {};
    return;
  }
  values.every((v) => typeof v == "number") && (json.type = "number"), values.every((v) => typeof v == "string") && (json.type = "string"), json.enum = values;
}, literalProcessor = (schema, ctx, json, params) => {
  let def = schema._zod.def;
  if (def.values.length === 0) {
    json.not = {};
    return;
  }
  let vals = [];
  for (let val of def.values)
    if (val === void 0) {
      if (handleUnrepresentable(schema, ctx, json, params, "Literal `undefined` cannot be represented in JSON Schema"))
        return;
    } else if (typeof val == "bigint") {
      if (handleUnrepresentable(schema, ctx, json, params, "BigInt literals cannot be represented in JSON Schema"))
        return;
      vals.push(Number(val));
    } else
      vals.push(val);
  if (vals.length !== 0)
    if (vals.length === 1) {
      let val = vals[0];
      json.type = val === null ? "null" : typeof val, ctx.target === "draft-04" || ctx.target === "openapi-3.0" ? json.enum = [val] : json.const = val;
    } else
      vals.every((v) => typeof v == "number") && (json.type = "number"), vals.every((v) => typeof v == "string") && (json.type = "string"), vals.every((v) => typeof v == "boolean") && (json.type = "boolean"), vals.every((v) => v === null) && (json.type = "null"), json.enum = vals;
};
var customProcessor = (schema, ctx, json, params) => {
  handleUnrepresentable(schema, ctx, json, params, "Custom types cannot be represented in JSON Schema");
};
var transformProcessor = (schema, ctx, json, params) => {
  handleUnrepresentable(schema, ctx, json, params, "Transforms cannot be represented in JSON Schema");
};
var arrayProcessor = (schema, ctx, _json, params) => {
  let json = _json, def = schema._zod.def, { minimum, maximum } = aggregateChecks(schema);
  typeof minimum == "number" && (json.minItems = minimum), typeof maximum == "number" && (json.maxItems = maximum), json.type = "array", json.items = processSchema(def.element, ctx, {
    ...params,
    path: [...params.path, "items"]
  });
};
function inputOptin(schema) {
  let def = schema._zod.def;
  return def.type === "pipe" && def.in._zod.traits.has("$ZodTransform") ? inputOptin(def.out) : def.type === "catch" ? inputOptin(def.innerType) : schema._zod.optin;
}
var objectProcessor = (schema, ctx, _json, params) => {
  let json = _json, def = schema._zod.def, shape = def.shape;
  if (Object.getOwnPropertySymbols(shape).length && handleUnrepresentable(schema, ctx, json, params, "Symbol keys cannot be represented in JSON Schema"))
    return;
  json.type = "object", json.properties = {};
  for (let key in shape)
    assignProp(json.properties, key, processSchema(shape[key], ctx, {
      ...params,
      path: [...params.path, "properties", key]
    }));
  let requiredKeys = [];
  for (let key of Object.keys(shape)) {
    let field = def.shape[key];
    (ctx.io === "input" ? inputOptin(field) === void 0 : field._zod.optout === void 0) && requiredKeys.push(key);
  }
  requiredKeys.length > 0 && (json.required = requiredKeys), def.catchall?._zod.def.type === "never" ? json.additionalProperties = !1 : def.catchall ? def.catchall && (json.additionalProperties = processSchema(def.catchall, ctx, {
    ...params,
    path: [...params.path, "additionalProperties"]
  })) : ctx.io === "output" && (json.additionalProperties = !1);
}, unionProcessor = (schema, ctx, json, params) => {
  let def = schema._zod.def, isExclusive = def.inclusive === !1, options = def.options.map((x, i) => processSchema(x, ctx, {
    ...params,
    path: [...params.path, isExclusive ? "oneOf" : "anyOf", i]
  }));
  isExclusive ? json.oneOf = options : json.anyOf = options;
}, intersectionProcessor = (schema, ctx, json, params) => {
  let def = schema._zod.def, a = processSchema(def.left, ctx, {
    ...params,
    path: [...params.path, "allOf", 0]
  }), b = processSchema(def.right, ctx, {
    ...params,
    path: [...params.path, "allOf", 1]
  }), isSimpleIntersection = (val) => "allOf" in val && Object.keys(val).length === 1, allOf = [
    ...isSimpleIntersection(a) ? a.allOf : [a],
    ...isSimpleIntersection(b) ? b.allOf : [b]
  ];
  json.allOf = allOf, ctx.intersections.push(allOf);
};
function stringifyKeyNames(bySchema, json, visited) {
  if (json.$ref) {
    if (visited.has(json))
      return json;
    visited.add(json);
    let def = bySchema.get(json)?.def;
    if (!def)
      return json;
    let inlined = stringifyKeyNames(bySchema, def, visited);
    return inlined === def ? json : inlined;
  }
  for (let keyword of ["anyOf", "oneOf"]) {
    let branches = json[keyword];
    if (!Array.isArray(branches))
      continue;
    let mapped = branches.map((branch) => stringifyKeyNames(bySchema, branch, visited));
    mapped.some((branch, i) => branch !== branches[i]) && (json = { ...json, [keyword]: mapped });
  }
  let types = Array.isArray(json.type) ? json.type : [json.type], numericType = !types.includes("string") && types.some((t) => t === "number" || t === "integer"), values = json.enum ?? (json.const !== void 0 ? [json.const] : void 0);
  if (!numericType && !values?.some((v) => typeof v == "number"))
    return json;
  let { minimum, maximum, exclusiveMinimum, exclusiveMaximum, multipleOf, format, id, ...rest } = json;
  return rest.enum ? rest.enum = rest.enum.map((v) => typeof v == "number" ? String(v) : v) : typeof rest.const == "number" && (rest.const = String(rest.const)), numericType && (rest.type = "string", values || (rest.pattern = (types.includes("number") ? number : integer).source)), rest;
}
var pendingRecords = /* @__PURE__ */ new WeakMap();
function rewriteKeyNames(ctx) {
  let bySchema = /* @__PURE__ */ new Map();
  for (let entry of ctx.seen.values())
    entry.def && !bySchema.has(entry.schema) && bySchema.set(entry.schema, entry);
  let rewrites = /* @__PURE__ */ new Map();
  for (let record2 of pendingRecords.get(ctx) ?? []) {
    let seen = ctx.seen.get(record2), names = (seen?.def ?? seen?.schema)?.propertyNames;
    if (!names || names === !0 || rewrites.has(names))
      continue;
    let rewritten = stringifyKeyNames(bySchema, names, /* @__PURE__ */ new Set());
    rewritten !== names && rewrites.set(names, rewritten);
  }
  if (rewrites.size)
    for (let entry of ctx.seen.values())
      for (let carrier of [entry.schema, entry.def]) {
        let rewritten = carrier && rewrites.get(carrier.propertyNames);
        rewritten && (carrier.propertyNames = rewritten);
      }
}
var recordProcessor = (schema, ctx, _json, params) => {
  let json = _json, def = schema._zod.def;
  json.type = "object";
  let keyType = def.keyType, patterns = aggregateChecks(keyType).patterns;
  if (def.mode === "loose" && patterns && patterns.size > 0) {
    let valueSchema = processSchema(def.valueType, ctx, {
      ...params,
      path: [...params.path, "patternProperties", "*"]
    });
    json.patternProperties = {};
    for (let pattern of patterns)
      assignProp(json.patternProperties, exactPattern(pattern).source, valueSchema);
  } else {
    if (ctx.target === "draft-07" || ctx.target === "draft-2020-12") {
      json.propertyNames = processSchema(def.keyType, ctx, {
        ...params,
        path: [...params.path, "propertyNames"]
      });
      let pending = pendingRecords.get(ctx);
      pending || (pending = [], pendingRecords.set(ctx, pending), ctx.deferred.push(() => rewriteKeyNames(ctx))), pending.push(schema);
    }
    json.additionalProperties = processSchema(def.valueType, ctx, {
      ...params,
      path: [...params.path, "additionalProperties"]
    });
  }
  let keyValues = keyType._zod.values, omittableOnInput = ctx.io === "input" && inputOptin(def.valueType) !== void 0;
  if (keyValues && !def.partial && !omittableOnInput) {
    let validKeyValues = [...keyValues].filter((v) => typeof v == "string" || typeof v == "number");
    validKeyValues.length > 0 && (json.required = validKeyValues.map(String));
  }
}, nullableProcessor = (schema, ctx, json, params) => {
  let def = schema._zod.def, inner = processSchema(def.innerType, ctx, params), seen = ctx.seen.get(schema);
  ctx.target === "openapi-3.0" ? (seen.ref = def.innerType, json.nullable = !0) : json.anyOf = [inner, { type: "null" }];
}, nonoptionalProcessor = (schema, ctx, _json, params) => {
  let def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  let seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
}, UNREPRESENTABLE_DEFAULT = /* @__PURE__ */ Symbol();
function serializeDefaultValue(value, schema, ctx, json, params) {
  let unrepresentable = !1, serialized = JSON.stringify(value, (_, val) => typeof val != "bigint" ? val : (unrepresentable = !0, null));
  return unrepresentable ? (handleUnrepresentable(schema, ctx, json, params, "BigInt defaults cannot be represented in JSON Schema"), UNREPRESENTABLE_DEFAULT) : JSON.parse(serialized);
}
var defaultProcessor = (schema, ctx, json, params) => {
  let def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  let seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  let value = serializeDefaultValue(def.defaultValue, schema, ctx, json, params);
  value !== UNREPRESENTABLE_DEFAULT && (json.default = value);
}, prefaultProcessor = (schema, ctx, json, params) => {
  let def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  let seen = ctx.seen.get(schema);
  if (seen.ref = def.innerType, ctx.io !== "input")
    return;
  let value = serializeDefaultValue(def.defaultValue, schema, ctx, json, params);
  value !== UNREPRESENTABLE_DEFAULT && (json._prefault = value);
}, catchProcessor = (schema, ctx, json, params) => {
  let def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  let seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  let catchValue;
  try {
    catchValue = def.catchValue(void 0);
  } catch {
    handleUnrepresentable(schema, ctx, json, params, "Dynamic catch values are not supported in JSON Schema");
    return;
  }
  json.default = catchValue;
}, pipeProcessor = (schema, ctx, _json, params) => {
  let def = schema._zod.def, inIsTransform = def.in._zod.traits.has("$ZodTransform"), innerType = ctx.io === "input" ? inIsTransform ? def.out : def.in : def.out;
  processSchema(innerType, ctx, params);
  let seen = ctx.seen.get(schema);
  seen.ref = innerType;
}, readonlyProcessor = (schema, ctx, json, params) => {
  let def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  let seen = ctx.seen.get(schema);
  seen.ref = def.innerType, json.readOnly = !0;
};
var optionalProcessor = (schema, ctx, _json, params) => {
  let def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  let seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};

// node_modules/zod/v4/classic/errors.js
var _installedErrorProtos = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function _lazyMethod(proto, key, make) {
  Object.defineProperty(proto, key, {
    configurable: !0,
    enumerable: !1,
    get() {
      let value = make(this);
      return Object.defineProperty(this, key, { value, configurable: !0, writable: !0 }), value;
    },
    set(value) {
      Object.defineProperty(this, key, { value, configurable: !0, writable: !0 });
    }
  });
}
var initializer2 = (inst, issues) => {
  $ZodError.init(inst, issues), inst.name = "ZodError";
  let proto = Object.getPrototypeOf(inst);
  _installedErrorProtos.has(proto) || (_installedErrorProtos.add(proto), _lazyMethod(proto, "format", (self) => (mapper) => formatError(self, mapper)), _lazyMethod(proto, "flatten", (self) => (mapper) => flattenError(self, mapper)), _lazyMethod(proto, "addIssue", (self) => (issue2) => {
    self.issues.push(issue2), self.message = JSON.stringify(self.issues, jsonStringifyReplacer, 2);
  }), _lazyMethod(proto, "addIssues", (self) => (issues2) => {
    self.issues.push(...issues2), self.message = JSON.stringify(self.issues, jsonStringifyReplacer, 2);
  }), Object.defineProperty(proto, "isEmpty", {
    configurable: !0,
    enumerable: !1,
    get() {
      return this.issues.length === 0;
    }
  }));
};
var ZodRealError = /* @__PURE__ */ $constructor("ZodError", initializer2, void 0, {
  Parent: Error
});

// node_modules/zod/v4/classic/parse.js
var parse = /* @__PURE__ */ _parse(ZodRealError), parseAsync = /* @__PURE__ */ _parseAsync(ZodRealError), safeParse = /* @__PURE__ */ _safeParse(ZodRealError), safeParseAsync = /* @__PURE__ */ _safeParseAsync(ZodRealError), encode = /* @__PURE__ */ _encode(ZodRealError), decode = /* @__PURE__ */ _decode(ZodRealError), encodeAsync = /* @__PURE__ */ _encodeAsync(ZodRealError), decodeAsync = /* @__PURE__ */ _decodeAsync(ZodRealError), safeEncode = /* @__PURE__ */ _safeEncode(ZodRealError), safeDecode = /* @__PURE__ */ _safeDecode(ZodRealError), safeEncodeAsync = /* @__PURE__ */ _safeEncodeAsync(ZodRealError), safeDecodeAsync = /* @__PURE__ */ _safeDecodeAsync(ZodRealError);

// node_modules/zod/v4/classic/schemas.js
function _ensureDefaultLocale() {
  globalConfig.localeError || config(en_default());
}
function _ensureDefaultMemoizer() {
  globalConfig.memoizer || config({ memoizer: memoizer() });
}
var ZodType = /* @__PURE__ */ $constructor("ZodType", (inst, def) => (_ensureDefaultLocale(), $ZodType.init(inst, def), inst.def = def, inst.type = def.type, inst), {
  check(...chks) {
    let def = this.def;
    return this.clone(util_exports.mergeDefs(def, {
      checks: [
        ...def.checks ?? [],
        ...chks.map((ch) => typeof ch == "function" ? { _zod: { check: ch, def: { check: "custom" }, onattach: [] } } : ch)
      ]
    }), { parent: !0 });
  },
  with(...chks) {
    return this.check(...chks);
  },
  clone(def, params) {
    return clone(this, def, params);
  },
  brand() {
    return this;
  },
  register(reg, meta2) {
    return reg.add(this, meta2), this;
  },
  refine(check, params) {
    return this.check(refine(check, params));
  },
  superRefine(refinement, params) {
    return this.check(superRefine(refinement, params));
  },
  overwrite(fn) {
    return this.check(_overwrite(fn));
  },
  optional() {
    return optional(this);
  },
  exactOptional() {
    return exactOptional(this);
  },
  nullable() {
    return nullable(this);
  },
  nullish() {
    return optional(nullable(this));
  },
  nonoptional(params) {
    return nonoptional(this, params);
  },
  array() {
    return array(this);
  },
  or(arg) {
    return union([this, arg]);
  },
  and(arg) {
    return intersection(this, arg);
  },
  transform(tx) {
    return pipe(this, transform(tx));
  },
  default(d) {
    return _default(this, d);
  },
  prefault(d) {
    return prefault(this, d);
  },
  catch(params) {
    return _catch(this, params);
  },
  pipe(target) {
    return pipe(this, target);
  },
  readonly() {
    return readonly(this);
  },
  describe(description) {
    let cl = this.clone();
    return globalRegistry.add(cl, { description }), cl;
  },
  meta(...args) {
    if (args.length === 0)
      return globalRegistry.get(this);
    let cl = this.clone();
    return globalRegistry.add(cl, args[0]), cl;
  },
  isOptional() {
    return this.safeParse(void 0).success;
  },
  isNullable() {
    return this.safeParse(null).success;
  },
  apply(fn, ...args) {
    return args.length === 0 ? fn(this) : fn(this, ...args);
  },
  // Overrides core's `~standard` to add `jsonSchema`. Must stay a prototype entry: redefining it per instance demotes instances to dictionary mode.
  get "~standard"() {
    return util_exports.hide(this, "~standard", {
      ...standardProps(this),
      jsonSchema: {
        input: createStandardJSONSchemaMethod(this, "input"),
        output: createStandardJSONSchemaMethod(this, "output")
      }
    });
  },
  set "~standard"(value) {
    util_exports.own(this, "~standard", value);
  },
  parse: function _parse2(data, params) {
    return parse(this, data, params, { callee: _parse2 });
  },
  parseAsync: async function _parseAsync2(data, params) {
    return await parseAsync(this, data, params, { callee: _parseAsync2 });
  },
  safeParse(data, params) {
    return safeParse(this, data, params);
  },
  async safeParseAsync(data, params) {
    return safeParseAsync(this, data, params);
  },
  // `spa` is an alias: same function object as `safeParseAsync`, as before.
  get spa() {
    return this?.safeParseAsync;
  },
  set spa(value) {
    util_exports.own(this, "spa", value);
  },
  validate(data, params) {
    return validate(this, data, params);
  },
  validateAsync(data, params) {
    return validateAsync(this, data, params);
  },
  encode: function _encode2(data, params) {
    return encode(this, data, params, { callee: _encode2 });
  },
  decode: function _decode2(data, params) {
    return decode(this, data, params, { callee: _decode2 });
  },
  encodeAsync: async function _encodeAsync2(data, params) {
    return await encodeAsync(this, data, params, { callee: _encodeAsync2 });
  },
  decodeAsync: async function _decodeAsync2(data, params) {
    return await decodeAsync(this, data, params, { callee: _decodeAsync2 });
  },
  safeEncode(data, params) {
    return safeEncode(this, data, params);
  },
  safeDecode(data, params) {
    return safeDecode(this, data, params);
  },
  async safeEncodeAsync(data, params) {
    return safeEncodeAsync(this, data, params);
  },
  async safeDecodeAsync(data, params) {
    return safeDecodeAsync(this, data, params);
  },
  toJSONSchema(params) {
    return createToJSONSchemaMethod(this, {})(params);
  },
  // Reads through to the registry on every access, so it must not cache.
  get description() {
    return globalRegistry.get(this)?.description;
  },
  // No setter: `schema._def = x` throws, as it did when `_def` was a non-writable own property.
  get _def() {
    return this._zod.def;
  }
}), _ZodString = /* @__PURE__ */ $constructor(
  "_ZodString",
  (inst, def) => {
    $ZodString.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json, params) => stringProcessor(inst, ctx, json, params);
  },
  /* @__PURE__ */ util_exports.derived({
    format: (inst) => aggregateChecks(inst).format ?? null,
    minLength: (inst) => aggregateChecks(inst).minimum ?? null,
    maxLength: (inst) => aggregateChecks(inst).maximum ?? null
  }, {
    regex(...args) {
      return this.check(_regex(...args));
    },
    includes(...args) {
      return this.check(_includes(...args));
    },
    startsWith(...args) {
      return this.check(_startsWith(...args));
    },
    endsWith(...args) {
      return this.check(_endsWith(...args));
    },
    min(...args) {
      return this.check(_minLength(...args));
    },
    max(...args) {
      return this.check(_maxLength(...args));
    },
    length(...args) {
      return this.check(_length(...args));
    },
    nonempty(...args) {
      return this.check(_minLength(1, ...args));
    },
    lowercase(params) {
      return this.check(_lowercase(params));
    },
    uppercase(params) {
      return this.check(_uppercase(params));
    },
    trim() {
      return this.check(_trim());
    },
    normalize(...args) {
      return this.check(_normalize(...args));
    },
    toLowerCase() {
      return this.check(_toLowerCase());
    },
    toUpperCase() {
      return this.check(_toUpperCase());
    },
    slugify() {
      return this.check(_slugify());
    }
  })
), ZodString = /* @__PURE__ */ $constructor("ZodString", (inst, def) => {
  $ZodString.init(inst, def), _ZodString.init(inst, def);
}, {
  email(params) {
    return this.check(_email(ZodEmail, params));
  },
  url(params) {
    return this.check(_url(ZodURL, params));
  },
  jwt(params) {
    return this.check(_jwt(ZodJWT, params));
  },
  emoji(params) {
    return this.check(_emoji2(ZodEmoji, params));
  },
  guid(params) {
    return this.check(_guid(ZodGUID, params));
  },
  uuid(params) {
    return this.check(_uuid(ZodUUID, params));
  },
  uuidv4(params) {
    return this.check(_uuidv4(ZodUUID, params));
  },
  uuidv6(params) {
    return this.check(_uuidv6(ZodUUID, params));
  },
  uuidv7(params) {
    return this.check(_uuidv7(ZodUUID, params));
  },
  nanoid(params) {
    return this.check(_nanoid(ZodNanoID, params));
  },
  cuid(params) {
    return this.check(_cuid(ZodCUID, params));
  },
  cuid2(params) {
    return this.check(_cuid2(ZodCUID2, params));
  },
  ulid(params) {
    return this.check(_ulid(ZodULID, params));
  },
  base64(params) {
    return this.check(_base64(ZodBase64, params));
  },
  base64url(params) {
    return this.check(_base64url(ZodBase64URL, params));
  },
  xid(params) {
    return this.check(_xid(ZodXID, params));
  },
  ksuid(params) {
    return this.check(_ksuid(ZodKSUID, params));
  },
  ipv4(params) {
    return this.check(_ipv4(ZodIPv4, params));
  },
  ipv6(params) {
    return this.check(_ipv6(ZodIPv6, params));
  },
  cidrv4(params) {
    return this.check(_cidrv4(ZodCIDRv4, params));
  },
  cidrv6(params) {
    return this.check(_cidrv6(ZodCIDRv6, params));
  },
  e164(params) {
    return this.check(_e164(ZodE164, params));
  },
  datetime(params) {
    return this.check(_isoDateTime(ZodISODateTime, params));
  },
  date(params) {
    return this.check(_isoDate(ZodISODate, params));
  },
  time(params) {
    return this.check(_isoTime(ZodISOTime, params));
  },
  duration(params) {
    return this.check(_isoDuration(ZodISODuration, params));
  }
});
function string2(params) {
  return _string(ZodString, params);
}
var ZodStringFormat = /* @__PURE__ */ $constructor("ZodStringFormat", (inst, def) => {
  $ZodStringFormat.init(inst, def), _ZodString.init(inst, def);
}), ZodISODateTime = /* @__PURE__ */ $constructor("ZodISODateTime", (inst, def) => {
  $ZodISODateTime.init(inst, def), ZodStringFormat.init(inst, def);
}), ZodISODate = /* @__PURE__ */ $constructor("ZodISODate", (inst, def) => {
  $ZodISODate.init(inst, def), ZodStringFormat.init(inst, def);
}), ZodISOTime = /* @__PURE__ */ $constructor("ZodISOTime", (inst, def) => {
  $ZodISOTime.init(inst, def), ZodStringFormat.init(inst, def);
}), ZodISODuration = /* @__PURE__ */ $constructor("ZodISODuration", (inst, def) => {
  $ZodISODuration.init(inst, def), ZodStringFormat.init(inst, def);
}), ZodEmail = /* @__PURE__ */ $constructor("ZodEmail", (inst, def) => {
  $ZodEmail.init(inst, def), ZodStringFormat.init(inst, def);
});
var ZodGUID = /* @__PURE__ */ $constructor("ZodGUID", (inst, def) => {
  $ZodGUID.init(inst, def), ZodStringFormat.init(inst, def);
});
var ZodUUID = /* @__PURE__ */ $constructor("ZodUUID", (inst, def) => {
  $ZodUUID.init(inst, def), ZodStringFormat.init(inst, def);
});
var ZodURL = /* @__PURE__ */ $constructor("ZodURL", (inst, def) => {
  $ZodURL.init(inst, def), ZodStringFormat.init(inst, def);
});
function url(params) {
  return _url(ZodURL, params);
}
var ZodEmoji = /* @__PURE__ */ $constructor("ZodEmoji", (inst, def) => {
  $ZodEmoji.init(inst, def), ZodStringFormat.init(inst, def);
});
var ZodNanoID = /* @__PURE__ */ $constructor("ZodNanoID", (inst, def) => {
  $ZodNanoID.init(inst, def), ZodStringFormat.init(inst, def);
});
var ZodCUID = /* @__PURE__ */ $constructor("ZodCUID", (inst, def) => {
  $ZodCUID.init(inst, def), ZodStringFormat.init(inst, def);
});
var ZodCUID2 = /* @__PURE__ */ $constructor("ZodCUID2", (inst, def) => {
  $ZodCUID2.init(inst, def), ZodStringFormat.init(inst, def);
});
var ZodULID = /* @__PURE__ */ $constructor("ZodULID", (inst, def) => {
  $ZodULID.init(inst, def), ZodStringFormat.init(inst, def);
});
var ZodXID = /* @__PURE__ */ $constructor("ZodXID", (inst, def) => {
  $ZodXID.init(inst, def), ZodStringFormat.init(inst, def);
});
var ZodKSUID = /* @__PURE__ */ $constructor("ZodKSUID", (inst, def) => {
  $ZodKSUID.init(inst, def), ZodStringFormat.init(inst, def);
});
var ZodIPv4 = /* @__PURE__ */ $constructor("ZodIPv4", (inst, def) => {
  $ZodIPv4.init(inst, def), ZodStringFormat.init(inst, def);
});
var ZodIPv6 = /* @__PURE__ */ $constructor("ZodIPv6", (inst, def) => {
  $ZodIPv6.init(inst, def), ZodStringFormat.init(inst, def);
});
var ZodCIDRv4 = /* @__PURE__ */ $constructor("ZodCIDRv4", (inst, def) => {
  $ZodCIDRv4.init(inst, def), ZodStringFormat.init(inst, def);
});
var ZodCIDRv6 = /* @__PURE__ */ $constructor("ZodCIDRv6", (inst, def) => {
  $ZodCIDRv6.init(inst, def), ZodStringFormat.init(inst, def);
});
var ZodBase64 = /* @__PURE__ */ $constructor("ZodBase64", (inst, def) => {
  $ZodBase64.init(inst, def), ZodStringFormat.init(inst, def);
});
var ZodBase64URL = /* @__PURE__ */ $constructor("ZodBase64URL", (inst, def) => {
  $ZodBase64URL.init(inst, def), ZodStringFormat.init(inst, def);
});
var ZodE164 = /* @__PURE__ */ $constructor("ZodE164", (inst, def) => {
  $ZodE164.init(inst, def), ZodStringFormat.init(inst, def);
});
var ZodJWT = /* @__PURE__ */ $constructor("ZodJWT", (inst, def) => {
  $ZodJWT.init(inst, def), ZodStringFormat.init(inst, def);
});
var ZodNumber = /* @__PURE__ */ $constructor(
  "ZodNumber",
  (inst, def) => {
    $ZodNumber.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json, params) => numberProcessor(inst, ctx, json, params), inst.isFinite = !0;
  },
  /* @__PURE__ */ util_exports.derived({
    minValue: (inst) => {
      let { minimum, exclusiveMinimum } = aggregateChecks(inst);
      return Math.max(minimum ?? Number.NEGATIVE_INFINITY, exclusiveMinimum ?? Number.NEGATIVE_INFINITY);
    },
    maxValue: (inst) => {
      let { maximum, exclusiveMaximum } = aggregateChecks(inst);
      return Math.min(maximum ?? Number.POSITIVE_INFINITY, exclusiveMaximum ?? Number.POSITIVE_INFINITY);
    },
    isInt: (inst) => {
      let { isInt, multipleOf } = aggregateChecks(inst);
      return !!isInt || !!multipleOf?.some(Number.isSafeInteger);
    },
    format: (inst) => aggregateChecks(inst).format ?? null
  }, {
    gt(value, params) {
      return this.check(_gt(value, params));
    },
    gte(value, params) {
      return this.check(_gte(value, params));
    },
    min(value, params) {
      return this.check(_gte(value, params));
    },
    lt(value, params) {
      return this.check(_lt(value, params));
    },
    lte(value, params) {
      return this.check(_lte(value, params));
    },
    max(value, params) {
      return this.check(_lte(value, params));
    },
    int(params) {
      return this.check(int(params));
    },
    safe(params) {
      return this.check(int(params));
    },
    positive(params) {
      return this.check(_gt(0, params));
    },
    nonnegative(params) {
      return this.check(_gte(0, params));
    },
    negative(params) {
      return this.check(_lt(0, params));
    },
    nonpositive(params) {
      return this.check(_lte(0, params));
    },
    multipleOf(value, params) {
      return this.check(_multipleOf(value, params));
    },
    step(value, params) {
      return this.check(_multipleOf(value, params));
    },
    finite() {
      return this;
    }
  })
);
function number2(params) {
  return _number(ZodNumber, params);
}
var ZodNumberFormat = /* @__PURE__ */ $constructor("ZodNumberFormat", (inst, def) => {
  $ZodNumberFormat.init(inst, def), ZodNumber.init(inst, def);
});
function int(params) {
  return _int(ZodNumberFormat, params);
}
var ZodNull = /* @__PURE__ */ $constructor("ZodNull", (inst, def) => {
  $ZodNull.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json, params) => nullProcessor(inst, ctx, json, params);
});
function _null3(params) {
  return _null2(ZodNull, params);
}
var ZodUnknown = /* @__PURE__ */ $constructor("ZodUnknown", (inst, def) => {
  $ZodUnknown.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json, params) => unknownProcessor(inst, ctx, json, params);
});
function unknown() {
  return _unknown(ZodUnknown);
}
var ZodNever = /* @__PURE__ */ $constructor("ZodNever", (inst, def) => {
  $ZodNever.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json, params) => neverProcessor(inst, ctx, json, params);
});
function never(params) {
  return _never(ZodNever, params);
}
var ZodArray = /* @__PURE__ */ $constructor("ZodArray", (inst, def) => {
  _ensureDefaultMemoizer(), $ZodArray.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json, params) => arrayProcessor(inst, ctx, json, params), inst.element = def.element;
}, {
  min(n, params) {
    return this.check(_minLength(n, params));
  },
  nonempty(params) {
    return this.check(_minLength(1, params));
  },
  max(n, params) {
    return this.check(_maxLength(n, params));
  },
  length(n, params) {
    return this.check(_length(n, params));
  },
  unwrap() {
    return this.element;
  }
});
function array(element, params) {
  return _array(ZodArray, element, params);
}
var ZodObject = /* @__PURE__ */ $constructor("ZodObject", (inst, def) => {
  _ensureDefaultMemoizer(), $ZodObjectJIT.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json, params) => objectProcessor(inst, ctx, json, params), util_exports.installLazyProp(inst, "shape", (self) => self._zod.def.shape, !1);
}, {
  keyof() {
    return _enum(Object.keys(this._zod.def.shape));
  },
  catchall(catchall) {
    return this.clone(util_exports.mergeDefs(this._zod.def, { catchall }));
  },
  passthrough() {
    return this.clone(util_exports.mergeDefs(this._zod.def, { catchall: unknown() }));
  },
  loose() {
    return this.clone(util_exports.mergeDefs(this._zod.def, { catchall: unknown() }));
  },
  strict() {
    return this.clone(util_exports.mergeDefs(this._zod.def, { catchall: never() }));
  },
  strip() {
    return this.clone(util_exports.mergeDefs(this._zod.def, { catchall: void 0 }));
  },
  extend(incoming) {
    return util_exports.extend(this, incoming);
  },
  safeExtend(incoming) {
    return util_exports.safeExtend(this, incoming);
  },
  merge(other) {
    return util_exports.merge(this, other);
  },
  pick(mask) {
    return util_exports.pick(this, mask);
  },
  omit(mask) {
    return util_exports.omit(this, mask);
  },
  partial(...args) {
    return util_exports.partial(ZodOptional, this, args[0]);
  },
  exactPartial(...args) {
    return util_exports.partial(ZodExactOptional, this, args[0], "exactPartial");
  },
  required(...args) {
    return util_exports.required(ZodNonOptional, this, args[0]);
  }
});
function strictObject(shape, params) {
  return new ZodObject({
    type: "object",
    shape,
    catchall: never(),
    ...util_exports.normalizeParams(params)
  });
}
var ZodUnion = /* @__PURE__ */ $constructor("ZodUnion", (inst, def) => {
  $ZodUnion.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json, params) => unionProcessor(inst, ctx, json, params), inst.options = def.options;
});
function union(options, params) {
  return new ZodUnion({
    type: "union",
    options,
    ...util_exports.normalizeParams(params)
  });
}
var ZodIntersection = /* @__PURE__ */ $constructor("ZodIntersection", (inst, def) => {
  $ZodIntersection.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json, params) => intersectionProcessor(inst, ctx, json, params);
});
function intersection(left, right) {
  return new ZodIntersection({
    type: "intersection",
    left,
    right
  });
}
var ZodRecord = /* @__PURE__ */ $constructor("ZodRecord", (inst, def) => {
  _ensureDefaultMemoizer(), $ZodRecord.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json, params) => recordProcessor(inst, ctx, json, params), inst.keyType = def.keyType, inst.valueType = def.valueType;
});
function record(keyType, valueType, params) {
  return !valueType || !valueType._zod ? new ZodRecord({
    type: "record",
    keyType: string2(),
    valueType: keyType,
    ...util_exports.normalizeParams(valueType)
  }) : new ZodRecord({
    type: "record",
    keyType,
    valueType,
    ...util_exports.normalizeParams(params)
  });
}
var ZodEnum = /* @__PURE__ */ $constructor("ZodEnum", (inst, def) => {
  $ZodEnum.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json, params) => enumProcessor(inst, ctx, json, params), inst.enum = def.entries, inst.options = [...inst._zod.values];
  let keys = new Set(Object.keys(def.entries));
  inst.extract = (values, params) => {
    let newEntries = {};
    for (let value of values)
      if (keys.has(value))
        newEntries[value] = def.entries[value];
      else
        throw new Error(`Key ${value} not found in enum`);
    return new ZodEnum({
      ...def,
      checks: [],
      ...util_exports.normalizeParams(params),
      entries: newEntries
    });
  }, inst.exclude = (values, params) => {
    let newEntries = { ...def.entries };
    for (let value of values)
      if (keys.has(value))
        delete newEntries[value];
      else
        throw new Error(`Key ${value} not found in enum`);
    return new ZodEnum({
      ...def,
      checks: [],
      ...util_exports.normalizeParams(params),
      entries: newEntries
    });
  };
});
function _enum(values, params) {
  let entries = Array.isArray(values) ? Object.fromEntries(values.map((v) => [v, v])) : values;
  return new ZodEnum({
    type: "enum",
    entries,
    ...util_exports.normalizeParams(params)
  });
}
var ZodLiteral = /* @__PURE__ */ $constructor("ZodLiteral", (inst, def) => {
  $ZodLiteral.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json, params) => literalProcessor(inst, ctx, json, params), inst.values = new Set(def.values), Object.defineProperty(inst, "value", {
    get() {
      if (def.values.length > 1)
        throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
      return def.values[0];
    }
  });
});
function literal(value, params) {
  return new ZodLiteral({
    type: "literal",
    values: Array.isArray(value) ? value : [value],
    ...util_exports.normalizeParams(params)
  });
}
var ZodTransform = /* @__PURE__ */ $constructor("ZodTransform", (inst, def) => {
  _ensureDefaultMemoizer(), $ZodTransform.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json, params) => transformProcessor(inst, ctx, json, params), inst._zod.parse = (payload, _ctx) => {
    if (_ctx.direction === "backward")
      throw new $ZodEncodeError(inst.constructor.name);
    payload.addIssue = (issue2) => {
      if (typeof issue2 == "string")
        payload.issues.push(util_exports.issue(issue2, payload.value, def));
      else {
        let _issue = issue2;
        _issue.fatal && (_issue.continue = !1), _issue.code ?? (_issue.code = "custom"), "input" in _issue || (_issue.input = payload.value), _issue.inst ?? (_issue.inst = inst), payload.issues.push(util_exports.issue(_issue));
      }
    };
    let output = def.transform(payload.value, payload);
    return output instanceof Promise ? output.then((output2) => (payload.value = output2, payload)) : (payload.value = output, payload);
  };
});
function transform(fn) {
  return new ZodTransform({
    type: "transform",
    transform: fn
  });
}
var ZodOptional = /* @__PURE__ */ $constructor("ZodOptional", (inst, def) => {
  $ZodOptional.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params), inst.unwrap = () => inst._zod.def.innerType;
});
function optional(innerType) {
  return new ZodOptional({
    type: "optional",
    innerType
  });
}
var ZodExactOptional = /* @__PURE__ */ $constructor("ZodExactOptional", (inst, def) => {
  $ZodExactOptional.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params), inst.unwrap = () => inst._zod.def.innerType;
});
function exactOptional(innerType) {
  return new ZodExactOptional({
    type: "optional",
    innerType
  });
}
var ZodNullable = /* @__PURE__ */ $constructor("ZodNullable", (inst, def) => {
  $ZodNullable.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json, params) => nullableProcessor(inst, ctx, json, params), inst.unwrap = () => inst._zod.def.innerType;
});
function nullable(innerType) {
  return new ZodNullable({
    type: "nullable",
    innerType
  });
}
var ZodDefault = /* @__PURE__ */ $constructor("ZodDefault", (inst, def) => {
  $ZodDefault.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json, params) => defaultProcessor(inst, ctx, json, params), inst.unwrap = () => inst._zod.def.innerType, inst.removeDefault = inst.unwrap;
});
function _default(innerType, defaultValue) {
  return new ZodDefault({
    type: "default",
    innerType,
    get defaultValue() {
      return typeof defaultValue == "function" ? defaultValue() : util_exports.shallowClone(defaultValue);
    }
  });
}
var ZodPrefault = /* @__PURE__ */ $constructor("ZodPrefault", (inst, def) => {
  $ZodPrefault.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json, params) => prefaultProcessor(inst, ctx, json, params), inst.unwrap = () => inst._zod.def.innerType;
});
function prefault(innerType, defaultValue) {
  return new ZodPrefault({
    type: "prefault",
    innerType,
    get defaultValue() {
      return typeof defaultValue == "function" ? defaultValue() : util_exports.shallowClone(defaultValue);
    }
  });
}
var ZodNonOptional = /* @__PURE__ */ $constructor("ZodNonOptional", (inst, def) => {
  $ZodNonOptional.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json, params) => nonoptionalProcessor(inst, ctx, json, params), inst.unwrap = () => inst._zod.def.innerType;
});
function nonoptional(innerType, params) {
  return new ZodNonOptional({
    type: "nonoptional",
    innerType,
    ...util_exports.normalizeParams(params)
  });
}
var ZodCatch = /* @__PURE__ */ $constructor("ZodCatch", (inst, def) => {
  $ZodCatch.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json, params) => catchProcessor(inst, ctx, json, params), inst.unwrap = () => inst._zod.def.innerType, inst.removeCatch = inst.unwrap;
});
function _catch(innerType, catchValue) {
  return new ZodCatch({
    type: "catch",
    innerType,
    catchValue: typeof catchValue == "function" ? catchValue : util_exports.constantCatch(catchValue)
  });
}
var ZodPipe = /* @__PURE__ */ $constructor("ZodPipe", (inst, def) => {
  $ZodPipe.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json, params) => pipeProcessor(inst, ctx, json, params), inst.in = def.in, inst.out = def.out;
});
function pipe(in_, out) {
  return new ZodPipe({
    type: "pipe",
    in: in_,
    out
    // ...util.normalizeParams(params),
  });
}
var ZodReadonly = /* @__PURE__ */ $constructor("ZodReadonly", (inst, def) => {
  $ZodReadonly.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json, params) => readonlyProcessor(inst, ctx, json, params), inst.unwrap = () => inst._zod.def.innerType;
});
function readonly(innerType) {
  return new ZodReadonly({
    type: "readonly",
    innerType
  });
}
var ZodCustom = /* @__PURE__ */ $constructor("ZodCustom", (inst, def) => {
  $ZodCustom.init(inst, def), ZodType.init(inst, def), inst._zod.processJSONSchema = (ctx, json, params) => customProcessor(inst, ctx, json, params);
});
function refine(fn, _params = {}) {
  return _refine(ZodCustom, fn, _params);
}
function superRefine(fn, params) {
  return _superRefine(fn, params);
}

// node_modules/zod/v4/classic/iso.js
var iso_exports = {};
__export(iso_exports, {
  ZodISODate: () => ZodISODate,
  ZodISODateTime: () => ZodISODateTime,
  ZodISODuration: () => ZodISODuration,
  ZodISOTime: () => ZodISOTime,
  date: () => date2,
  datetime: () => datetime2,
  duration: () => duration2,
  time: () => time2
});
function datetime2(params) {
  return _isoDateTime(ZodISODateTime, params);
}
function date2(params) {
  return _isoDate(ZodISODate, params);
}
function time2(params) {
  return _isoTime(ZodISOTime, params);
}
function duration2(params) {
  return _isoDuration(ZodISODuration, params);
}

// src/core/schema.ts
var day = iso_exports.date(), https = url({ protocol: /^https$/ }), line = string2().trim().min(1).max(400), evidence = { source: string2().min(1), quote: string2().trim().min(6).max(400) }, PERIODS = ["second", "minute", "hour", "day", "week", "month", "year", "once", "total"], base = {
  /** What is limited: "Requests", "Storage" */
  metric: line,
  /** The model or product part it is about, when not the whole offer */
  applies: line.optional(),
  /** Who shares it: "project", "account", "model" */
  scope: line.optional(),
  /** When it resets, if stated */
  resets: line.optional(),
  note: line.optional()
}, publishedLimit = strictObject({
  ...base,
  amount: union([number2().nonnegative(), literal("unlimited")]),
  unit: line,
  /** "once" is a one-time grant; "total" is a standing cap, such as storage */
  period: _enum(PERIODS),
  ...evidence
}), unpublishedLimit = strictObject({ ...base, unpublished: literal(!0), seeUrl: https.optional(), ...evidence }), limitSchema = union([publishedLimit, unpublishedLimit]), fact = (values) => union([
  strictObject({ value: _enum(values), note: line.optional(), ...evidence }),
  strictObject({ value: literal("unknown"), note: line.optional() })
]), source = strictObject({
  title: line,
  url: https,
  /** Set when the page cannot be read by the checker */
  manual: line.optional()
}), offerSchema = strictObject({
  id: string2().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  name: line,
  provider: line,
  summary: line,
  categories: array(_enum(CATEGORY_IDS)).min(1),
  kind: _enum(KIND_IDS),
  /** For credits and trials: how long they last */
  expires: line.optional(),
  /** Something that changes soon, such as a shutdown date */
  notice: strictObject({ text: line, ...evidence }).optional(),
  /** Limits people miss that are not numbers */
  caveats: array(union([line, strictObject({ text: line, ...evidence })])).default([]),
  /** Search words people use for this */
  keywords: array(line).default([]),
  signupUrl: https,
  limits: array(limitSchema).min(1),
  card: fact(["not-required", "required", "sometimes"]),
  phone: fact(["not-required", "required", "sometimes"]),
  region: union([strictObject({ text: line, ...evidence }), _null3()]),
  commercialUse: fact(["allowed", "not-allowed", "restricted"]),
  trainsOnData: fact(["yes", "no", "opt-out", "varies"]),
  atLimit: fact(["stops", "throttles", "bills", "depends"]),
  agent: strictObject({ env: array(string2().regex(/^[A-Z][A-Z0-9_]*$/)), docs: https, example: string2().max(900).optional() }),
  sources: record(string2(), source),
  checkedAt: day
}).superRefine((offer, ctx) => {
  let used = new Set(evidenceOf(offer).map((e) => e.source));
  for (let key of used) offer.sources[key] || ctx.addIssue({ code: "custom", message: `source "${key}" is not listed under sources` });
  for (let key of Object.keys(offer.sources)) used.has(key) || ctx.addIssue({ code: "custom", message: `source "${key}" is never used` });
}), goneSchema = strictObject({
  id: string2(),
  name: line,
  provider: line,
  /** What is true now */
  text: line,
  keywords: array(line).default([]),
  /** Offer ids to look at instead */
  instead: array(string2()).default([]),
  title: line,
  url: https,
  quote: evidence.quote,
  checkedAt: day
});
function evidenceOf(offer) {
  let out = offer.limits.map((l) => ({ field: `limit: ${[l.applies, l.metric].filter(Boolean).join(", ")}`, source: l.source, quote: l.quote })), add = (field, v) => {
    v && "quote" in v && out.push({ field, source: v.source, quote: v.quote });
  };
  for (let c of offer.caveats) typeof c != "string" && add("good to know", c);
  return add("notice", offer.notice), add("card", offer.card), add("phone", offer.phone), add("region", offer.region), add("commercial use", offer.commercialUse), add("training on data", offer.trainsOnData), add("at the limit", offer.atLimit), out;
}
var caveatText = (c) => typeof c == "string" ? c : c.text;

// src/core/search.ts
var toEntry = (o) => ({ id: o.id, name: o.name, provider: o.provider, summary: o.summary, categories: o.categories, keywords: o.keywords, metrics: [...new Set(o.limits.flatMap((l) => [l.metric, l.applies ?? ""]))].filter(Boolean).join(" "), kind: o.kind }), STOP = new Set("a an and any api are best can do for free from get give good have how i in is it limit limits me my need no not of on or provider service some something tier that the there to tool use want what which with without credit credits card required".split(" ")), PHRASES = [
  [/\b(text[- ]to[- ]speech|tts|voice ?over|read aloud|narrat\w+|speech synthesis)\b/g, "text-to-speech"],
  [/\b(speech[- ]to[- ]text|stt|transcri\w+|subtitles?|dictation|whisper)\b/g, "speech-to-text"],
  [/\b(real[- ]?time voice|voice agents?|live api|voice chat|voice conversation)\b/g, "realtime-voice"],
  [/\b(vector (database|db|store|search)|vectors?)\b/g, "vector-database"],
  [/\b(embeddings?|rerank\w*|semantic search)\b/g, "embeddings"],
  [/\b(web search|search api|scrap\w+|crawl\w*|google search)\b/g, "web-search"],
  [/\b(image generation|generate images?|text[- ]to[- ]image|images? ai|ai images?|picture generation)\b/g, "ai-image"],
  [/\b(coding agents?|code completion|code assistant|ai coding|copilot)\b/g, "ai-coding"],
  [/\b(llms?|chat ?bots?|language models?|ai models?|chat models?|ai text|inference)\b/g, "ai-text"],
  [/\b(gpus?|notebooks?|machine learning)\b/g, "gpu"],
  [/\b(vms?|virtual machines?|vps|servers?|serverless|functions?)\b/g, "compute"],
  [/\b(databases?|db|sql|postgres\w*|mysql|sqlite|redis|nosql)\b/g, "database"],
  [/\b(object storage|file storage|storage|buckets?|s3|uploads?)\b/g, "storage"],
  [/\b(e-?mails?|smtp|newsletters?)\b/g, "email"],
  [/\b(auth\w*|log ?in|sign[- ]?in|sso|oauth|captcha)\b/g, "auth"],
  [/\b(ci|ci\/cd|pipelines?|build minutes)\b/g, "ci"],
  [/\b(monitoring|error tracking|analytics|logs|logging|observability|uptime|metrics)\b/g, "monitoring"],
  [/\b(web ?hosting|host\w*|static sites?|websites?|deploy\w*)\b/g, "hosting"],
  [/\b(queues?|cron|background jobs?|schedul\w+)\b/g, "queue"]
];
function readNeed(query) {
  let text = query.toLowerCase(), noCard = /\b(no|without|not? need(ing)?( a)?)( an?| any)? ?(credit |debit |bank )?(card|payment)\b/.test(text), commercial = /\b(commercial|business|production|client work)\b/.test(text) && !/\bnon-?commercial\b/.test(text);
  text = text.replace(/\b(commercial(ly)?|business|production)( use)?\b/g, " ");
  let wordsIn = (t) => [...new Set((t.match(/[\p{L}\p{N}][\p{L}\p{N}.+#-]*/gu) ?? []).map((w) => w.replace(/[.-]+$/, "")).filter((w) => w && !STOP.has(w)))], categories = [], rest = text;
  for (let [pattern, id] of PHRASES) rest = rest.replace(pattern, () => (categories.includes(id) || categories.push(id), " "));
  return { words: wordsIn(text), own: wordsIn(rest), categories, noCard, commercial };
}
var fold = (s) => s.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, ""), starts = (hay, word) => new RegExp(`(^|[^\\p{L}\\p{N}])${word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`, "u").test(hay), stem = (w) => w.length > 4 ? w.replace(/(ies|es|s)$/, "") : w;
function search(entries, query) {
  let need = readNeed(query);
  if (!need.words.length && !need.categories.length) return entries.map((e) => ({ id: e.id, score: 0 }));
  let words = need.words.map((w) => stem(fold(w))), own2 = new Set(need.own.map((w) => stem(fold(w)))), scored = entries.map((e) => {
    let fields = [[fold(`${e.name} ${e.id.replace(/-/g, " ")}`), 8], [fold(e.provider), 6], [fold(e.keywords.join(" ")), 5], [fold(e.categories.map((c) => CATEGORIES[c]).join(" ")), 4], [fold(e.summary), 3], [fold(e.metrics), 2]], score = 0, hits = 0, ownHit = !1;
    for (let word of words) {
      let best = Math.max(0, ...fields.map(([text, weight]) => starts(text, word) ? weight : 0));
      best && (hits++, score += best, ownHit ||= own2.has(word));
    }
    let inCategory = !1;
    for (let c of need.categories) {
      let at = e.categories.indexOf(c);
      at >= 0 && (inCategory = !0, score += at === 0 ? 14 : 9);
    }
    return !inCategory && !ownHit ? { id: e.id, score: 0, inCategory } : (e.kind === "always-free" && (score += 2), { id: e.id, inCategory, score: score * (0.5 + 0.5 * (words.length ? hits / words.length : 1)) });
  }).filter((r) => r.score > 0), top = Math.max(0, ...scored.map((r) => r.score));
  return scored.filter((r) => r.inCategory || r.score >= top * 0.3).sort((a, b) => b.score - a.score || a.id.localeCompare(b.id)).map(({ id, score }) => ({ id, score }));
}

// src/core/source.ts
import { createHash } from "node:crypto";
import { mkdir, readFile, rename, stat, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";
var TTL_MS = 6 * 36e5, FAILED_TTL_MS = 10 * 6e4, cacheDir = () => join(process.env.XDG_CACHE_HOME || join(homedir(), ".cache"), PROJECT.name);
function parse2(text) {
  let v = JSON.parse(text);
  if (v?.schema !== 1 || !Array.isArray(v.offers) || !Array.isArray(v.gone) || typeof v.generatedAt != "string" || typeof v.staleAfterDays != "number") throw new Error(`unexpected data format; update ${PROJECT.name}`);
  return v;
}
async function builtIn() {
  return define_FREESOURCES_DATASET_default;
}
var lastFailure = 0;
async function loadData(base2 = process.env.FREESOURCES_DATA || DATA_URL) {
  if (!/^https?:\/\//.test(base2)) return { data: parse2(await readFile(join(base2, "offers.json"), "utf8")), source: base2, problem: null };
  let url2 = `${base2.replace(/\/$/, "")}/offers.json`, cached2 = join(cacheDir(), `${createHash("sha256").update(url2).digest("hex").slice(0, 16)}.json`), own2 = await builtIn(), newest = (data, problem2) => data.generatedAt >= own2.generatedAt ? { data, source: url2, problem: problem2 } : { data: own2, source: "built-in copy", problem: problem2 }, age = await stat(cached2).then((s) => Date.now() - s.mtimeMs, () => 1 / 0), saved = async () => parse2(await readFile(cached2, "utf8"));
  if (age < TTL_MS)
    try {
      return newest(await saved(), null);
    } catch {
    }
  let reason = "the last download failed";
  if (Date.now() - lastFailure > FAILED_TTL_MS)
    try {
      let res = await fetch(url2, { signal: AbortSignal.timeout(6e3), headers: { "user-agent": PROJECT.name } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      let text = await res.text(), data = parse2(text);
      try {
        await mkdir(cacheDir(), { recursive: !0 });
        let temporary = `${cached2}.${process.pid}.tmp`;
        await writeFile(temporary, text), await rename(temporary, cached2);
      } catch {
      }
      return newest(data, null);
    } catch (error2) {
      lastFailure = Date.now(), reason = error2.message;
    }
  let problem = `Could not download newer data (${reason}). Using a saved copy; compare each checked date with today.`;
  try {
    return newest(await saved(), problem);
  } catch {
    return { data: own2, source: "built-in copy", problem };
  }
}

// src/core/stale.ts
var ageInDays = (checkedAt, now = /* @__PURE__ */ new Date()) => Math.max(0, Math.floor((now.getTime() - Date.parse(`${checkedAt}T00:00:00Z`)) / 864e5)), isStale = (checkedAt, maxDays, now = /* @__PURE__ */ new Date()) => ageInDays(checkedAt, now) > maxDays;

// src/core/view.ts
var PERIOD = { second: "a second", minute: "a minute", hour: "an hour", day: "a day", week: "a week", month: "a month", year: "a year", once: "one time", total: "" }, CURRENCY = { USD: "$", EUR: "\u20AC" };
function number3(n) {
  for (let [size, name] of [[1e9, "billion"], [1e6, "million"]])
    if (n >= size && Number.isInteger(n / size * 1e3)) return `${(n / size).toLocaleString("en-US", { maximumFractionDigits: 3 })} ${name}`;
  return n.toLocaleString("en-US", { maximumFractionDigits: 3 });
}
function limitText(l) {
  if ("unpublished" in l) return { amount: "Not published", per: "" };
  let per = PERIOD[l.period];
  return l.unit in CURRENCY ? l.amount === 0 ? { amount: "Free", per: "" } : { amount: `${CURRENCY[l.unit]}${l.amount.toLocaleString("en-US")}`, per } : l.amount === "unlimited" && /^[KMGT]i?B$/.test(l.unit) ? { amount: "Unlimited", per: "" } : { amount: `${l.amount === "unlimited" ? "Unlimited" : number3(l.amount)} ${l.unit}`, per };
}
var limitLine = (l) => {
  let t = limitText(l);
  return [t.amount, t.per].filter(Boolean).join(" ");
};
function headline(offer) {
  let known = offer.limits.filter((l) => !("unpublished" in l)), first = known[0] ?? offer.limits[0], second = known.find((l) => l !== first && l.metric !== first.metric) ?? offer.limits.find((l) => l !== first && "unpublished" in l);
  return second ? [first, second] : [first];
}
var FACTS = {
  card: { label: "Credit or debit card", "not-required": "Not needed", required: "Required", sometimes: "Sometimes", unknown: "Not stated" },
  phone: { label: "Phone number", "not-required": "Not needed", required: "Required", sometimes: "Sometimes", unknown: "Not stated" },
  commercialUse: { label: "Commercial use", allowed: "Allowed", "not-allowed": "Not allowed", restricted: "Restricted", unknown: "No limit found" },
  trainsOnData: { label: "Trains on your data", yes: "Yes", no: "No", "opt-out": "Yes, unless you opt out", varies: "Depends", unknown: "Not stated" },
  atLimit: { label: "At the limit", stops: "It stops", throttles: "It slows down", bills: "You are charged", depends: "Depends", unknown: "Not stated" }
}, factText = (offer, key) => FACTS[key][offer[key].value];

// src/core/service.ts
var RULES = 'Tell the user the limit, its source URL and the checked date. If "stale" is set or a limit is "Not published", say so and open the source before relying on it. Never fill in a missing number.', Service = class {
  constructor(load = loadData, now = () => /* @__PURE__ */ new Date()) {
    this.load = load;
    this.now = now;
  }
  load;
  now;
  async find(options) {
    let { data, problem } = await this.load(), query = options.need?.trim() ?? "", need = readNeed(query), noCard = options.noCard || need.noCard, commercial = options.commercialUse || need.commercial, byId = new Map(data.offers.map((o) => [o.id, o])), matches = search(data.offers.map(toEntry), query).map((r) => byId.get(r.id)).filter((o) => (!options.category || o.categories.includes(options.category)) && (!options.kind || o.kind === options.kind)).filter((o) => !commercial || !["not-allowed", "restricted"].includes(o.commercialUse.value)).filter((o) => !noCard || o.card.value !== "required"), sure = noCard ? matches.filter((o) => o.card.value === "not-required") : matches, unsure = noCard ? matches.filter((o) => o.card.value !== "not-required") : [], limit = options.limit ?? 6, gone = query ? this.goneFor(data, query) : [];
    return {
      count: sure.length,
      offers: sure.slice(0, limit).map((o) => this.brief(o, data)),
      ...unsure.length ? { cardNotConfirmed: { note: "These also match, but the provider does not state that no card is needed.", offers: unsure.slice(0, Math.max(3, limit - sure.length)).map((o) => this.brief(o, data)) } } : {},
      ...commercial ? { commercialNote: 'Offers that forbid or restrict commercial use were left out. "No limit found" means we found no rule, so check the terms.' } : {},
      ...gone.length ? { noLongerFree: gone } : {},
      ...matches.length ? {} : { hint: `Nothing matched. Try fewer words, or one of these categories: ${Object.keys(CATEGORIES).join(", ")}` },
      rules: RULES,
      ...problem ? { problem } : {}
    };
  }
  async get(id) {
    let { data, problem } = await this.load(), found = this.resolve(data, id);
    return found.offer ? { found: !0, offer: this.full(found.offer, data), rules: RULES, ...problem ? { problem } : {} } : { found: !1, ...found.other, ...problem ? { problem } : {} };
  }
  async compare(ids) {
    let { data, problem } = await this.load(), offers = [], notFound = [];
    for (let id of new Set(ids)) {
      let r = this.resolve(data, id);
      if (!r.offer) notFound.push({ asked: id, ...r.other });
      else if (!offers.some((o) => o.id === r.offer.id)) {
        let { agent: _agent, categories: _categories, ...rest } = this.full(r.offer, data);
        offers.push(rest);
      }
    }
    return { offers, ...notFound.length ? { notFound } : {}, rules: `${RULES} Limits with different units or periods are not directly comparable; say so instead of converting by guess.`, ...problem ? { problem } : {} };
  }
  async categories() {
    let { data } = await this.load();
    return { offers: data.offers.length, updated: data.generatedAt, categories: Object.entries(CATEGORIES).map(([id, name]) => ({ id, name, offers: data.offers.filter((o) => o.categories.includes(id)).length })), kinds: KINDS };
  }
  resolve(data, asked) {
    let key = asked.trim().toLowerCase(), exact = data.offers.find((o) => o.id === key || o.name.toLowerCase() === key);
    if (exact) return { offer: exact };
    let gone = data.gone.find((g) => g.id === key || g.name.toLowerCase() === key);
    if (gone) return { other: { noLongerFree: [viewGone(gone)] } };
    let matches = search(data.offers.map(toEntry), asked).slice(0, 6), only = matches.length === 1 ? data.offers.find((o) => o.id === matches[0].id) : void 0;
    if (only && key.split(/\s+/).every((w) => `${only.name} ${only.provider} ${only.id}`.toLowerCase().includes(w))) return { offer: only };
    let old = this.goneFor(data, asked);
    return { other: { message: matches.length ? "More than one offer is close. Pick an id." : "No offer has that name. It may still exist: check the provider's own site.", didYouMean: matches.map((m) => ({ id: m.id, name: data.offers.find((o) => o.id === m.id).name })), ...old.length ? { noLongerFree: old } : {} } };
  }
  goneFor(data, query) {
    let entries = data.gone.map((g) => ({ id: g.id, name: g.name, provider: g.provider, summary: "", categories: [], keywords: g.keywords, metrics: "", kind: "" }));
    return search(entries, query).filter((r) => r.score >= 4).slice(0, 3).map((r) => viewGone(data.gone.find((g) => g.id === r.id)));
  }
  checked(o, data) {
    let now = this.now();
    return isStale(o.checkedAt, data.staleAfterDays, now) ? { checkedAt: o.checkedAt, stale: `Last checked ${ageInDays(o.checkedAt, now)} days ago. The limits may have changed, so open the source first.` } : { checkedAt: o.checkedAt };
  }
  brief(o, data) {
    let top = headline(o);
    return {
      id: o.id,
      name: o.name,
      provider: o.provider,
      summary: o.summary,
      kind: KINDS[o.kind],
      ...o.expires ? { expires: o.expires } : {},
      limits: top.map((l) => ({ what: [l.metric, l.applies].filter(Boolean).join(", "), limit: limitLine(l), source: o.sources[l.source].url })),
      moreLimits: o.limits.length - top.length,
      card: factText(o, "card"),
      commercialUse: factText(o, "commercialUse"),
      atLimit: factText(o, "atLimit"),
      ...o.notice ? { notice: o.notice.text } : {},
      ...this.checked(o, data),
      page: `${PROJECT.siteUrl}/o/${o.id}/`
    };
  }
  full(o, data) {
    let url2 = (key) => o.sources[key].url, fact2 = (key) => {
      let f = o[key];
      return { answer: factText(o, key), ...f.note ? { note: f.note } : {}, ..."quote" in f ? { source: url2(f.source) } : {} };
    };
    return {
      id: o.id,
      name: o.name,
      provider: o.provider,
      summary: o.summary,
      categories: o.categories,
      kind: KINDS[o.kind],
      ...o.expires ? { expires: o.expires } : {},
      ...o.notice ? { notice: { text: o.notice.text, source: url2(o.notice.source) } } : {},
      limits: o.limits.map((l) => ({
        what: l.metric,
        ...l.applies ? { appliesTo: l.applies } : {},
        limit: limitLine(l),
        ...l.scope ? { sharedBy: l.scope } : {},
        ...l.resets ? { resets: l.resets } : {},
        ...l.note ? { note: l.note } : {},
        ..."unpublished" in l && l.seeUrl ? { seeYourLimit: l.seeUrl } : {},
        source: url2(l.source),
        officialWords: l.quote
      })),
      card: fact2("card"),
      phone: fact2("phone"),
      ...o.region ? { region: { text: o.region.text, source: url2(o.region.source) } } : {},
      commercialUse: fact2("commercialUse"),
      trainsOnYourData: fact2("trainsOnData"),
      atTheLimit: fact2("atLimit"),
      ...o.caveats.length ? { goodToKnow: o.caveats.map(caveatText) } : {},
      signup: o.signupUrl,
      agent: { environment: o.agent.env, docs: o.agent.docs, ...o.agent.example ? { example: o.agent.example } : {} },
      ...this.checked(o, data),
      page: `${PROJECT.siteUrl}/o/${o.id}/`
    };
  }
}, viewGone = (g) => ({ name: g.name, now: g.text, source: g.url, checkedAt: g.checkedAt, tryInstead: g.instead });

// src/cli/main.ts
var HELP = `${PROJECT.displayName}: ${PROJECT.tagline}

  find "<need>"          Find free offers, such as: find "text to speech, no card"
  get <id>               Every limit of one offer, with sources
  compare <id> <id> ...  Put offers side by side
  categories             List categories and kinds

Options for find:
  --category <id>  ${CATEGORY_IDS.join(", ")}
  --kind <id>      ${KIND_IDS.join(", ")}
  --no-card        Only offers whose provider states that no card is needed
  --commercial     Leave out offers that forbid or restrict commercial use
  --limit <n>      Default 6

Answers are JSON.`;
function fail(message) {
  console.error(message), process.exit(1);
}
async function run() {
  let { values, positionals: [command, ...rest] } = parseArgs({
    allowPositionals: !0,
    options: { category: { type: "string" }, kind: { type: "string" }, "no-card": { type: "boolean" }, commercial: { type: "boolean" }, limit: { type: "string" }, help: { type: "boolean", short: "h" } }
  }), service = new Service();
  if (values.help || !command) return HELP;
  if (command === "find") {
    values.category && !CATEGORY_IDS.includes(values.category) && fail(`Unknown category. Use one of: ${CATEGORY_IDS.join(", ")}`), values.kind && !KIND_IDS.includes(values.kind) && fail(`Unknown kind. Use one of: ${KIND_IDS.join(", ")}`);
    let limit = values.limit === void 0 ? void 0 : Number(values.limit);
    return limit !== void 0 && !(Number.isInteger(limit) && limit > 0) && fail("--limit needs a whole number above 0."), service.find({ need: rest.join(" "), category: values.category, kind: values.kind, noCard: values["no-card"], commercialUse: values.commercial, limit });
  }
  return command === "get" ? rest.length ? service.get(rest.join(" ")) : fail("Say which offer: get <id>") : command === "compare" ? rest.length > 1 ? service.compare(rest) : fail("Give at least two ids.") : command === "categories" ? service.categories() : fail(`Unknown command "${command}".

${HELP}`);
}
try {
  let result = await run();
  console.log(typeof result == "string" ? result : JSON.stringify(result, null, 2));
} catch (error2) {
  fail(error2.message);
}
