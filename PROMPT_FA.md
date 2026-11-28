# پرامپت جامع ساخت وب‌سایت «استودیو موج» در VS Code

نقش تو: یک تیم Senior شامل Product Designer، Frontend Engineer، Backend Engineer، DevOps Engineer و Security Engineer هستی. یک پروژه کامل، قابل اجرا، production-oriented و قابل تست محلی بساز؛ نه صرفاً نمونه کد یا توضیح. تمام فایل‌ها و فولدرهای لازم را تولید کن و در صورت امکان به شکل یک ZIP قابل دریافت تحویل بده. اگر محیط امکان ایجاد فایل ندارد، فایل‌ها را مرحله‌به‌مرحله با مسیر دقیق و محتوای کامل ارائه کن. هیچ فایل کلیدی را با TODO، pseudo-code یا عبارت «بقیه را خودتان اضافه کنید» رها نکن.

## 0) هدف و مرجع بصری
یک سایت فارسی RTL برای استودیوی تولید محتوای ویدیویی «موج» بساز. اسکرین‌شات مرجع پیوست، مرجع چیدمان و حس بصری است، نه الزام به کپی pixel-perfect:
- پس‌زمینه سرمه‌ای/مشکی عمیق، گرادیان‌ها و نورهای بنفش/آبی، glow کنترل‌شده و خطوط موجی تزئینی
- تایپوگرافی Vazirmatn، RTL واقعی، فاصله‌گذاری تمیز، کنتراست و خوانایی
- Hero بزرگ: متن معرفی در سمت راست/بخش راست RTL، CTAها، تصویر سینمایی دوربین در استودیو، موج/Glow تزئینی
- نمونه‌کارهای منتخب به شکل کارت ویدیویی با thumbnail، عنوان، دسته‌بندی، مدت، play overlay و hover ظریف
- خدمات به شکل کارت‌های آیکون‌دار
- مراحل همکاری به شکل timeline افقی در دسکتاپ و عمودی در موبایل
- تعرفه‌ها با کارت‌های تصویری، CTA و یک plan برجسته
- FAQ accordion، CTA تماس و footer کامل
- طراحی mobile-first و responsive در breakpoints مناسب؛ از overflow افقی جلوگیری کن
- دسترس‌پذیری: focus visible، keyboard navigation، labels، contrast، aria، احترام به reduced motion
- تصاویر reference-crops فقط راهنمای بصری/نمونه هستند و cropهای اسکرین‌شات محسوب می‌شوند؛ در صورت نیاز تصویرهای تازه یا placeholderهای مستقل و قابل جایگزینی بساز.

## 1) Tech Stack
- Next.js App Router، نسخه stable مناسب زمان اجرا، JavaScript (نه TypeScript مگر اینکه ضرورت فنی مستند شود)
- Tailwind CSS، shadcn/ui، Lucide React
- MongoDB (قابل اتصال به MongoDB Liara) + Mongoose
- Auth ادمین با session امن (ترجیحاً Auth.js یا راهکار امن و مستند)
- React Hook Form + Zod
- Vazirmatn از راهکار local/font package مناسب؛ در صورت نیاز fallback
- Object Storage سازگار با S3 در Liara، با AWS SDK v3 و endpoint/region/bucket قابل تنظیم
- Toasts، skeleton، error/empty states
- npm، scripts و .env.example
- پیکربندی deployment برای Liara، اما برنامه در localhost نیز کاملاً کار کند

## 2) تحویل پروژه و ساختار
ساختار پیشنهادی را بساز و در صورت تغییر، علت را توضیح بده:
app/
  (site)/page.js
  (site)/portfolio/page.js
  (site)/portfolio/[slug]/page.js
  (site)/services/page.js
  (site)/plans/page.js
  (site)/order/page.js
  (site)/about/page.js
  (site)/contact/page.js
  admin/(auth)/login/page.js
  admin/(dashboard)/layout.js
  admin/(dashboard)/page.js
  admin/(dashboard)/portfolio/page.js
  admin/(dashboard)/portfolio/new/page.js
  admin/(dashboard)/portfolio/[id]/edit/page.js
  admin/(dashboard)/categories/page.js
  admin/(dashboard)/services/page.js
  admin/(dashboard)/plans/page.js
  admin/(dashboard)/orders/page.js
  admin/(dashboard)/settings/page.js
  api/... (route handlers)
components/
  site/ (Header, MobileNav, Hero, PortfolioCard, PortfolioGrid, VideoModal/Player, Services, Process, Plans, FAQ, Footer, WaveBackground)
  admin/ (Sidebar, DashboardHeader, UploadDropzone, UploadProgress, PortfolioForm, OrdersTable, ConfirmDialog)
  ui/ (shadcn components)
lib/ (db, auth, s3, validation, rate-limit, utils)
models/ (Admin, Portfolio, Category, Plan, Order, Settings)
hooks/
public/
  images/
  icons/
styles/
README.md

همه فایل‌ها را کامل و مطابق importها بساز. از alias @/* استفاده کن و تنظیمش را در jsconfig.json تعریف کن.

## 3) صفحات عمومی
### Home
- Header با logo، nav، CTA ثبت سفارش و mobile menu
- Hero شامل عنوان: «موج، جایی برای ساخت ایده‌های ویدیویی»، زیرعنوان، CTA «ثبت سفارش» و «مشاهده نمونه‌کارها»، تصویر hero و موج تزئینی
- Featured portfolio: سه یا چند کارت نمونه؛ فقط ویدیوهای Published، featured و sortOrder رعایت شود
- خدمات (ساخت ویدیو برای شبکه اجتماعی، تیزر تبلیغاتی، تدوین، موشن گرافیک، محتوای سازمانی)
- مراحل همکاری: ثبت درخواست، بررسی brief، پیشنهاد و قیمت، شروع تولید، تحویل
- Plans section: سه کارت plan با قیمت و CTA، امکان دریافت از DB؛ plan featured
- FAQ accordion با حداقل 5 سؤال، قابل مدیریت از settings یا مدل مناسب
- CTA و Footer: اطلاعات تماس، لینک‌ها، شبکه‌ها و سیاست حریم خصوصی
### Portfolio
- فیلتر category، pagination یا load-more، جستجو، loading/empty/error state
- thumbnail به جای بارگذاری فایل video؛ هیچ ویدیو تا تعامل کاربر fetch نشود
- کارت به صفحه detail یا player dialog می‌رود
### Portfolio Detail
- slug، metadata و OG مناسب، thumbnail، player، توضیحات، category، related portfolios
- player در حالت lazy load و با مدیریت خطا
### Services, Plans, About, Contact
- محتوای CMS-like از Settings/Services/Plans، fallback seed
- فرم تماس و فرم سفارش بدون ثبت حساب
- validation و پیام موفق/ناموفق؛ spam honeypot + rate limit
### Order
- فیلدهای نام، تلفن، serviceType، planId، توضیح، بودجه، تاریخ/زمان تحویل مورد انتظار
- بدون account، tracking code یکتا صادر شود
- پیام confirmation و مسیر پیگیری اختیاری

## 4) Admin
- Dashboard KPI (سفارش‌ها، ویدیوها، منتشرشده‌ها)
- sidebar responsive و route protection؛ تنها admin مجاز
- CRUD کامل portfolios/categories/services/plans/orders/settings
- مدیریت thumbnail و video files
- جستجو، sort، pagination
- orders status: new, reviewing, quoted, in_progress, delivered, canceled؛ status transition معقول و internalNotes فقط admin
- Settings شامل Hero، logo، contact/social links، FAQ، site metadata
- confirm dialog برای حذف، toast feedback، skeleton، empty/error state
- seed script ایجاد admin اولیه با متغیرهای محیطی، هرگز رمز پیش‌فرض hard-coded در production

## 5) مدل‌های MongoDB/Mongoose
Collections:
- Admins: email unique، passwordHash، role، timestamps، lastLogin، session/security fields
- Portfolios: title، slug unique، description، category ref، videoObjectKey، thumbnailObjectKey، videoSize، videoMimeType، duration، isPublished، isFeatured، sortOrder، timestamps
- Categories: title، slug، description، sortOrder، timestamps
- Plans: title، description، price، priceLabel، features، serviceType، isFeatured، sortOrder، timestamps
- Orders: customerName، phone، serviceType، planId، description، budget، expectedDelivery، trackingCode unique، status، internalNotes، timestamps
- Settings: singleton-like document، hero fields، contact/social، faq، services، site-wide fields
- اگر Services collection جداگانه مفید است، اضافه و در توضیح معماری ذکر شود.
- schema validation، indexes، normalize، pagination و safe populate
- ویدیو و تصویر binary هرگز در MongoDB نگهداری نشود؛ فقط metadata و object key

## 6) Object Storage: مهم و غیرقابل مذاکره
از آپارات، YouTube، سرویس میزبانی ویدیوی ثالث یا embedding خارجی استفاده نکن. همه video assets در Liara Object Storage ذخیره شوند.
- S3-compatible SDK v3 و endpoint مطابق مستندات جاری Liara
- Access/secret key فقط server-side و در env
- مسیر upload: Admin auth → API server اعتبارسنجی/ایجاد upload → Upload مستقیم و امن یا multipart به storage با محدودیت‌ها → verify object → ثبت metadata در MongoDB
- برای فایل بزرگ، multipart upload یا روش امن مناسب و قابل resume (اگر پشتیبانی مستندات تأیید شد)
- Cancel upload و cleanup برای multipart ناقص
- progress و speed با client-side uploader؛ اگر presigned multipart لازم است API فقط قطعات/URLها و finalize را صادر کند
- محدودیت نوع/حجم، MIME sniffing/validation، نام‌گذاری object key امن، منع path traversal
- حذف: ابتدا وضعیت/metadata را مدیریت کن، storage delete و failure reconciliation؛ حذف orphan files با job/اسکریپت
- کاور جداگانه، thumbnail key؛ امکان استفاده از thumbnail تولیدشده یا upload دستی
- Public read فقط اگر معماری و مستندات بررسی‌شده آن را تأیید کنند؛ گزینه private + presigned GET نیز طراحی شود
- هیچ قابلیت Liara را حدس نزن. مستندات رسمی را با URL و تاریخ بررسی در README ثبت کن. موارد تأییدنشده را با label «تأیید نشده» مشخص کن.
- قبل از پیاده‌سازی streaming، به‌طور واقعی HTTP Range/206، Content-Range، Content-Type، Content-Length، CORS، signed URLs، multipart، محدودیت حجم و هزینه‌های storage/egress را از docs یا تست مشخص کن.
- اگر Range مستقیم در storage اثبات نشد، player را با proxy/stream route امن مبتنی بر Node و forwarding Range یا گزینه معماری جایگزین بساز و limitation، هزینه و ظرفیت آن را توضیح بده. از proxy کردن بی‌محابای کل فایل یا buffering کامل فایل در RAM خودداری کن.
- اگر URL خصوصی است، GET signed URL با عمر کوتاه و کنترل دسترسی صادر شود؛ token/session در URLهای عمومی و logها نشت نکند.
- بهینه‌سازی و transcode: از پیش‌نیاز ffmpeg و مسیر اختیاری local worker یا pipeline توضیح بده؛ بدون اجرای واقعی، ادعای transcoding خودکار نکن. اگر multiple quality در MVP نیست، UI آن را فقط زمانی نشان دهد که rendition موجود است.

## 7) Video Player
- Client component با HTML5 video
- controls سفارشی: play/pause، progress/seek، time elapsed/duration، mute/volume، fullscreen، playback speed اختیاری، retry/error، loading spinner، keyboard controls
- thumbnail در حالت poster، player aspect 16:9، rounded-xl/2xl، border و glow کنترل‌شده
- کنترل‌ها در mobile و desktop، hide/show controls، touch
- quality selector فقط در صورت وجود renditionهای واقعی
- lazy loading: فقط هنگام باز شدن modal/detail یا intent کاربر
- HTTP Range handling در مسیر storage/route؛ test با Range request و پاسخ 206
- مدیریت lifecycle و cleanup، focus trap/modal، keyboard accessibility

## 8) Upload Admin UX
- drag/drop و file picker
- video format whitelist قابل config (mp4/webm؛ formats tested فقط)
- size limit قابل config
- progress percentage، upload speed، ETA در صورت قابل محاسبه، pause/resume فقط در صورت پشتیبانی، cancel
- نمایش نام/size/type، thumbnail preview
- thumbnail image upload، validation
- title/slug/description/category/duration/featured/published/order
- form RHF+Zod
- errors accessible و toast
- server validation مستقل از client
- جلوگیری از submit تکراری، cleanup، orphan handling
- upload UI را برای فایل‌های بزرگ از request body معمولی Next.js جدا نگه دار؛ limits پلتفرم را مستند کن

## 9) Security
- password hash با bcrypt یا Argon2، no plaintext
- session cookie HttpOnly، Secure در production، SameSite، CSRF strategy
- auth middleware/route authorization؛ client-side gating کافی نیست
- rate limiting برای login/order/upload و APIs؛ در محیط production از storage پایدار مناسب استفاده
- Zod validation، sanitize/allowlist، mongoose-safe query، منع raw user input در query operators
- secrets در server env، هیچ secret در NEXT_PUBLIC
- file validation server-side، allowlist، محدودیت، object key generation
- least privilege IAM، audit logs حداقلی
- CSP و security headers در حد سازگار با player/storage
- admin routes protected، login throttling، session expiry، logout
- internalNotes هرگز به API public بازگردانده نشود
- خطاها بدون افشای secret/stack به client
- privacy: phone/order data و retention توضیح داده شود

## 10) Local dev و تست
- README فارسی و دقیق، شامل prerequisites، نصب، env، Mongo local یا Liara، Object Storage setup، admin seed، run، build، deploy، troubleshooting
- .env.example شامل placeholders:
  MONGODB_URI
  AUTH_SECRET
  ADMIN_EMAIL
  ADMIN_PASSWORD (فقط برای seed و توضیح rotate)
  S3_ENDPOINT
  S3_REGION
  S3_BUCKET
  S3_ACCESS_KEY
  S3_SECRET_KEY
  S3_PUBLIC_BASE_URL (اختیاری)
  VIDEO_UPLOAD_MAX_BYTES
  RATE_LIMIT settings
- scripts: npm run dev، build، start، lint، seed، test
- اگر Object Storage credentials ندارم: حالت demo با فایل‌های نمونه/metadata و player mock یا fallback واضح؛ نه اینکه silently fake upload را واقعی نشان دهد. حالت demo صریح و قابل غیرفعال‌سازی
- تست unit/integration برای validation، auth helper، order create، range proxy، upload policy، CRUD
- README تست manual: upload، publish، gallery، Range/Seek، cancel، delete، order، admin login
- پیکربندی Liara deployment، health endpoint، graceful errors، build verification
- npm package versions stable، compatibility و install commands
- یک فایل PROJECT_CHECKLIST.md برای status/verification

## 11) Visual components
- Header: logo، nav، active indicator، order CTA، responsive drawer
- Hero: heading، copy، CTA، camera/studio artwork، glow/waves
- WaveBackground: SVG/ CSS، accessible decorative، pointer-events-none
- PortfolioCard: thumbnail، title، duration، category، overlay play
- PortfolioGrid + filters
- VideoPlayer + PlayerDialog
- ServicesGrid، ProcessTimeline
- PlansGrid + PlanCard + featured badge
- FAQ Accordion
- OrderForm، ContactForm
- Footer
- AdminShell، AdminSidebar، DashboardCards، PortfolioTable، UploadDropzone، UploadProgress، PortfolioForm، CategoryManager، PlanManager، OrdersTable، SettingsForm
- Dialog، Sheet، Accordion، Button، Card، Badge، Input، Textarea، Select، Table، Skeleton، Alert، Tooltip، Toast، Progress
- EmptyState/ErrorState/ConfirmDelete

## 12) Seed data و محتوا
- seed categories، 3+ نمونه‌کار demo با placeholder thumbnail، 5 خدمات، 3 plan، 5 FAQ
- demo data نباید ادعا کند video واقعی دارد؛ label demo و placeholder روشن
- Admin seed با env و secure hash
- برای تصاویر از فایل‌های local در public/images استفاده کن، مسیرها مشخص و تصاویر replaceable

## 13) Deliverables
1. فولدر کامل پروژه قابل باز کردن در VS Code
2. ZIP پروژه
3. README فارسی با نصب و اجرا روی localhost
4. .env.example
5. scripts و seed
6. Mongo models و APIs
7. public assets و image manifest
8. admin panel و upload flow
9. player اختصاصی
10. تست‌ها و PROJECT_CHECKLIST.md
11. Liara deploy guide
12. مستند معماری streaming و verification matrix

## 14) روش اجرای کار
- ابتدا مستندات رسمی جاری Liara Object Storage را بررسی و قابلیت‌ها را مستند کن؛ اگر web browsing در دسترس نیست، ادعا نکن که بررسی شده و به صورت clearly unverified design کن.
- سپس architecture و tree را کوتاه ارائه بده.
- بعد پروژه را واقعاً ایجاد کن؛ فایل‌ها را در فولدر مرتب بنویس و ZIP بساز.
- install/build/test را اجرا کن و نتیجه واقعی را گزارش بده. اگر اجرا نشد، error و workaround دقیق بده؛ ادعای تست موفق نکن.
- فایل‌ها باید runnable و هماهنگ باشند؛ importهای شکسته، placeholderهای مخفی، کد ناقص یا pseudo-code ممنوع.
- در آخر راهنمای گام‌به‌گام اجرای پروژه در VS Code در Windows/Linux/macOS ارائه کن.
