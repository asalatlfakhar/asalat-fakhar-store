"use strict";

const LANG = {
    ar:{

meta:{
code:"ar",
name:"العربية",
native:"العربية",
flag:"🇲🇦",
country:"Morocco",
dir:"rtl",
font:"Cairo",
locale:"ar-MA"
},

navbar:{
home:"الرئيسية",
about:"من نحن",
categories:"التصنيفات",
products:"المنتجات",
featured:"منتجات مميزة",
artisans:"الحرفيون",
contact:"اتصل بنا",
cart:"السلة",
favorites:"المفضلة",
search:"بحث",
login:"تسجيل الدخول",
register:"إنشاء حساب",
logout:"تسجيل الخروج",
account:"حسابي",
offers:"العروض",
newProducts:"أحدث المنتجات",
bestSeller:"الأكثر مبيعاً",
language:"اللغة",
darkMode:"الوضع الليلي",
lightMode:"الوضع النهاري",
menu:"القائمة"
},

hero:{
badge:"صناعة مغربية أصيلة",
title:"أصالة الفخار المغربي",
subtitle:"منتجات يدوية تقليدية بجودة عالية",
description:"اكتشف أجمل منتجات الفخار المغربي المصنوعة يدوياً بأيدي حرفيين محترفين.",
shopNow:"تسوق الآن",
explore:"استكشف المنتجات",
watch:"اكتشف المزيد"
},

about:{
title:"من نحن",
subtitle:"حرفيون منذ أجيال",
description:"نقدم أجود منتجات الفخار المغربي التقليدي المصنوعة يدوياً مع الحفاظ على الأصالة المغربية.",
mission:"رسالتنا",
vision:"رؤيتنا",
quality:"الجودة",
history:"تاريخنا",
experience:"سنوات من الخبرة"
},

categories:{
title:"التصنيفات",
subtitle:"اختر ما يناسبك",
plates:"الأطباق",
tajine:"الطواجن",
cups:"الأكواب",
decor:"الديكور",
vases:"المزهريات",
bowls:"الزلايف",
pots:"الأواني",
tea:"أطقم الشاي"
},

products:{
title:"منتجاتنا",
subtitle:"أفضل المنتجات",
price:"السعر",
discount:"خصم",
new:"جديد",
available:"متوفر",
unavailable:"غير متوفر",
quantity:"الكمية",
stock:"المخزون",
details:"التفاصيل",
description:"الوصف",
rating:"التقييم",
reviews:"المراجعات",
buyNow:"اشتر الآن",
addToCart:"أضف إلى السلة",
addFavorite:"أضف للمفضلة",
removeFavorite:"إزالة من المفضلة",
share:"مشاركة",
compare:"مقارنة"
},

cart:{
title:"سلة المشتريات",
empty:"السلة فارغة",
total:"المجموع",
subtotal:"المجموع الفرعي",
shipping:"الشحن",
tax:"الضريبة",
discount:"الخصم",
checkout:"إتمام الطلب",
clear:"تفريغ السلة",
continue:"متابعة التسوق",
quantity:"الكمية",
remove:"حذف",
increase:"زيادة",
decrease:"نقصان",
summary:"ملخص الطلب"
},

favorites:{
title:"المفضلة",
empty:"لا توجد منتجات في المفضلة",
add:"إضافة",
remove:"إزالة",
view:"عرض"
},

search:{
placeholder:"ابحث عن منتج...",
button:"بحث",
notFound:"لم يتم العثور على نتائج"
},

order:{
title:"إتمام الطلب",
customer:"معلومات العميل",
firstName:"الاسم الكامل",
phone:"رقم الهاتف",
city:"المدينة",
address:"العنوان",
notes:"ملاحظات",
send:"إرسال الطلب",
cancel:"إلغاء",
confirm:"تأكيد"
},

footer:{
about:"حول المتجر",
quickLinks:"روابط سريعة",
support:"الدعم",
contact:"تواصل معنا",
rights:"جميع الحقوق محفوظة",
newsletter:"النشرة البريدية",
email:"البريد الإلكتروني",
subscribe:"اشترك"
},

toast:{
addedCart:"تمت إضافة المنتج إلى السلة",
addedFavorite:"تمت إضافة المنتج إلى المفضلة",
removedFavorite:"تم حذف المنتج من المفضلة",
removedCart:"تم حذف المنتج من السلة",
cartEmpty:"تم تفريغ السلة",
success:"تم بنجاح",
error:"حدث خطأ",
warning:"تنبيه",
info:"معلومة"
},

whatsapp:{
title:"طلب جديد",
customer:"معلومات العميل",
products:"المنتجات",
total:"المجموع",
thanks:"شكراً لتسوقكم معنا"
},
common:{
loading:"جارٍ التحميل...",
success:"تم بنجاح",
error:"حدث خطأ",
warning:"تنبيه",
info:"معلومة",
yes:"نعم",
no:"لا",
ok:"حسنًا",
cancel:"إلغاء",
close:"إغلاق",
save:"حفظ",
edit:"تعديل",
delete:"حذف",
remove:"إزالة",
confirm:"تأكيد",
continue:"متابعة",
back:"رجوع",
next:"التالي",
previous:"السابق",
search:"بحث",
filter:"تصفية",
sort:"ترتيب",
price:"السعر",
quantity:"الكمية",
total:"المجموع",
free:"مجاني",
available:"متوفر",
unavailable:"غير متوفر",
empty:"فارغ",
loadingProducts:"جارٍ تحميل المنتجات...",
comingSoon:"قريبًا",
copyright:"جميع الحقوق محفوظة"
},

buttons:{
shopNow:"تسوق الآن",
buyNow:"اشتر الآن",
addToCart:"أضف إلى السلة",
removeCart:"إزالة من السلة",
addFavorite:"إضافة للمفضلة",
removeFavorite:"إزالة من المفضلة",
checkout:"إتمام الطلب",
continueShopping:"متابعة التسوق",
sendOrder:"إرسال الطلب",
clearCart:"تفريغ السلة",
viewCart:"عرض السلة",
details:"التفاصيل",
readMore:"اقرأ المزيد",
discover:"اكتشف",
subscribe:"اشترك",
contact:"تواصل معنا",
login:"تسجيل الدخول",
register:"إنشاء حساب",
logout:"تسجيل الخروج",
changeLanguage:"تغيير اللغة",
darkMode:"الوضع الليلي",
lightMode:"الوضع النهاري"
},
messages:{

productAdded:"تمت إضافة المنتج إلى السلة بنجاح.",
productRemoved:"تم حذف المنتج من السلة.",
favoriteAdded:"تمت إضافة المنتج إلى المفضلة.",
favoriteRemoved:"تم حذف المنتج من المفضلة.",
cartCleared:"تم تفريغ السلة بنجاح.",
cartEmpty:"السلة فارغة.",
favoriteEmpty:"لا توجد منتجات في المفضلة.",
alreadyFavorite:"المنتج موجود بالفعل في المفضلة.",
alreadyCart:"المنتج موجود بالفعل في السلة.",
quantityUpdated:"تم تحديث الكمية.",
orderSent:"تم إرسال الطلب بنجاح.",
orderFailed:"تعذر إرسال الطلب.",
searchEmpty:"يرجى كتابة كلمة للبحث.",
searchNoResults:"لم يتم العثور على نتائج.",
loading:"جارٍ تحميل البيانات...",
saved:"تم الحفظ بنجاح.",
deleted:"تم الحذف بنجاح.",
updated:"تم التحديث بنجاح.",
networkError:"تعذر الاتصال بالإنترنت.",
serverError:"حدث خطأ في الخادم.",
unknownError:"حدث خطأ غير متوقع.",
confirmDelete:"هل تريد حذف هذا المنتج؟",
confirmClearCart:"هل تريد تفريغ السلة؟",
confirmCheckout:"هل تريد إتمام الطلب؟",
welcome:"مرحباً بك.",
goodbye:"شكراً لزيارتك.",
languageChanged:"تم تغيير اللغة.",
themeChanged:"تم تغيير المظهر.",
copied:"تم النسخ.",
requiredFields:"يرجى ملء جميع الحقول.",
invalidPhone:"رقم الهاتف غير صحيح.",
invalidEmail:"البريد الإلكتروني غير صالح.",
successPayment:"تمت عملية الدفع بنجاح.",
cancelPayment:"تم إلغاء عملية الدفع.",
whatsappReady:"سيتم فتح واتساب لإرسال الطلب."
},
validation:{

required:"هذا الحقل مطلوب.",
nameRequired:"يرجى إدخال الاسم الكامل.",
phoneRequired:"يرجى إدخال رقم الهاتف.",
cityRequired:"يرجى إدخال المدينة.",
addressRequired:"يرجى إدخال العنوان.",
emailRequired:"يرجى إدخال البريد الإلكتروني.",
invalidEmail:"صيغة البريد الإلكتروني غير صحيحة.",
invalidPhone:"رقم الهاتف غير صالح.",
minimumLength:"النص قصير جداً.",
maximumLength:"النص طويل جداً.",
invalidQuantity:"الكمية غير صحيحة.",
selectProduct:"يرجى اختيار منتج.",
agreeTerms:"يجب الموافقة على الشروط.",
passwordShort:"كلمة المرور قصيرة.",
passwordMatch:"كلمتا المرور غير متطابقتين."
},
notifications:{

loginSuccess:"تم تسجيل الدخول بنجاح.",
logoutSuccess:"تم تسجيل الخروج.",
profileUpdated:"تم تحديث الحساب.",
passwordChanged:"تم تغيير كلمة المرور.",
itemSaved:"تم حفظ العنصر.",
itemDeleted:"تم حذف العنصر.",
connectionRestored:"تم استعادة الاتصال.",
connectionLost:"انقطع الاتصال بالإنترنت.",
copiedClipboard:"تم النسخ إلى الحافظة.",
downloadStarted:"بدأ التنزيل.",
uploadCompleted:"اكتمل رفع الملف.",
themeSaved:"تم حفظ إعدادات المظهر.",
languageSaved:"تم حفظ اللغة.",
refreshCompleted:"تم تحديث الصفحة.",
sessionExpired:"انتهت صلاحية الجلسة.",
tryAgain:"يرجى المحاولة مرة أخرى."

},
checkout:{

title:"إتمام الطلب",
customerInformation:"بيانات العميل",
shippingInformation:"بيانات الشحن",
paymentInformation:"بيانات الدفع",
orderSummary:"ملخص الطلب",

fullName:"الاسم الكامل",
phone:"رقم الهاتف",
email:"البريد الإلكتروني",
city:"المدينة",
address:"العنوان",
postalCode:"الرمز البريدي",

notes:"ملاحظات",
coupon:"كود الخصم",
applyCoupon:"تطبيق",

subtotal:"المجموع الفرعي",
shipping:"رسوم الشحن",
discount:"الخصم",
tax:"الضريبة",
total:"الإجمالي",

placeOrder:"تأكيد الطلب",
continueShopping:"متابعة التسوق",
backCart:"العودة إلى السلة",

cashOnDelivery:"الدفع عند الاستلام",
bankTransfer:"تحويل بنكي",
creditCard:"بطاقة بنكية",

freeShipping:"شحن مجاني",
estimatedDelivery:"مدة التوصيل",
orderConfirmed:"تم تأكيد الطلب"

},
payment:{

title:"الدفع",
selectMethod:"اختر طريقة الدفع",
cashOnDelivery:"الدفع عند الاستلام",
creditCard:"بطاقة بنكية",
bankTransfer:"تحويل بنكي",

cardNumber:"رقم البطاقة",
cardHolder:"اسم حامل البطاقة",
expiryDate:"تاريخ الانتهاء",
cvv:"رمز CVV",

paymentSuccess:"تم الدفع بنجاح.",
paymentFailed:"فشلت عملية الدفع.",
paymentCancelled:"تم إلغاء الدفع.",
processing:"جارٍ معالجة الدفع...",
securePayment:"دفع آمن",
invoice:"الفاتورة",
receipt:"الإيصال"

},
shipping:{

title:"الشحن",
method:"طريقة الشحن",
address:"عنوان الشحن",
city:"المدينة",
country:"الدولة",
postalCode:"الرمز البريدي",

standard:"شحن عادي",
express:"شحن سريع",
free:"شحن مجاني",

cost:"تكلفة الشحن",
estimatedTime:"مدة التوصيل",
tracking:"رقم التتبع",

statusPending:"قيد المعالجة",
statusPreparing:"جارٍ تجهيز الطلب",
statusShipped:"تم الشحن",
statusTransit:"في الطريق",
statusDelivered:"تم التسليم",
statusCancelled:"تم إلغاء الطلب",

trackOrder:"تتبع الطلب",
deliveryDate:"تاريخ التسليم المتوقع"

},
profile:{
title:"الملف الشخصي",
myAccount:"حسابي",
personalInfo:"المعلومات الشخصية",
orders:"طلباتي",
favorites:"المفضلة",
addresses:"العناوين",
settings:"الإعدادات",
logout:"تسجيل الخروج"
},
catalog:{

title:"كتالوج المنتجات",
featured:"منتجات مميزة",
latest:"أحدث المنتجات",
popular:"الأكثر مبيعًا",
recommended:"موصى بها",
allProducts:"جميع المنتجات",
newArrivals:"وصل حديثًا",
limited:"كمية محدودة",
inStock:"متوفر",
outOfStock:"غير متوفر",
comingSoon:"قريبًا",
viewDetails:"عرض التفاصيل",
quickView:"عرض سريع"

},

searchEngine:{

placeholder:"ابحث باسم المنتج...",
search:"بحث",
clear:"مسح",
results:"نتائج البحث",
noResults:"لم يتم العثور على نتائج.",
searching:"جارٍ البحث...",
found:"تم العثور على",
product:"منتج"

},

filters:{

title:"التصفية",
category:"التصنيف",
price:"السعر",
rating:"التقييم",
availability:"التوفر",
color:"اللون",
material:"الخامة",
artisan:"الحرفي",
sort:"ترتيب حسب",
reset:"إعادة تعيين",
apply:"تطبيق",
lowestPrice:"الأقل سعرًا",
highestPrice:"الأعلى سعرًا",
newest:"الأحدث",
oldest:"الأقدم",
bestRated:"الأعلى تقييمًا"

},

account:{

title:"الحساب",
login:"تسجيل الدخول",
register:"إنشاء حساب",
logout:"تسجيل الخروج",
profile:"الملف الشخصي",
myOrders:"طلباتي",
favorites:"المفضلة",
settings:"الإعدادات",
changePassword:"تغيير كلمة المرور",
deleteAccount:"حذف الحساب"

},

authentication:{

loginTitle:"تسجيل الدخول",
registerTitle:"إنشاء حساب",
email:"البريد الإلكتروني",
password:"كلمة المرور",
confirmPassword:"تأكيد كلمة المرور",
rememberMe:"تذكرني",
forgotPassword:"نسيت كلمة المرور؟",
loginSuccess:"تم تسجيل الدخول بنجاح.",
registerSuccess:"تم إنشاء الحساب بنجاح.",
logoutSuccess:"تم تسجيل الخروج."

},

user:{

welcome:"مرحبًا",
guest:"زائر",
member:"عضو",
administrator:"مدير",
verified:"تم التحقق",
notVerified:"غير محقق"

},

},

en:{

meta:{
code:"en",
name:"English",
native:"English",
flag:"🇬🇧",
country:"United Kingdom",
dir:"ltr",
font:"Poppins",
locale:"en-GB"
},

navbar:{
home:"Home",
about:"About Us",
categories:"Categories",
products:"Products",
featured:"Featured Products",
artisans:"Artisans",
contact:"Contact",
cart:"Cart",
favorites:"Favorites",
search:"Search",
login:"Login",
register:"Register",
logout:"Logout",
account:"My Account",
offers:"Offers",
newProducts:"New Arrivals",
bestSeller:"Best Sellers",
language:"Language",
darkMode:"Dark Mode",
lightMode:"Light Mode",
menu:"Menu"
},

hero:{
badge:"Authentic Moroccan Craftsmanship",
title:"Authentic Moroccan Pottery",
subtitle:"Premium Handmade Traditional Products",
description:"Discover the finest handmade Moroccan pottery crafted by skilled artisans.",
shopNow:"Shop Now",
explore:"Explore Products",
watch:"Discover More"
},

about:{
title:"About Us",
subtitle:"Craftsmanship Across Generations",
description:"We proudly offer authentic handmade Moroccan pottery while preserving our rich cultural heritage.",
mission:"Our Mission",
vision:"Our Vision",
quality:"Quality",
history:"Our History",
experience:"Years of Experience"
},

categories:{
title:"Categories",
subtitle:"Choose Your Favorite",
plates:"Plates",
tajine:"Tagines",
cups:"Cups",
decor:"Decoration",
vases:"Vases",
bowls:"Bowls",
pots:"Kitchenware",
tea:"Tea Sets"
},

products:{
title:"Our Products",
subtitle:"Best Collection",
price:"Price",
discount:"Discount",
new:"New",
available:"Available",
unavailable:"Unavailable",
quantity:"Quantity",
stock:"Stock",
details:"Details",
description:"Description",
rating:"Rating",
reviews:"Reviews",
buyNow:"Buy Now",
addToCart:"Add to Cart",
addFavorite:"Add to Favorites",
removeFavorite:"Remove Favorite",
share:"Share",
compare:"Compare"
},

cart:{
title:"Shopping Cart",
empty:"Your cart is empty",
total:"Total",
subtotal:"Subtotal",
shipping:"Shipping",
tax:"Tax",
discount:"Discount",
checkout:"Checkout",
clear:"Clear Cart",
continue:"Continue Shopping",
quantity:"Quantity",
remove:"Remove",
increase:"Increase",
decrease:"Decrease",
summary:"Order Summary"
},

favorites:{
title:"Favorites",
empty:"No favorite products",
add:"Add",
remove:"Remove",
view:"View"
},

search:{
placeholder:"Search products...",
button:"Search",
notFound:"No results found"
},

order:{
title:"Checkout",
customer:"Customer Information",
firstName:"Full Name",
phone:"Phone Number",
city:"City",
address:"Address",
notes:"Notes",
send:"Send Order",
cancel:"Cancel",
confirm:"Confirm"
},

footer:{
about:"About Store",
quickLinks:"Quick Links",
support:"Support",
contact:"Contact Us",
rights:"All Rights Reserved",
newsletter:"Newsletter",
email:"Email Address",
subscribe:"Subscribe"
},

toast:{
addedCart:"Product added to cart",
addedFavorite:"Product added to favorites",
removedFavorite:"Product removed from favorites",
removedCart:"Product removed from cart",
cartEmpty:"Cart has been cleared",
success:"Success",
error:"An error occurred",
warning:"Warning",
info:"Information"
},

whatsapp:{
title:"New Order",
customer:"Customer Information",
products:"Products",
total:"Total",
thanks:"Thank you for shopping with us"
},
common:{
loading:"Loading...",
success:"Success",
error:"Error",
warning:"Warning",
info:"Information",
yes:"Yes",
no:"No",
ok:"OK",
cancel:"Cancel",
close:"Close",
save:"Save",
edit:"Edit",
delete:"Delete",
remove:"Remove",
confirm:"Confirm",
continue:"Continue",
back:"Back",
next:"Next",
previous:"Previous",
search:"Search",
filter:"Filter",
sort:"Sort",
price:"Price",
quantity:"Quantity",
total:"Total",
free:"Free",
available:"Available",
unavailable:"Unavailable",
empty:"Empty",
loadingProducts:"Loading products...",
comingSoon:"Coming Soon",
copyright:"All Rights Reserved"
},

buttons:{
shopNow:"Shop Now",
buyNow:"Buy Now",
addToCart:"Add to Cart",
removeCart:"Remove from Cart",
addFavorite:"Add to Favorites",
removeFavorite:"Remove Favorite",
checkout:"Checkout",
continueShopping:"Continue Shopping",
sendOrder:"Send Order",
clearCart:"Clear Cart",
viewCart:"View Cart",
details:"Details",
readMore:"Read More",
discover:"Discover",
subscribe:"Subscribe",
contact:"Contact Us",
login:"Login",
register:"Register",
logout:"Logout",
changeLanguage:"Change Language",
darkMode:"Dark Mode",
lightMode:"Light Mode"
},
messages:{

productAdded:"Product added to cart.",
productRemoved:"Product removed from cart.",
favoriteAdded:"Product added to favorites.",
favoriteRemoved:"Product removed from favorites.",
cartCleared:"Cart cleared successfully.",
cartEmpty:"Your cart is empty.",
favoriteEmpty:"No favorite products.",
alreadyFavorite:"Product already exists in favorites.",
alreadyCart:"Product already exists in cart.",
quantityUpdated:"Quantity updated.",
orderSent:"Order sent successfully.",
orderFailed:"Unable to send order.",
searchEmpty:"Please enter a search term.",
searchNoResults:"No results found.",
loading:"Loading...",
saved:"Saved successfully.",
deleted:"Deleted successfully.",
updated:"Updated successfully.",
networkError:"Network connection failed.",
serverError:"Server error.",
unknownError:"Unexpected error.",
confirmDelete:"Delete this product?",
confirmClearCart:"Clear your cart?",
confirmCheckout:"Complete checkout?",
welcome:"Welcome.",
goodbye:"Thank you for visiting.",
languageChanged:"Language changed.",
themeChanged:"Theme changed.",
copied:"Copied.",
requiredFields:"Please fill in all fields.",
invalidPhone:"Invalid phone number.",
invalidEmail:"Invalid email address.",
successPayment:"Payment completed successfully.",
cancelPayment:"Payment cancelled.",
whatsappReady:"WhatsApp will open to send your order."
},
validation:{

required:"This field is required.",
nameRequired:"Please enter your full name.",
phoneRequired:"Please enter your phone number.",
cityRequired:"Please enter your city.",
addressRequired:"Please enter your address.",
emailRequired:"Please enter your email.",
invalidEmail:"Invalid email address.",
invalidPhone:"Invalid phone number.",
minimumLength:"Text is too short.",
maximumLength:"Text is too long.",
invalidQuantity:"Invalid quantity.",
selectProduct:"Please select a product.",
agreeTerms:"You must accept the terms.",
passwordShort:"Password is too short.",
passwordMatch:"Passwords do not match."
},

notifications:{

loginSuccess:"Login successful.",
logoutSuccess:"Logged out successfully.",
profileUpdated:"Profile updated.",
passwordChanged:"Password changed.",
itemSaved:"Item saved.",
itemDeleted:"Item deleted.",
connectionRestored:"Connection restored.",
connectionLost:"Internet connection lost.",
copiedClipboard:"Copied to clipboard.",
downloadStarted:"Download started.",
uploadCompleted:"Upload completed.",
themeSaved:"Theme settings saved.",
languageSaved:"Language saved.",
refreshCompleted:"Page refreshed.",
sessionExpired:"Session expired.",
tryAgain:"Please try again."

},
checkout:{

title:"Checkout",
customerInformation:"Customer Information",
shippingInformation:"Shipping Information",
paymentInformation:"Payment Information",
orderSummary:"Order Summary",

fullName:"Full Name",
phone:"Phone Number",
email:"Email Address",
city:"City",
address:"Address",
postalCode:"Postal Code",

notes:"Notes",
coupon:"Coupon Code",
applyCoupon:"Apply",

subtotal:"Subtotal",
shipping:"Shipping",
discount:"Discount",
tax:"Tax",
total:"Total",

placeOrder:"Place Order",
continueShopping:"Continue Shopping",
backCart:"Back to Cart",

cashOnDelivery:"Cash on Delivery",
bankTransfer:"Bank Transfer",
creditCard:"Credit Card",

freeShipping:"Free Shipping",
estimatedDelivery:"Estimated Delivery",
orderConfirmed:"Order Confirmed"

},
payment:{

title:"Payment",
selectMethod:"Select Payment Method",
cashOnDelivery:"Cash on Delivery",
creditCard:"Credit Card",
bankTransfer:"Bank Transfer",

cardNumber:"Card Number",
cardHolder:"Card Holder",
expiryDate:"Expiry Date",
cvv:"CVV Code",

paymentSuccess:"Payment completed successfully.",
paymentFailed:"Payment failed.",
paymentCancelled:"Payment cancelled.",
processing:"Processing payment...",
securePayment:"Secure Payment",
invoice:"Invoice",
receipt:"Receipt"

},
shipping:{

title:"Shipping",
method:"Shipping Method",
address:"Shipping Address",
city:"City",
country:"Country",
postalCode:"Postal Code",

standard:"Standard Shipping",
express:"Express Shipping",
free:"Free Shipping",

cost:"Shipping Cost",
estimatedTime:"Estimated Delivery Time",
tracking:"Tracking Number",

statusPending:"Pending",
statusPreparing:"Preparing Order",
statusShipped:"Shipped",
statusTransit:"In Transit",
statusDelivered:"Delivered",
statusCancelled:"Cancelled",

trackOrder:"Track Order",
deliveryDate:"Estimated Delivery Date"

},
profile:{
title:"Profile",
myAccount:"My Account",
personalInfo:"Personal Information",
orders:"My Orders",
favorites:"Favorites",
addresses:"Addresses",
settings:"Settings",
logout:"Logout"
},
catalog:{

title:"Product Catalog",
featured:"Featured Products",
latest:"Latest Products",
popular:"Best Sellers",
recommended:"Recommended",
allProducts:"All Products",
newArrivals:"New Arrivals",
limited:"Limited Stock",
inStock:"In Stock",
outOfStock:"Out of Stock",
comingSoon:"Coming Soon",
viewDetails:"View Details",
quickView:"Quick View"

},

searchEngine:{

placeholder:"Search product...",
search:"Search",
clear:"Clear",
results:"Search Results",
noResults:"No results found.",
searching:"Searching...",
found:"Found",
product:"Product"

},

filters:{

title:"Filters",
category:"Category",
price:"Price",
rating:"Rating",
availability:"Availability",
color:"Color",
material:"Material",
artisan:"Artisan",
sort:"Sort By",
reset:"Reset",
apply:"Apply",
lowestPrice:"Lowest Price",
highestPrice:"Highest Price",
newest:"Newest",
oldest:"Oldest",
bestRated:"Highest Rated"

},

account:{

title:"Account",
login:"Login",
register:"Register",
logout:"Logout",
profile:"Profile",
myOrders:"My Orders",
favorites:"Favorites",
settings:"Settings",
changePassword:"Change Password",
deleteAccount:"Delete Account"

},

authentication:{

loginTitle:"Login",
registerTitle:"Create Account",
email:"Email",
password:"Password",
confirmPassword:"Confirm Password",
rememberMe:"Remember Me",
forgotPassword:"Forgot Password?",
loginSuccess:"Login successful.",
registerSuccess:"Account created successfully.",
logoutSuccess:"Logged out successfully."

},

user:{

welcome:"Welcome",
guest:"Guest",
member:"Member",
administrator:"Administrator",
verified:"Verified",
notVerified:"Not Verified"

},

dashboard:{

title:"Dashboard",
overview:"Overview",
analytics:"Analytics",
sales:"Sales",
orders:"Orders",
customers:"Customers",
products:"Products",
income:"Revenue",
visitors:"Visitors",
today:"Today",
thisWeek:"This Week",
thisMonth:"This Month",
thisYear:"This Year",
reports:"Reports",
export:"Export Data",
refresh:"Refresh"

},

statistics:{

products:"Products",
orders:"Orders",
customers:"Customers",
sales:"Sales",
revenue:"Revenue",
profit:"Profit",
growth:"Growth",
pending:"Pending",
completed:"Completed",
cancelled:"Cancelled"

},

reviews:{

title:"Customer Reviews",
rating:"Rating",
writeReview:"Write Review",
editReview:"Edit Review",
deleteReview:"Delete Review",
noReviews:"No reviews yet.",
excellent:"Excellent",
veryGood:"Very Good",
good:"Good",
average:"Average",
poor:"Poor"

},

contact:{

title:"Contact Us",
subtitle:"We'd love to hear from you.",
fullName:"Full Name",
email:"Email",
phone:"Phone Number",
subject:"Subject",
message:"Message",
send:"Send Message",
success:"Message sent successfully.",
failed:"Unable to send message.",
workingHours:"Working Hours",
address:"Address",
callUs:"Call Us",
emailUs:"Email Us"

},

newsletter:{

title:"Newsletter",
subtitle:"Subscribe for the latest offers.",
placeholder:"Enter your email",
subscribe:"Subscribe",
unsubscribe:"Unsubscribe",
success:"Subscription successful.",
alreadySubscribed:"Already subscribed."

},

social:{

facebook:"Facebook",
instagram:"Instagram",
youtube:"YouTube",
tiktok:"TikTok",
x:"X",
whatsapp:"WhatsApp",
telegram:"Telegram",
linkedin:"LinkedIn",
followUs:"Follow Us"

},

},

fr:{

meta:{
code:"fr",
name:"Français",
native:"Français",
flag:"🇫🇷",
country:"France",
dir:"ltr",
font:"Poppins",
locale:"fr-FR"
},

navbar:{
home:"Accueil",
about:"À propos",
categories:"Catégories",
products:"Produits",
featured:"Produits Vedettes",
artisans:"Artisans",
contact:"Contact",
cart:"Panier",
favorites:"Favoris",
search:"Recherche",
login:"Connexion",
register:"Créer un compte",
logout:"Déconnexion",
account:"Mon Compte",
offers:"Offres",
newProducts:"Nouveautés",
bestSeller:"Meilleures ventes",
language:"Langue",
darkMode:"Mode sombre",
lightMode:"Mode clair",
menu:"Menu"
},

hero:{
badge:"Artisanat Marocain Authentique",
title:"Poterie Marocaine Authentique",
subtitle:"Produits Traditionnels Fabriqués à la Main",
description:"Découvrez les plus belles créations de poterie marocaine réalisées par des artisans expérimentés.",
shopNow:"Acheter",
explore:"Découvrir",
watch:"En savoir plus"
},

about:{
title:"À propos",
subtitle:"Un savoir-faire transmis de génération en génération",
description:"Nous proposons une collection authentique de poteries marocaines fabriquées à la main tout en préservant le patrimoine marocain.",
mission:"Notre mission",
vision:"Notre vision",
quality:"Qualité",
history:"Notre histoire",
experience:"Années d'expérience"
},

categories:{
title:"Catégories",
subtitle:"Choisissez votre catégorie",
plates:"Assiettes",
tajine:"Tajines",
cups:"Tasses",
decor:"Décoration",
vases:"Vases",
bowls:"Bols",
pots:"Ustensiles",
tea:"Services à thé"
},

products:{
title:"Nos Produits",
subtitle:"Meilleure Collection",
price:"Prix",
discount:"Réduction",
new:"Nouveau",
available:"Disponible",
unavailable:"Indisponible",
quantity:"Quantité",
stock:"Stock",
details:"Détails",
description:"Description",
rating:"Évaluation",
reviews:"Avis",
buyNow:"Acheter",
addToCart:"Ajouter au panier",
addFavorite:"Ajouter aux favoris",
removeFavorite:"Retirer des favoris",
share:"Partager",
compare:"Comparer"
},

cart:{
title:"Panier",
empty:"Votre panier est vide",
total:"Total",
subtotal:"Sous-total",
shipping:"Livraison",
tax:"Taxe",
discount:"Réduction",
checkout:"Commander",
clear:"Vider le panier",
continue:"Continuer les achats",
quantity:"Quantité",
remove:"Supprimer",
increase:"Augmenter",
decrease:"Diminuer",
summary:"Résumé de la commande"
},

favorites:{
title:"Favoris",
empty:"Aucun produit favori",
add:"Ajouter",
remove:"Supprimer",
view:"Voir"
},

search:{
placeholder:"Rechercher un produit...",
button:"Rechercher",
notFound:"Aucun résultat trouvé"
},

order:{
title:"Commande",
customer:"Informations du client",
firstName:"Nom complet",
phone:"Téléphone",
city:"Ville",
address:"Adresse",
notes:"Remarques",
send:"Envoyer la commande",
cancel:"Annuler",
confirm:"Confirmer"
},

footer:{
about:"À propos de la boutique",
quickLinks:"Liens rapides",
support:"Support",
contact:"Contactez-nous",
rights:"Tous droits réservés",
newsletter:"Newsletter",
email:"Adresse e-mail",
subscribe:"S'abonner"
},

toast:{
addedCart:"Produit ajouté au panier",
addedFavorite:"Produit ajouté aux favoris",
removedFavorite:"Produit retiré des favoris",
removedCart:"Produit retiré du panier",
cartEmpty:"Le panier a été vidé",
success:"Succès",
error:"Une erreur est survenue",
warning:"Attention",
info:"Information"
},

whatsapp:{
title:"Nouvelle commande",
customer:"Informations du client",
products:"Produits",
total:"Total",
thanks:"Merci pour votre confiance"
},
common:{
loading:"Chargement...",
success:"Succès",
error:"Erreur",
warning:"Attention",
info:"Information",
yes:"Oui",
no:"Non",
ok:"OK",
cancel:"Annuler",
close:"Fermer",
save:"Enregistrer",
edit:"Modifier",
delete:"Supprimer",
remove:"Retirer",
confirm:"Confirmer",
continue:"Continuer",
back:"Retour",
next:"Suivant",
previous:"Précédent",
search:"Rechercher",
filter:"Filtrer",
sort:"Trier",
price:"Prix",
quantity:"Quantité",
total:"Total",
free:"Gratuit",
available:"Disponible",
unavailable:"Indisponible",
empty:"Vide",
loadingProducts:"Chargement...",
comingSoon:"Bientôt",
copyright:"Tous droits réservés"
},

buttons:{
shopNow:"Acheter",
buyNow:"Acheter",
addToCart:"Ajouter au panier",
removeCart:"Retirer du panier",
addFavorite:"Ajouter aux favoris",
removeFavorite:"Retirer des favoris",
checkout:"Commander",
continueShopping:"Continuer les achats",
sendOrder:"Envoyer",
clearCart:"Vider le panier",
viewCart:"Voir le panier",
details:"Détails",
readMore:"Lire plus",
discover:"Découvrir",
subscribe:"S'abonner",
contact:"Contact",
login:"Connexion",
register:"Créer un compte",
logout:"Déconnexion",
changeLanguage:"Changer la langue",
darkMode:"Mode sombre",
lightMode:"Mode clair"
},
messages:{

productAdded:"Produit ajouté au panier.",
productRemoved:"Produit supprimé du panier.",
favoriteAdded:"Produit ajouté aux favoris.",
favoriteRemoved:"Produit retiré des favoris.",
cartCleared:"Panier vidé.",
cartEmpty:"Votre panier est vide.",
favoriteEmpty:"Aucun favori.",
alreadyFavorite:"Déjà dans les favoris.",
alreadyCart:"Déjà dans le panier.",
quantityUpdated:"Quantité mise à jour.",
orderSent:"Commande envoyée.",
orderFailed:"Impossible d'envoyer la commande.",
searchEmpty:"Veuillez saisir un mot-clé.",
searchNoResults:"Aucun résultat trouvé.",
loading:"Chargement...",
saved:"Enregistré.",
deleted:"Supprimé.",
updated:"Mis à jour.",
networkError:"Erreur réseau.",
serverError:"Erreur serveur.",
unknownError:"Erreur inattendue.",
confirmDelete:"Supprimer ce produit ?",
confirmClearCart:"Vider le panier ?",
confirmCheckout:"Confirmer la commande ?",
welcome:"Bienvenue.",
goodbye:"Merci de votre visite.",
languageChanged:"Langue modifiée.",
themeChanged:"Thème modifié.",
copied:"Copié.",
requiredFields:"Veuillez remplir tous les champs.",
invalidPhone:"Numéro invalide.",
invalidEmail:"Adresse e-mail invalide.",
successPayment:"Paiement réussi.",
cancelPayment:"Paiement annulé.",
whatsappReady:"WhatsApp va s'ouvrir pour envoyer votre commande."
},
validation:{

required:"Ce champ est obligatoire.",
nameRequired:"Veuillez saisir votre nom complet.",
phoneRequired:"Veuillez saisir votre numéro de téléphone.",
cityRequired:"Veuillez saisir votre ville.",
addressRequired:"Veuillez saisir votre adresse.",
emailRequired:"Veuillez saisir votre adresse e-mail.",
invalidEmail:"Adresse e-mail invalide.",
invalidPhone:"Numéro de téléphone invalide.",
minimumLength:"Le texte est trop court.",
maximumLength:"Le texte est trop long.",
invalidQuantity:"Quantité invalide.",
selectProduct:"Veuillez sélectionner un produit.",
agreeTerms:"Vous devez accepter les conditions.",
passwordShort:"Le mot de passe est trop court.",
passwordMatch:"Les mots de passe ne correspondent pas."

},
notifications:{

loginSuccess:"Connexion réussie.",
logoutSuccess:"Déconnexion réussie.",
profileUpdated:"Profil mis à jour.",
passwordChanged:"Mot de passe modifié.",
itemSaved:"Élément enregistré.",
itemDeleted:"Élément supprimé.",
connectionRestored:"Connexion rétablie.",
connectionLost:"Connexion Internet perdue.",
copiedClipboard:"Copié dans le presse-papiers.",
downloadStarted:"Téléchargement démarré.",
uploadCompleted:"Téléversement terminé.",
themeSaved:"Thème enregistré.",
languageSaved:"Langue enregistrée.",
refreshCompleted:"Page actualisée.",
sessionExpired:"Session expirée.",
tryAgain:"Veuillez réessayer."

},

checkout:{

title:"Commande",
customerInformation:"Informations du client",
shippingInformation:"Informations de livraison",
paymentInformation:"Informations de paiement",
orderSummary:"Résumé de la commande",

fullName:"Nom complet",
phone:"Téléphone",
email:"Adresse e-mail",
city:"Ville",
address:"Adresse",
postalCode:"Code postal",

notes:"Remarques",
coupon:"Code promo",
applyCoupon:"Appliquer",

subtotal:"Sous-total",
shipping:"Livraison",
discount:"Réduction",
tax:"Taxe",
total:"Total",

placeOrder:"Confirmer la commande",
continueShopping:"Continuer les achats",
backCart:"Retour au panier",

cashOnDelivery:"Paiement à la livraison",
bankTransfer:"Virement bancaire",
creditCard:"Carte bancaire",

freeShipping:"Livraison gratuite",
estimatedDelivery:"Délai estimé",
orderConfirmed:"Commande confirmée"

},
payment:{

title:"Paiement",
selectMethod:"Choisissez un mode de paiement",
cashOnDelivery:"Paiement à la livraison",
creditCard:"Carte bancaire",
bankTransfer:"Virement bancaire",

cardNumber:"Numéro de carte",
cardHolder:"Titulaire de la carte",
expiryDate:"Date d'expiration",
cvv:"Code CVV",

paymentSuccess:"Paiement effectué avec succès.",
paymentFailed:"Échec du paiement.",
paymentCancelled:"Paiement annulé.",
processing:"Traitement du paiement...",
securePayment:"Paiement sécurisé",
invoice:"Facture",
receipt:"Reçu"

},

shipping:{

title:"Livraison",
method:"Mode de livraison",
address:"Adresse de livraison",
city:"Ville",
country:"Pays",
postalCode:"Code postal",

standard:"Livraison standard",
express:"Livraison express",
free:"Livraison gratuite",

cost:"Frais de livraison",
estimatedTime:"Délai estimé",
tracking:"Numéro de suivi",

statusPending:"En attente",
statusPreparing:"Préparation",
statusShipped:"Expédié",
statusTransit:"En cours de livraison",
statusDelivered:"Livré",
statusCancelled:"Commande annulée",

trackOrder:"Suivre la commande",
deliveryDate:"Date estimée de livraison"

},
profile:{
title:"Profil",
myAccount:"Mon Compte",
personalInfo:"Informations personnelles",
orders:"Mes commandes",
favorites:"Favoris",
addresses:"Adresses",
settings:"Paramètres",
logout:"Déconnexion"
},

catalog:{

title:"Catalogue",
featured:"Produits Vedettes",
latest:"Nouveautés",
popular:"Meilleures ventes",
recommended:"Recommandés",
allProducts:"Tous les produits",
newArrivals:"Nouveautés",
limited:"Stock limité",
inStock:"Disponible",
outOfStock:"Rupture de stock",
comingSoon:"Bientôt",
viewDetails:"Voir les détails",
quickView:"Aperçu rapide"

},

searchEngine:{

placeholder:"Rechercher un produit...",
search:"Rechercher",
clear:"Effacer",
results:"Résultats de recherche",
noResults:"Aucun résultat trouvé.",
searching:"Recherche...",
found:"Trouvé",
product:"Produit"

},

filters:{

title:"Filtres",
category:"Catégorie",
price:"Prix",
rating:"Évaluation",
availability:"Disponibilité",
color:"Couleur",
material:"Matériau",
artisan:"Artisan",
sort:"Trier par",
reset:"Réinitialiser",
apply:"Appliquer",
lowestPrice:"Prix le plus bas",
highestPrice:"Prix le plus élevé",
newest:"Les plus récents",
oldest:"Les plus anciens",
bestRated:"Les mieux notés"

},

account:{

title:"Compte",
login:"Connexion",
register:"Créer un compte",
logout:"Déconnexion",
profile:"Profil",
myOrders:"Mes commandes",
favorites:"Favoris",
settings:"Paramètres",
changePassword:"Changer le mot de passe",
deleteAccount:"Supprimer le compte"

},

authentication:{

loginTitle:"Connexion",
registerTitle:"Créer un compte",
email:"E-mail",
password:"Mot de passe",
confirmPassword:"Confirmer le mot de passe",
rememberMe:"Se souvenir de moi",
forgotPassword:"Mot de passe oublié ?",
loginSuccess:"Connexion réussie.",
registerSuccess:"Compte créé.",
logoutSuccess:"Déconnexion réussie."

},

user:{

welcome:"Bienvenue",
guest:"Invité",
member:"Membre",
administrator:"Administrateur",
verified:"Vérifié",
notVerified:"Non vérifié"

},

dashboard:{

title:"Tableau de bord",
overview:"Vue d'ensemble",
analytics:"Statistiques",
sales:"Ventes",
orders:"Commandes",
customers:"Clients",
products:"Produits",
income:"Revenus",
visitors:"Visiteurs"

},

statistics:{

products:"Produits",
orders:"Commandes",
customers:"Clients",
sales:"Ventes",
revenue:"Revenus",
profit:"Bénéfices",
growth:"Croissance"

},

reviews:{

title:"Avis des clients",
rating:"Évaluation",
writeReview:"Écrire un avis",
editReview:"Modifier",
deleteReview:"Supprimer",
noReviews:"Aucun avis."

},

contact:{

title:"Contact",
subtitle:"Nous sommes à votre écoute.",
fullName:"Nom complet",
email:"E-mail",
phone:"Téléphone",
subject:"Sujet",
message:"Message",
send:"Envoyer",
success:"Message envoyé."

},

newsletter:{

title:"Newsletter",
subtitle:"Abonnez-vous à nos offres.",
placeholder:"Votre e-mail",
subscribe:"S'abonner",
unsubscribe:"Se désabonner"

},

social:{

facebook:"Facebook",
instagram:"Instagram",
youtube:"YouTube",
tiktok:"TikTok",
x:"X",
whatsapp:"WhatsApp",
telegram:"Telegram",
linkedin:"LinkedIn",
followUs:"Suivez-nous"

},
},

es:{

meta:{
code:"es",
name:"Español",
native:"Español",
flag:"🇪🇸",
country:"España",
dir:"ltr",
font:"Poppins",
locale:"es-ES"
},

navbar:{
home:"Inicio",
about:"Nosotros",
categories:"Categorías",
products:"Productos",
featured:"Productos Destacados",
artisans:"Artesanos",
contact:"Contacto",
cart:"Carrito",
favorites:"Favoritos",
search:"Buscar",
login:"Iniciar sesión",
register:"Crear cuenta",
logout:"Cerrar sesión",
account:"Mi cuenta",
offers:"Ofertas",
newProducts:"Nuevos productos",
bestSeller:"Más vendidos",
language:"Idioma",
darkMode:"Modo oscuro",
lightMode:"Modo claro",
menu:"Menú"
},

hero:{
badge:"Artesanía Marroquí Auténtica",
title:"Cerámica Marroquí Auténtica",
subtitle:"Productos Tradicionales Hechos a Mano",
description:"Descubre la mejor cerámica marroquí elaborada por artesanos expertos.",
shopNow:"Comprar ahora",
explore:"Explorar productos",
watch:"Descubrir más"
},

about:{
title:"Sobre nosotros",
subtitle:"Artesanía transmitida por generaciones",
description:"Ofrecemos auténtica cerámica marroquí hecha a mano preservando la tradición artesanal.",
mission:"Nuestra misión",
vision:"Nuestra visión",
quality:"Calidad",
history:"Nuestra historia",
experience:"Años de experiencia"
},

categories:{
title:"Categorías",
subtitle:"Elige tu categoría",
plates:"Platos",
tajine:"Tajines",
cups:"Tazas",
decor:"Decoración",
vases:"Jarrones",
bowls:"Cuencos",
pots:"Utensilios",
tea:"Juegos de té"
},

products:{
title:"Nuestros Productos",
subtitle:"La Mejor Colección",
price:"Precio",
discount:"Descuento",
new:"Nuevo",
available:"Disponible",
unavailable:"No disponible",
quantity:"Cantidad",
stock:"Existencias",
details:"Detalles",
description:"Descripción",
rating:"Valoración",
reviews:"Opiniones",
buyNow:"Comprar ahora",
addToCart:"Añadir al carrito",
addFavorite:"Añadir a favoritos",
removeFavorite:"Eliminar de favoritos",
share:"Compartir",
compare:"Comparar"
},

cart:{
title:"Carrito",
empty:"Tu carrito está vacío",
total:"Total",
subtotal:"Subtotal",
shipping:"Envío",
tax:"Impuestos",
discount:"Descuento",
checkout:"Finalizar compra",
clear:"Vaciar carrito",
continue:"Seguir comprando",
quantity:"Cantidad",
remove:"Eliminar",
increase:"Aumentar",
decrease:"Disminuir",
summary:"Resumen del pedido"
},

favorites:{
title:"Favoritos",
empty:"No hay productos favoritos",
add:"Añadir",
remove:"Eliminar",
view:"Ver"
},

search:{
placeholder:"Buscar productos...",
button:"Buscar",
notFound:"No se encontraron resultados"
},

order:{
title:"Finalizar pedido",
customer:"Información del cliente",
firstName:"Nombre completo",
phone:"Teléfono",
city:"Ciudad",
address:"Dirección",
notes:"Notas",
send:"Enviar pedido",
cancel:"Cancelar",
confirm:"Confirmar"
},

footer:{
about:"Sobre la tienda",
quickLinks:"Enlaces rápidos",
support:"Soporte",
contact:"Contáctanos",
rights:"Todos los derechos reservados",
newsletter:"Boletín",
email:"Correo electrónico",
subscribe:"Suscribirse"
},

toast:{
addedCart:"Producto añadido al carrito",
addedFavorite:"Producto añadido a favoritos",
removedFavorite:"Producto eliminado de favoritos",
removedCart:"Producto eliminado del carrito",
cartEmpty:"El carrito ha sido vaciado",
success:"Éxito",
error:"Ha ocurrido un error",
warning:"Advertencia",
info:"Información"
},

whatsapp:{
title:"Nuevo pedido",
customer:"Información del cliente",
products:"Productos",
total:"Total",
thanks:"Gracias por comprar con nosotros"
},
common:{
loading:"Cargando...",
success:"Éxito",
error:"Error",
warning:"Advertencia",
info:"Información",
yes:"Sí",
no:"No",
ok:"Aceptar",
cancel:"Cancelar",
close:"Cerrar",
save:"Guardar",
edit:"Editar",
delete:"Eliminar",
remove:"Quitar",
confirm:"Confirmar",
continue:"Continuar",
back:"Atrás",
next:"Siguiente",
previous:"Anterior",
search:"Buscar",
filter:"Filtrar",
sort:"Ordenar",
price:"Precio",
quantity:"Cantidad",
total:"Total",
free:"Gratis",
available:"Disponible",
unavailable:"No disponible",
empty:"Vacío",
loadingProducts:"Cargando productos...",
comingSoon:"Próximamente",
copyright:"Todos los derechos reservados"
},

buttons:{
shopNow:"Comprar ahora",
buyNow:"Comprar",
addToCart:"Añadir al carrito",
removeCart:"Quitar del carrito",
addFavorite:"Añadir a favoritos",
removeFavorite:"Eliminar de favoritos",
checkout:"Finalizar compra",
continueShopping:"Seguir comprando",
sendOrder:"Enviar pedido",
clearCart:"Vaciar carrito",
viewCart:"Ver carrito",
details:"Detalles",
readMore:"Leer más",
discover:"Descubrir",
subscribe:"Suscribirse",
contact:"Contáctanos",
login:"Iniciar sesión",
register:"Crear cuenta",
logout:"Cerrar sesión",
changeLanguage:"Cambiar idioma",
darkMode:"Modo oscuro",
lightMode:"Modo claro"
},
messages:{

productAdded:"Producto añadido al carrito.",
productRemoved:"Producto eliminado del carrito.",
favoriteAdded:"Producto añadido a favoritos.",
favoriteRemoved:"Producto eliminado de favoritos.",
cartCleared:"Carrito vaciado correctamente.",
cartEmpty:"Tu carrito está vacío.",
favoriteEmpty:"No hay productos favoritos.",
alreadyFavorite:"El producto ya está en favoritos.",
alreadyCart:"El producto ya está en el carrito.",
quantityUpdated:"Cantidad actualizada.",
orderSent:"Pedido enviado correctamente.",
orderFailed:"No se pudo enviar el pedido.",
searchEmpty:"Introduce una palabra para buscar.",
searchNoResults:"No se encontraron resultados.",
loading:"Cargando...",
saved:"Guardado correctamente.",
deleted:"Eliminado correctamente.",
updated:"Actualizado correctamente.",
networkError:"Error de conexión.",
serverError:"Error del servidor.",
unknownError:"Error inesperado.",
confirmDelete:"¿Eliminar este producto?",
confirmClearCart:"¿Vaciar el carrito?",
confirmCheckout:"¿Finalizar la compra?",
welcome:"Bienvenido.",
goodbye:"Gracias por visitarnos.",
languageChanged:"Idioma cambiado.",
themeChanged:"Tema cambiado.",
copied:"Copiado.",
requiredFields:"Completa todos los campos.",
invalidPhone:"Número de teléfono inválido.",
invalidEmail:"Correo electrónico inválido.",
successPayment:"Pago realizado correctamente.",
cancelPayment:"Pago cancelado.",
whatsappReady:"WhatsApp se abrirá para enviar el pedido."
},
validation:{

required:"Este campo es obligatorio.",
nameRequired:"Introduce tu nombre completo.",
phoneRequired:"Introduce tu número de teléfono.",
cityRequired:"Introduce tu ciudad.",
addressRequired:"Introduce tu dirección.",
emailRequired:"Introduce tu correo electrónico.",
invalidEmail:"Correo electrónico no válido.",
invalidPhone:"Número de teléfono no válido.",
minimumLength:"El texto es demasiado corto.",
maximumLength:"El texto es demasiado largo.",
invalidQuantity:"Cantidad no válida.",
selectProduct:"Selecciona un producto.",
agreeTerms:"Debes aceptar los términos.",
passwordShort:"La contraseña es demasiado corta.",
passwordMatch:"Las contraseñas no coinciden."

},
notifications:{

loginSuccess:"Inicio de sesión correcto.",
logoutSuccess:"Sesión cerrada.",
profileUpdated:"Perfil actualizado.",
passwordChanged:"Contraseña actualizada.",
itemSaved:"Elemento guardado.",
itemDeleted:"Elemento eliminado.",
connectionRestored:"Conexión restaurada.",
connectionLost:"Conexión a Internet perdida.",
copiedClipboard:"Copiado al portapapeles.",
downloadStarted:"Descarga iniciada.",
uploadCompleted:"Carga completada.",
themeSaved:"Tema guardado.",
languageSaved:"Idioma guardado.",
refreshCompleted:"Página actualizada.",
sessionExpired:"Sesión expirada.",
tryAgain:"Inténtalo de nuevo."

},
checkout:{

title:"Finalizar compra",
customerInformation:"Información del cliente",
shippingInformation:"Información de envío",
paymentInformation:"Información de pago",
orderSummary:"Resumen del pedido",

fullName:"Nombre completo",
phone:"Teléfono",
email:"Correo electrónico",
city:"Ciudad",
address:"Dirección",
postalCode:"Código postal",

notes:"Notas",
coupon:"Cupón",
applyCoupon:"Aplicar",

subtotal:"Subtotal",
shipping:"Envío",
discount:"Descuento",
tax:"Impuestos",
total:"Total",

placeOrder:"Confirmar pedido",
continueShopping:"Seguir comprando",
backCart:"Volver al carrito",

cashOnDelivery:"Pago contra entrega",
bankTransfer:"Transferencia bancaria",
creditCard:"Tarjeta bancaria",

freeShipping:"Envío gratuito",
estimatedDelivery:"Entrega estimada",
orderConfirmed:"Pedido confirmado"

},
payment:{

title:"Pago",
selectMethod:"Selecciona un método de pago",
cashOnDelivery:"Pago contra entrega",
creditCard:"Tarjeta bancaria",
bankTransfer:"Transferencia bancaria",

cardNumber:"Número de tarjeta",
cardHolder:"Titular de la tarjeta",
expiryDate:"Fecha de vencimiento",
cvv:"Código CVV",

paymentSuccess:"Pago realizado correctamente.",
paymentFailed:"Error en el pago.",
paymentCancelled:"Pago cancelado.",
processing:"Procesando el pago...",
securePayment:"Pago seguro",
invoice:"Factura",
receipt:"Recibo"

},
shipping:{

title:"Envío",
method:"Método de envío",
address:"Dirección de envío",
city:"Ciudad",
country:"País",
postalCode:"Código postal",

standard:"Envío estándar",
express:"Envío exprés",
free:"Envío gratuito",

cost:"Costo del envío",
estimatedTime:"Tiempo estimado",
tracking:"Número de seguimiento",

statusPending:"Pendiente",
statusPreparing:"Preparando pedido",
statusShipped:"Enviado",
statusTransit:"En camino",
statusDelivered:"Entregado",
statusCancelled:"Cancelado",

trackOrder:"Rastrear pedido",
deliveryDate:"Fecha estimada de entrega"

},
profile:{
title:"Perfil",
myAccount:"Mi cuenta",
personalInfo:"Información personal",
orders:"Mis pedidos",
favorites:"Favoritos",
addresses:"Direcciones",
settings:"Configuración",
logout:"Cerrar sesión"
},
catalog:{

title:"Catálogo",
featured:"Productos Destacados",
latest:"Nuevos Productos",
popular:"Más Vendidos",
recommended:"Recomendados",
allProducts:"Todos los Productos",
newArrivals:"Novedades",
limited:"Stock Limitado",
inStock:"Disponible",
outOfStock:"Agotado",
comingSoon:"Próximamente",
viewDetails:"Ver Detalles",
quickView:"Vista Rápida"

},

searchEngine:{

placeholder:"Buscar producto...",
search:"Buscar",
clear:"Limpiar",
results:"Resultados de búsqueda",
noResults:"No se encontraron resultados.",
searching:"Buscando...",
found:"Encontrado",
product:"Producto"

},

filters:{

title:"Filtros",
category:"Categoría",
price:"Precio",
rating:"Valoración",
availability:"Disponibilidad",
color:"Color",
material:"Material",
artisan:"Artesano",
sort:"Ordenar por",
reset:"Restablecer",
apply:"Aplicar",
lowestPrice:"Precio más bajo",
highestPrice:"Precio más alto",
newest:"Más recientes",
oldest:"Más antiguos",
bestRated:"Mejor valorados"

},

account:{

title:"Cuenta",
login:"Iniciar sesión",
register:"Crear cuenta",
logout:"Cerrar sesión",
profile:"Perfil",
myOrders:"Mis pedidos",
favorites:"Favoritos",
settings:"Configuración",
changePassword:"Cambiar contraseña",
deleteAccount:"Eliminar cuenta"

},

authentication:{

loginTitle:"Iniciar sesión",
registerTitle:"Crear cuenta",
email:"Correo electrónico",
password:"Contraseña",
confirmPassword:"Confirmar contraseña",
rememberMe:"Recordarme",
forgotPassword:"¿Olvidaste tu contraseña?",
loginSuccess:"Inicio de sesión correcto.",
registerSuccess:"Cuenta creada correctamente.",
logoutSuccess:"Sesión cerrada."

},

user:{

welcome:"Bienvenido",
guest:"Invitado",
member:"Miembro",
administrator:"Administrador",
verified:"Verificado",
notVerified:"No verificado"

},

dashboard:{

title:"Panel",
overview:"Resumen",
analytics:"Estadísticas",
sales:"Ventas",
orders:"Pedidos",
customers:"Clientes",
products:"Productos",
income:"Ingresos",
visitors:"Visitantes"

},

statistics:{

products:"Productos",
orders:"Pedidos",
customers:"Clientes",
sales:"Ventas",
revenue:"Ingresos",
profit:"Beneficio",
growth:"Crecimiento"

},

reviews:{

title:"Opiniones",
rating:"Valoración",
writeReview:"Escribir opinión",
editReview:"Editar",
deleteReview:"Eliminar",
noReviews:"Sin opiniones."

},

contact:{

title:"Contacto",
subtitle:"Nos encantaría saber de ti.",
fullName:"Nombre completo",
email:"Correo electrónico",
phone:"Teléfono",
subject:"Asunto",
message:"Mensaje",
send:"Enviar",
success:"Mensaje enviado."

},

newsletter:{

title:"Boletín",
subtitle:"Suscríbete para recibir ofertas.",
placeholder:"Tu correo electrónico",
subscribe:"Suscribirse",
unsubscribe:"Cancelar suscripción"

},

social:{

facebook:"Facebook",
instagram:"Instagram",
youtube:"YouTube",
tiktok:"TikTok",
x:"X",
whatsapp:"WhatsApp",
telegram:"Telegram",
linkedin:"LinkedIn",
followUs:"Síguenos"

},

},

de:{

meta:{
code:"de",
name:"Deutsch",
native:"Deutsch",
flag:"🇩🇪",
country:"Deutschland",
dir:"ltr",
font:"Poppins",
locale:"de-DE"
},

navbar:{
home:"Startseite",
about:"Über uns",
categories:"Kategorien",
products:"Produkte",
featured:"Empfohlene Produkte",
artisans:"Kunsthandwerker",
contact:"Kontakt",
cart:"Warenkorb",
favorites:"Favoriten",
search:"Suche",
login:"Anmelden",
register:"Registrieren",
logout:"Abmelden",
account:"Mein Konto",
offers:"Angebote",
newProducts:"Neuheiten",
bestSeller:"Bestseller",
language:"Sprache",
darkMode:"Dunkler Modus",
lightMode:"Heller Modus",
menu:"Menü"
},

hero:{
badge:"Authentisches Marokkanisches Kunsthandwerk",
title:"Authentische Marokkanische Keramik",
subtitle:"Traditionelle Handgefertigte Produkte",
description:"Entdecken Sie hochwertige marokkanische Keramik, handgefertigt von erfahrenen Kunsthandwerkern.",
shopNow:"Jetzt kaufen",
explore:"Produkte entdecken",
watch:"Mehr erfahren"
},

about:{
title:"Über uns",
subtitle:"Tradition seit Generationen",
description:"Wir bieten authentische handgefertigte marokkanische Keramik und bewahren das kulturelle Erbe.",
mission:"Unsere Mission",
vision:"Unsere Vision",
quality:"Qualität",
history:"Unsere Geschichte",
experience:"Jahre Erfahrung"
},

categories:{
title:"Kategorien",
subtitle:"Wählen Sie Ihre Kategorie",
plates:"Teller",
tajine:"Tajines",
cups:"Tassen",
decor:"Dekoration",
vases:"Vasen",
bowls:"Schalen",
pots:"Küchenutensilien",
tea:"Teesets"
},

products:{
title:"Unsere Produkte",
subtitle:"Beste Kollektion",
price:"Preis",
discount:"Rabatt",
new:"Neu",
available:"Verfügbar",
unavailable:"Nicht verfügbar",
quantity:"Menge",
stock:"Lagerbestand",
details:"Details",
description:"Beschreibung",
rating:"Bewertung",
reviews:"Bewertungen",
buyNow:"Jetzt kaufen",
addToCart:"In den Warenkorb",
addFavorite:"Zu Favoriten",
removeFavorite:"Aus Favoriten entfernen",
share:"Teilen",
compare:"Vergleichen"
},

cart:{
title:"Warenkorb",
empty:"Ihr Warenkorb ist leer",
total:"Gesamt",
subtotal:"Zwischensumme",
shipping:"Versand",
tax:"Steuer",
discount:"Rabatt",
checkout:"Bestellung abschließen",
clear:"Warenkorb leeren",
continue:"Weiter einkaufen",
quantity:"Menge",
remove:"Entfernen",
increase:"Erhöhen",
decrease:"Verringern",
summary:"Bestellübersicht"
},

favorites:{
title:"Favoriten",
empty:"Keine Favoriten vorhanden",
add:"Hinzufügen",
remove:"Entfernen",
view:"Anzeigen"
},

search:{
placeholder:"Produkte suchen...",
button:"Suchen",
notFound:"Keine Ergebnisse gefunden"
},

order:{
title:"Bestellung",
customer:"Kundendaten",
firstName:"Vollständiger Name",
phone:"Telefonnummer",
city:"Stadt",
address:"Adresse",
notes:"Notizen",
send:"Bestellung senden",
cancel:"Abbrechen",
confirm:"Bestätigen"
},

footer:{
about:"Über den Shop",
quickLinks:"Schnellzugriff",
support:"Support",
contact:"Kontakt",
rights:"Alle Rechte vorbehalten",
newsletter:"Newsletter",
email:"E-Mail-Adresse",
subscribe:"Abonnieren"
},

toast:{
addedCart:"Produkt wurde dem Warenkorb hinzugefügt",
addedFavorite:"Produkt wurde zu den Favoriten hinzugefügt",
removedFavorite:"Produkt wurde aus den Favoriten entfernt",
removedCart:"Produkt wurde aus dem Warenkorb entfernt",
cartEmpty:"Warenkorb wurde geleert",
success:"Erfolg",
error:"Ein Fehler ist aufgetreten",
warning:"Warnung",
info:"Information"
},

whatsapp:{
title:"Neue Bestellung",
customer:"Kundendaten",
products:"Produkte",
total:"Gesamt",
thanks:"Vielen Dank für Ihren Einkauf"
},
common:{
loading:"Wird geladen...",
success:"Erfolgreich",
error:"Fehler",
warning:"Warnung",
info:"Information",
yes:"Ja",
no:"Nein",
ok:"OK",
cancel:"Abbrechen",
close:"Schließen",
save:"Speichern",
edit:"Bearbeiten",
delete:"Löschen",
remove:"Entfernen",
confirm:"Bestätigen",
continue:"Weiter",
back:"Zurück",
next:"Weiter",
previous:"Zurück",
search:"Suchen",
filter:"Filtern",
sort:"Sortieren",
price:"Preis",
quantity:"Menge",
total:"Gesamt",
free:"Kostenlos",
available:"Verfügbar",
unavailable:"Nicht verfügbar",
empty:"Leer",
loadingProducts:"Produkte werden geladen...",
comingSoon:"Demnächst",
copyright:"Alle Rechte vorbehalten"
},

buttons:{
shopNow:"Jetzt kaufen",
buyNow:"Jetzt bestellen",
addToCart:"In den Warenkorb",
removeCart:"Aus dem Warenkorb",
addFavorite:"Zu Favoriten",
removeFavorite:"Aus Favoriten entfernen",
checkout:"Zur Kasse",
continueShopping:"Weiter einkaufen",
sendOrder:"Bestellung senden",
clearCart:"Warenkorb leeren",
viewCart:"Warenkorb ansehen",
details:"Details",
readMore:"Mehr erfahren",
discover:"Entdecken",
subscribe:"Abonnieren",
contact:"Kontakt",
login:"Anmelden",
register:"Registrieren",
logout:"Abmelden",
changeLanguage:"Sprache ändern",
darkMode:"Dunkler Modus",
lightMode:"Heller Modus"
},
messages:{

productAdded:"Produkt wurde dem Warenkorb hinzugefügt.",
productRemoved:"Produkt wurde entfernt.",
favoriteAdded:"Produkt zu Favoriten hinzugefügt.",
favoriteRemoved:"Produkt aus Favoriten entfernt.",
cartCleared:"Warenkorb geleert.",
cartEmpty:"Ihr Warenkorb ist leer.",
favoriteEmpty:"Keine Favoriten vorhanden.",
alreadyFavorite:"Produkt bereits in Favoriten.",
alreadyCart:"Produkt bereits im Warenkorb.",
quantityUpdated:"Menge aktualisiert.",
orderSent:"Bestellung erfolgreich gesendet.",
orderFailed:"Bestellung konnte nicht gesendet werden.",
searchEmpty:"Bitte Suchbegriff eingeben.",
searchNoResults:"Keine Ergebnisse gefunden.",
loading:"Wird geladen...",
saved:"Erfolgreich gespeichert.",
deleted:"Erfolgreich gelöscht.",
updated:"Erfolgreich aktualisiert.",
networkError:"Netzwerkfehler.",
serverError:"Serverfehler.",
unknownError:"Unbekannter Fehler.",
confirmDelete:"Produkt löschen?",
confirmClearCart:"Warenkorb leeren?",
confirmCheckout:"Bestellung abschließen?",
welcome:"Willkommen.",
goodbye:"Danke für Ihren Besuch.",
languageChanged:"Sprache geändert.",
themeChanged:"Design geändert.",
copied:"Kopiert.",
requiredFields:"Bitte alle Felder ausfüllen.",
invalidPhone:"Ungültige Telefonnummer.",
invalidEmail:"Ungültige E-Mail-Adresse.",
successPayment:"Zahlung erfolgreich.",
cancelPayment:"Zahlung abgebrochen.",
whatsappReady:"WhatsApp wird geöffnet, um die Bestellung zu senden."
},

validation:{

required:"Dieses Feld ist erforderlich.",
nameRequired:"Bitte vollständigen Namen eingeben.",
phoneRequired:"Bitte Telefonnummer eingeben.",
cityRequired:"Bitte Stadt eingeben.",
addressRequired:"Bitte Adresse eingeben.",
emailRequired:"Bitte E-Mail-Adresse eingeben.",
invalidEmail:"Ungültige E-Mail-Adresse.",
invalidPhone:"Ungültige Telefonnummer.",
minimumLength:"Der Text ist zu kurz.",
maximumLength:"Der Text ist zu lang.",
invalidQuantity:"Ungültige Menge.",
selectProduct:"Bitte wählen Sie ein Produkt aus.",
agreeTerms:"Sie müssen den Bedingungen zustimmen.",
passwordShort:"Das Passwort ist zu kurz.",
passwordMatch:"Die Passwörter stimmen nicht überein."

},

notifications:{

loginSuccess:"Anmeldung erfolgreich.",
logoutSuccess:"Erfolgreich abgemeldet.",
profileUpdated:"Profil aktualisiert.",
passwordChanged:"Passwort geändert.",
itemSaved:"Element gespeichert.",
itemDeleted:"Element gelöscht.",
connectionRestored:"Verbindung wiederhergestellt.",
connectionLost:"Internetverbindung verloren.",
copiedClipboard:"In Zwischenablage kopiert.",
downloadStarted:"Download gestartet.",
uploadCompleted:"Upload abgeschlossen.",
themeSaved:"Design gespeichert.",
languageSaved:"Sprache gespeichert.",
refreshCompleted:"Seite aktualisiert.",
sessionExpired:"Sitzung abgelaufen.",
tryAgain:"Bitte erneut versuchen."

},
checkout:{

title:"Kasse",
customerInformation:"Kundendaten",
shippingInformation:"Versandinformationen",
paymentInformation:"Zahlungsinformationen",
orderSummary:"Bestellübersicht",

fullName:"Vollständiger Name",
phone:"Telefonnummer",
email:"E-Mail-Adresse",
city:"Stadt",
address:"Adresse",
postalCode:"Postleitzahl",

notes:"Notizen",
coupon:"Gutscheincode",
applyCoupon:"Einlösen",

subtotal:"Zwischensumme",
shipping:"Versand",
discount:"Rabatt",
tax:"Steuer",
total:"Gesamt",

placeOrder:"Bestellung abschließen",
continueShopping:"Weiter einkaufen",
backCart:"Zurück zum Warenkorb",

cashOnDelivery:"Nachnahme",
bankTransfer:"Banküberweisung",
creditCard:"Kreditkarte",

freeShipping:"Kostenloser Versand",
estimatedDelivery:"Voraussichtliche Lieferung",
orderConfirmed:"Bestellung bestätigt"

},
payment:{

title:"Zahlung",
selectMethod:"Zahlungsmethode auswählen",
cashOnDelivery:"Nachnahme",
creditCard:"Kreditkarte",
bankTransfer:"Banküberweisung",

cardNumber:"Kartennummer",
cardHolder:"Karteninhaber",
expiryDate:"Ablaufdatum",
cvv:"CVV-Code",

paymentSuccess:"Zahlung erfolgreich.",
paymentFailed:"Zahlung fehlgeschlagen.",
paymentCancelled:"Zahlung abgebrochen.",
processing:"Zahlung wird verarbeitet...",
securePayment:"Sichere Zahlung",
invoice:"Rechnung",
receipt:"Beleg"

},
shipping:{

title:"Versand",
method:"Versandart",
address:"Lieferadresse",
city:"Stadt",
country:"Land",
postalCode:"Postleitzahl",

standard:"Standardversand",
express:"Expressversand",
free:"Kostenloser Versand",

cost:"Versandkosten",
estimatedTime:"Voraussichtliche Lieferzeit",
tracking:"Sendungsnummer",

statusPending:"Ausstehend",
statusPreparing:"Bestellung wird vorbereitet",
statusShipped:"Versandt",
statusTransit:"Unterwegs",
statusDelivered:"Zugestellt",
statusCancelled:"Storniert",

trackOrder:"Bestellung verfolgen",
deliveryDate:"Voraussichtliches Lieferdatum"

},

profile:{
title:"Profil",
myAccount:"Mein Konto",
personalInfo:"Persönliche Daten",
orders:"Meine Bestellungen",
favorites:"Favoriten",
addresses:"Adressen",
settings:"Einstellungen",
logout:"Abmelden"
},
catalog:{

title:"Produktkatalog",
featured:"Empfohlene Produkte",
latest:"Neueste Produkte",
popular:"Bestseller",
recommended:"Empfohlen",
allProducts:"Alle Produkte",
newArrivals:"Neu eingetroffen",
limited:"Begrenzter Vorrat",
inStock:"Verfügbar",
outOfStock:"Nicht verfügbar",
comingSoon:"Demnächst",
viewDetails:"Details anzeigen",
quickView:"Schnellansicht"

},

searchEngine:{

placeholder:"Produkt suchen...",
search:"Suchen",
clear:"Löschen",
results:"Suchergebnisse",
noResults:"Keine Ergebnisse gefunden.",
searching:"Suche...",
found:"Gefunden",
product:"Produkt"

},

filters:{

title:"Filter",
category:"Kategorie",
price:"Preis",
rating:"Bewertung",
availability:"Verfügbarkeit",
color:"Farbe",
material:"Material",
artisan:"Handwerker",
sort:"Sortieren nach",
reset:"Zurücksetzen",
apply:"Anwenden",
lowestPrice:"Niedrigster Preis",
highestPrice:"Höchster Preis",
newest:"Neueste",
oldest:"Älteste",
bestRated:"Bestbewertet"

},

account:{

title:"Konto",
login:"Anmelden",
register:"Registrieren",
logout:"Abmelden",
profile:"Profil",
myOrders:"Meine Bestellungen",
favorites:"Favoriten",
settings:"Einstellungen",
changePassword:"Passwort ändern",
deleteAccount:"Konto löschen"

},

authentication:{

loginTitle:"Anmelden",
registerTitle:"Registrieren",
email:"E-Mail",
password:"Passwort",
confirmPassword:"Passwort bestätigen",
rememberMe:"Angemeldet bleiben",
forgotPassword:"Passwort vergessen?",
loginSuccess:"Anmeldung erfolgreich.",
registerSuccess:"Konto erfolgreich erstellt.",
logoutSuccess:"Erfolgreich abgemeldet."

},

user:{

welcome:"Willkommen",
guest:"Gast",
member:"Mitglied",
administrator:"Administrator",
verified:"Verifiziert",
notVerified:"Nicht verifiziert"

},

dashboard:{

title:"Dashboard",
overview:"Übersicht",
analytics:"Statistik",
sales:"Verkäufe",
orders:"Bestellungen",
customers:"Kunden",
products:"Produkte",
income:"Einnahmen",
visitors:"Besucher"

},

statistics:{

products:"Produkte",
orders:"Bestellungen",
customers:"Kunden",
sales:"Verkäufe",
revenue:"Umsatz",
profit:"Gewinn",
growth:"Wachstum"

},

reviews:{

title:"Kundenbewertungen",
rating:"Bewertung",
writeReview:"Bewertung schreiben",
editReview:"Bearbeiten",
deleteReview:"Löschen",
noReviews:"Keine Bewertungen."

},

contact:{

title:"Kontakt",
subtitle:"Wir freuen uns auf Ihre Nachricht.",
fullName:"Vollständiger Name",
email:"E-Mail",
phone:"Telefon",
subject:"Betreff",
message:"Nachricht",
send:"Senden",
success:"Nachricht erfolgreich gesendet."

},

newsletter:{

title:"Newsletter",
subtitle:"Abonnieren Sie unsere Angebote.",
placeholder:"Ihre E-Mail",
subscribe:"Abonnieren",
unsubscribe:"Abmelden"

},

social:{

facebook:"Facebook",
instagram:"Instagram",
youtube:"YouTube",
tiktok:"TikTok",
x:"X",
whatsapp:"WhatsApp",
telegram:"Telegram",
linkedin:"LinkedIn",
followUs:"Folgen Sie uns"

},
},

};
"use strict";

/*==========================================================
                أصالة الفخار المغربي
                LANG.JS
                Version 1.0.0
==========================================================*/

/*==========================================================
                LANGUAGE MANAGER
==========================================================*/

const Language={

    storageKey:"asalat_language",

    defaultLanguage:"ar",

    current:"ar",

    initialized:false

};

/*==========================================================
                LANGUAGE STATE
==========================================================*/

const LanguageState={

    direction:"rtl",

    translatedElements:0,

    available:Object.keys(LANG)

};

/*==========================================================
                HELPERS
==========================================================*/

const LanguageHelpers={

    get(selector){

        return document.querySelector(selector);

    },

    getAll(selector){

        return document.querySelectorAll(selector);

    },

    exists(language){

        return LanguageState.available.includes(

            language

        );

    },

    isRTL(language){

        return language==="ar";

    },

    getValue(object,path){

        return path.split(".").reduce(

            (result,key)=>{

                return result?.[key];

            },

            object

        );

    }

};

/*==========================================================
                STORAGE
==========================================================*/

function saveLanguage(language){

    localStorage.setItem(

        Language.storageKey,

        language

    );

}

function loadLanguage(){

    const saved=localStorage.getItem(

        Language.storageKey

    );

    if(

        saved &&

        LanguageHelpers.exists(saved)

    ){

        Language.current=saved;

    }else{

        Language.current=

            Language.defaultLanguage;

    }

}

/*==========================================================
                INITIALIZATION
==========================================================*/

function initializeLanguage(){

    if(Language.initialized){

        return;

    }

    Language.initialized=true;

    loadLanguage();

    console.log(

        "Language Initialized"

    );

}

/*==========================================================
                PLACEHOLDERS
==========================================================*/

function setLanguage(){}

function translatePage(){}

function updateDirection(){}

function updateLanguageButtons(){}

/*==========================================================
                DOM READY
==========================================================*/

document.addEventListener(

    "DOMContentLoaded",

    initializeLanguage

);
/*==========================================================
                SET LANGUAGE
==========================================================*/

function setLanguage(language){

    if(!LanguageHelpers.exists(language)){

        language=Language.defaultLanguage;

    }

    Language.current=language;

    saveLanguage(language);

    updateDirection();

    translatePage();

    updateLanguageButtons();

    document.dispatchEvent(

        new CustomEvent(

            "languageChanged",

            {

                detail:{

                    language

                }

            }

        )

    );

}

/*==========================================================
                UPDATE DIRECTION
==========================================================*/

function updateDirection(){

    const html=document.documentElement;

    const rtl=LanguageHelpers.isRTL(

        Language.current

    );

    LanguageState.direction=

        rtl ? "rtl" : "ltr";

    html.lang=Language.current;

    html.dir=LanguageState.direction;

    document.body.classList.toggle(

        "rtl",

        rtl

    );

    document.body.classList.toggle(

        "ltr",

        !rtl

    );

}

/*==========================================================
                GET CURRENT LANGUAGE
==========================================================*/

function getCurrentLanguage(){

    return Language.current;

}

/*==========================================================
                CHANGE LANGUAGE
==========================================================*/

function changeLanguage(language){

    if(language===Language.current){

        return;

    }

    setLanguage(language);

}

/*==========================================================
                NEXT LANGUAGE
==========================================================*/

function nextLanguage(){

    const list=LanguageState.available;

    const current=list.indexOf(

        Language.current

    );

    const next=(current+1)%list.length;

    setLanguage(list[next]);

}

/*==========================================================
                PREVIOUS LANGUAGE
==========================================================*/

function previousLanguage(){

    const list=LanguageState.available;

    const current=list.indexOf(

        Language.current

    );

    const previous=

        (current-1+list.length)%list.length;

    setLanguage(list[previous]);

}

/*==========================================================
                LANGUAGE BUTTONS
==========================================================*/

function updateLanguageButtons(){

    document.querySelectorAll(

        "[data-language]"

    ).forEach(button=>{

        button.classList.toggle(

            "active",

            button.dataset.language===

            Language.current

        );

    });

}

/*==========================================================
                INITIAL DIRECTION
==========================================================*/

document.addEventListener(

    "DOMContentLoaded",

    ()=>{

        updateDirection();

    }

);
/*==========================================================
                TRANSLATE PAGE
==========================================================*/

function translatePage(){

    LanguageState.translatedElements=0;

    translateText();

}

/*==========================================================
                TRANSLATE TEXT
==========================================================*/

function translateText(){

    document.querySelectorAll(

        "[data-i18n]"

    ).forEach(element=>{

        const key=element.dataset.i18n;

        const value=getTranslation(key);

        if(value===null){

            return;

        }

        element.textContent=value;

        LanguageState.translatedElements++;

    });

}

/*==========================================================
                GET TRANSLATION
==========================================================*/

function getTranslation(path){

    const language=LANG[Language.current];

    if(!language){

        return null;

    }

    const value=LanguageHelpers.getValue(

        language,

        path

    );

    if(

        value===undefined ||

        value===null

    ){

        console.warn(

            `Missing translation: ${path}`

        );

        return null;

    }

    return value;

}

/*==========================================================
                TRANSLATE ELEMENT
==========================================================*/

function translateElement(element){

    if(!element){

        return;

    }

    const key=element.dataset.i18n;

    if(!key){

        return;

    }

    const value=getTranslation(key);

    if(value!==null){

        element.textContent=value;

    }

}

/*==========================================================
                TRANSLATE CONTAINER
==========================================================*/

function translateContainer(container){

    if(!container){

        return;

    }

    container.querySelectorAll(

        "[data-i18n]"

    ).forEach(element=>{

        translateElement(element);

    });

}

/*==========================================================
                HAS TRANSLATION
==========================================================*/

function hasTranslation(path){

    return getTranslation(path)!==null;

}

/*==========================================================
                CURRENT DICTIONARY
==========================================================*/

function getCurrentDictionary(){

    return LANG[Language.current];

}

/*==========================================================
                TRANSLATED COUNT
==========================================================*/

function getTranslatedElements(){

    return LanguageState.translatedElements;

}
/*==========================================================
                TRANSLATE ATTRIBUTES
==========================================================*/

function translateAttributes(){

    translatePlaceholders();

    translateTitles();

    translateAltTexts();

    translateAriaLabels();

    translateValues();

}

/*==========================================================
                PLACEHOLDERS
==========================================================*/

function translatePlaceholders(){

    document.querySelectorAll(

        "[data-i18n-placeholder]"

    ).forEach(element=>{

        const key=element.dataset.i18nPlaceholder;

        const value=getTranslation(key);

        if(value!==null){

            element.placeholder=value;

        }

    });

}

/*==========================================================
                TITLES
==========================================================*/

function translateTitles(){

    document.querySelectorAll(

        "[data-i18n-title]"

    ).forEach(element=>{

        const key=element.dataset.i18nTitle;

        const value=getTranslation(key);

        if(value!==null){

            element.title=value;

        }

    });

}

/*==========================================================
                ALT TEXT
==========================================================*/

function translateAltTexts(){

    document.querySelectorAll(

        "[data-i18n-alt]"

    ).forEach(element=>{

        const key=element.dataset.i18nAlt;

        const value=getTranslation(key);

        if(value!==null){

            element.alt=value;

        }

    });

}

/*==========================================================
                ARIA LABEL
==========================================================*/

function translateAriaLabels(){

    document.querySelectorAll(

        "[data-i18n-aria]"

    ).forEach(element=>{

        const key=element.dataset.i18nAria;

        const value=getTranslation(key);

        if(value!==null){

            element.setAttribute(

                "aria-label",

                value

            );

        }

    });

}

/*==========================================================
                VALUE
==========================================================*/

function translateValues(){

    document.querySelectorAll(

        "[data-i18n-value]"

    ).forEach(element=>{

        const key=element.dataset.i18nValue;

        const value=getTranslation(key);

        if(value!==null){

            element.value=value;

        }

    });

}

/*==========================================================
                SINGLE ATTRIBUTE
==========================================================*/

function translateAttribute(

    element,

    attribute,

    key

){

    if(!element){

        return;

    }

    const value=getTranslation(key);

    if(value===null){

        return;

    }

    element.setAttribute(

        attribute,

        value

    );

}

/*==========================================================
                REFRESH ATTRIBUTES
==========================================================*/

function refreshTranslatedAttributes(){

    translateAttributes();

}
/*==========================================================
                LANGUAGE SWITCHER
==========================================================*/

function initializeLanguageSwitcher(){

    document.querySelectorAll(

        "[data-language]"

    ).forEach(button=>{

        button.addEventListener(

            "click",

            handleLanguageClick

        );

    });

}

/*==========================================================
                HANDLE LANGUAGE CLICK
==========================================================*/

function handleLanguageClick(event){

    const language=

        event.currentTarget.dataset.language;

    if(!language){

        return;

    }

    changeLanguage(language);

}

/*==========================================================
                LANGUAGE SELECT
==========================================================*/

function initializeLanguageSelect(){

    const select=document.querySelector(

        "#languageSelect"

    );

    if(!select){

        return;

    }

    select.value=Language.current;

    select.addEventListener(

        "change",

        event=>{

            changeLanguage(

                event.target.value

            );

        }

    );

}

/*==========================================================
                UPDATE LANGUAGE SELECT
==========================================================*/

function updateLanguageSelect(){

    const select=document.querySelector(

        "#languageSelect"

    );

    if(!select){

        return;

    }

    select.value=Language.current;

}

/*==========================================================
                ACTIVE LANGUAGE
==========================================================*/

function updateLanguageButtons(){

    document.querySelectorAll(

        "[data-language]"

    ).forEach(button=>{

        const active=

            button.dataset.language===

            Language.current;

        button.classList.toggle(

            "active",

            active

        );

        button.setAttribute(

            "aria-pressed",

            active

        );

    });

    updateLanguageSelect();

}

/*==========================================================
                LANGUAGE NAME
==========================================================*/

function getLanguageName(language){

    const names={

        ar:"العربية",

        en:"English",

        fr:"Français",

        es:"Español",

        de:"Deutsch"

    };

    return names[language] || language;

}

/*==========================================================
                AVAILABLE LANGUAGES
==========================================================*/

function getAvailableLanguages(){

    return[

        ...LanguageState.available

    ];

}

/*==========================================================
                LANGUAGE CHANGED EVENT
==========================================================*/

document.addEventListener(

    "languageChanged",

    ()=>{

        updateLanguageButtons();

    }

);

/*==========================================================
                INITIALIZE
==========================================================*/

document.addEventListener(

    "DOMContentLoaded",

    ()=>{

        initializeLanguageSwitcher();

        initializeLanguageSelect();

    }

);
/*==========================================================
                DYNAMIC TRANSLATION
==========================================================*/

function refreshDynamicTranslations(){

    translatePage();

    refreshProductsTranslation();

    refreshCartTranslation();

    refreshFavoritesTranslation();

    refreshModalTranslation();

}

/*==========================================================
                PRODUCTS
==========================================================*/

function refreshProductsTranslation(){

    if(

        typeof renderProducts==="function"

    ){

        renderProducts();

    }

}

/*==========================================================
                CART
==========================================================*/

function refreshCartTranslation(){

    if(

        typeof renderMiniCart==="function"

    ){

        renderMiniCart();

    }

    if(

        typeof refreshCartDisplay==="function"

    ){

        refreshCartDisplay();

    }

}

/*==========================================================
                FAVORITES
==========================================================*/

function refreshFavoritesTranslation(){

    if(

        typeof renderFavorites==="function"

    ){

        renderFavorites();

    }

}

/*==========================================================
                MODALS
==========================================================*/

function refreshModalTranslation(){

    document.querySelectorAll(

        ".modal"

    ).forEach(modal=>{

        translateContainer(modal);

    });

}

/*==========================================================
                PAGE SECTIONS
==========================================================*/

function refreshSectionsTranslation(){

    document.querySelectorAll(

        "section"

    ).forEach(section=>{

        translateContainer(section);

    });

}

/*==========================================================
                FORM ELEMENTS
==========================================================*/

function refreshFormsTranslation(){

    document.querySelectorAll(

        "form"

    ).forEach(form=>{

        translateContainer(form);

    });

}

/*==========================================================
                COMPLETE REFRESH
==========================================================*/

function refreshLanguage(){

    translatePage();

    refreshSectionsTranslation();

    refreshFormsTranslation();

    refreshDynamicTranslations();

}

/*==========================================================
                LANGUAGE EVENT
==========================================================*/

document.addEventListener(

    "languageChanged",

    ()=>{

        refreshLanguage();

    }

);
/*==========================================================
                MUTATION OBSERVER
==========================================================*/

let languageObserver=null;

function initializeLanguageObserver(){

    if(languageObserver){

        return;

    }

    languageObserver=new MutationObserver(

        handleMutations

    );

    languageObserver.observe(

        document.body,

        {

            childList:true,

            subtree:true

        }

    );

}

/*==========================================================
                HANDLE MUTATIONS
==========================================================*/

function handleMutations(mutations){

    mutations.forEach(mutation=>{

        mutation.addedNodes.forEach(node=>{

            if(node.nodeType!==1){

                return;

            }

            translateNode(node);

        });

    });

}

/*==========================================================
                TRANSLATE NODE
==========================================================*/

function translateNode(node){

    if(node.hasAttribute?.("data-i18n")){

        translateElement(node);

    }

    if(node.querySelectorAll){

        node.querySelectorAll(

            "[data-i18n]"

        ).forEach(element=>{

            translateElement(element);

        });

    }

    translateNodeAttributes(node);

}

/*==========================================================
                NODE ATTRIBUTES
==========================================================*/

function translateNodeAttributes(node){

    if(!node.querySelectorAll){

        return;

    }

    translateAttributeGroup(

        node,

        "data-i18n-placeholder",

        "placeholder"

    );

    translateAttributeGroup(

        node,

        "data-i18n-title",

        "title"

    );

    translateAttributeGroup(

        node,

        "data-i18n-alt",

        "alt"

    );

    translateAttributeGroup(

        node,

        "data-i18n-aria",

        "aria-label"

    );

    translateAttributeGroup(

        node,

        "data-i18n-value",

        "value"

    );

}

/*==========================================================
                ATTRIBUTE GROUP
==========================================================*/

function translateAttributeGroup(

    container,

    dataAttribute,

    attribute

){

    container.querySelectorAll(

        `[${dataAttribute}]`

    ).forEach(element=>{

        const key=

            element.getAttribute(dataAttribute);

        const value=getTranslation(key);

        if(value===null){

            return;

        }

        if(attribute==="value"){

            element.value=value;

        }else{

            element.setAttribute(

                attribute,

                value

            );

        }

    });

}

/*==========================================================
                DISCONNECT OBSERVER
==========================================================*/

function stopLanguageObserver(){

    if(!languageObserver){

        return;

    }

    languageObserver.disconnect();

}

/*==========================================================
                RESTART OBSERVER
==========================================================*/

function restartLanguageObserver(){

    stopLanguageObserver();

    initializeLanguageObserver();

}

/*==========================================================
                INITIALIZE OBSERVER
==========================================================*/

document.addEventListener(

    "DOMContentLoaded",

    initializeLanguageObserver

);
/*==========================================================
                ERROR HANDLING
==========================================================*/

window.addEventListener(

    "error",

    event=>{

        console.error(

            "[Language Error]",

            event.message

        );

    }

);

/*==========================================================
                VALIDATE LANG
==========================================================*/

function validateLanguages(){

    if(

        typeof LANG!=="object" ||

        !LANG

    ){

        throw new Error(

            "LANG object not found."

        );

    }

    LanguageState.available=

        Object.keys(LANG);

}

validateLanguages();

/*==========================================================
                INITIAL LANGUAGE
==========================================================*/

window.addEventListener(

    "load",

    ()=>{

        setLanguage(Language.current);

        console.log(

            "Language Ready"

        );

    }

);

/*==========================================================
                GLOBAL API
==========================================================*/

window.LANG=LANG;

window.Language=Language;

window.LanguageState=LanguageState;

window.setLanguage=setLanguage;

window.changeLanguage=changeLanguage;

window.getCurrentLanguage=getCurrentLanguage;

window.getAvailableLanguages=

    getAvailableLanguages;

window.getLanguageName=

    getLanguageName;

window.translatePage=

    translatePage;

window.translateElement=

    translateElement;

window.translateContainer=

    translateContainer;

window.translateAttributes=

    translateAttributes;

window.refreshLanguage=

    refreshLanguage;

window.refreshDynamicTranslations=

    refreshDynamicTranslations;

window.getTranslation=

    getTranslation;

/*==========================================================
                VERSION
==========================================================*/

console.group(

    "%cLanguage System",

    "color:#9b6a43;font-size:15px;font-weight:bold"

);

console.log(

    "Version :",

    "1.0.0"

);

console.log(

    "Current :",

    Language.current

);

console.log(

    "Available :",

    LanguageState.available.join(", ")

);

console.groupEnd();

/*==========================================================
                FREEZE CONFIG
==========================================================*/

Object.freeze(Language);

/*==========================================================
                END OF LANG.JS
==========================================================*/