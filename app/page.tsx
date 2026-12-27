"use client";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import {
  Box,
  Container,
  Group,
  Text,
  Title,
  Stack,
  SimpleGrid,
  Divider,
  TextInput,
  Textarea,
  ActionIcon,
  Loader,
  Center,
  Alert,
  Grid,
  Button,
  UnstyledButton,
  Paper,
  Menu,
  Pagination,
  useMantineColorScheme,
} from "@mantine/core";
import {
  IconSearch,
  IconSun,
  IconMoon,
  IconChevronLeft,
  IconChevronRight,
  IconChevronDown,
  IconLanguage,
  IconClock,
  IconLink,
  IconCheck,
  IconExternalLink,
  IconCalendar,
  IconMenu2,
  IconHome,
  IconFlag,
  IconMap2,
  IconWorld,
  IconBuildingBank,
  IconMovie,
  IconBallFootball,
  IconChartBar,
  IconAlertTriangle,
  IconCpu,
  IconLeaf,
  IconStar,
  IconArrowRight,
  IconSend,
  IconX,
  IconMessageCircle,
  IconHeart,
  IconEye,
  IconMapPin,
  IconPlayerPlay,
  IconCloud,
  IconWind,
  IconDroplet,
} from "@tabler/icons-react";
import { FaWhatsapp, FaYoutube, FaBloggerB, FaFacebookF, FaTelegramPlane } from "react-icons/fa";
import { RiTwitterXLine, RiSlideshow3Fill } from "react-icons/ri";
import { FaSquareFacebook, FaSquareWhatsapp } from "react-icons/fa6";
import { BsPinterest, BsSubstack } from "react-icons/bs";
import { SiRumble } from "react-icons/si";
import { FaMedium } from "react-icons/fa";
import { createClient } from "@base44/sdk";

// ─── Base44 sources ─────────────────────────────────────────────────────────
const BASE44_SOURCES = [
  { appId: "6ac73942c980e55d9137380b", entity: "News", label: "Source 1" },
  { appId: "6ac47ab69017eaaaca59d2b6", entity: "NewsArticle", label: "Source 2" },
  { appId: "6ac74166b60dfff87e4daa42", entity: "News", label: "Source 3" },
  { appId: "6ac739626c09d4a58a836242", entity: "News", label: "Source 4" },
  { appId: "6ac886b5654b5b3de6285403", entity: "News", label: "Source 5" },
  { appId: "6ac8879bc192246ca1e81374", entity: "News", label: "Source 6" },
  { appId: "6ac88f5d592444cfa59f9489", entity: "News", label: "Source 7" },
  { appId: "6ac9d498df194de5527bec19", entity: "News", label: "Source 8" },
  { appId: "6aa8e8cfd6878fb3c6c66a6d", entity: "News", label: "Source 9" },
  { appId: "6ac9d305c9956c412b63d620", entity: "Article", label: "Source 10" },
  { appId: "6ab4c278a87c64b26180c135", entity: "News", label: "Source 11" },
  { appId: "6a9fc3ec7fb02e0fe4f0af78", entity: "News", label: "Source 12" },
  { appId: "6ab4c3844cd0d31fd45fd867", entity: "News", label: "Source 13" },
  { appId: "6aa8edc0e27445204a122451", entity: "News", label: "Source 14" },
  { appId: "6ad5a10119c682645e9cf5dd", entity: "News", label: "Source 15" },
  { appId: "6ad5a094c13f37fe65e17d12", entity: "NewsArticle", label: "Source 16" },
  { appId: "6adadbbcd1a9f75d48aa7328", entity: "News", label: "Source 17" },
];

const PERSONAL_ACCESS_TOKEN = "YOUR_PERSONAL_ACCESS_TOKEN";
const SHARED_APP_ID = "YOUR_SHARED_APP_ID";
const SHARED_READY = SHARED_APP_ID !== "YOUR_SHARED_APP_ID";
const POLL_MS = 20000;

const COMMENTS_SOURCE = { appId: SHARED_APP_ID, entity: "Comment" };
const COMMENTS_REMOTE = SHARED_READY;
const COMMENTS_LS_KEY = "fastzlive_comments_v1";
const COMMENT_NAME_KEY = "fastzlive_comment_name";

const LIKES_SOURCE = { appId: SHARED_APP_ID, entity: "Like" };
const LIKES_REMOTE = SHARED_READY;
const LIKES_LS_KEY = "fastzlive_likes_v1";
const VOTER_ID_KEY = "fastzlive_voter_id";

const BRAND_NAME = "Fastzlive";
const ACCENT = "#e30613";
const BLUE = "#1d5bd8";
const NAVY = "#0b1220";
const HEAD_FONT = "'Hind', 'Noto Sans Devanagari', system-ui, sans-serif";
const BODY_FONT = "'Inter', 'Noto Sans Devanagari', system-ui, -apple-system, sans-serif";
const HERO_COUNT = 11;
const ITEMS_PER_PAGE = 12;

const NAV_ITEMS = [
  { key: "all", Icon: IconHome, en: "Home", hi: "होम" },
  { key: "india", Icon: IconFlag, en: "India", hi: "देश", caret: true },
  { key: "state", Icon: IconMap2, en: "States", hi: "राज्य", caret: true },
  { key: "world", Icon: IconWorld, en: "World", hi: "दुनिया", caret: true },
  { key: "politics", Icon: IconBuildingBank, en: "Politics", hi: "राजनीति", caret: true },
  { key: "entertainment", Icon: IconMovie, en: "Entertainment", hi: "मनोरंजन", caret: true },
  { key: "sports", Icon: IconBallFootball, en: "Sports", hi: "खेल", caret: true },
  { key: "business", Icon: IconChartBar, en: "Business", hi: "बिजनेस", caret: true },
  { key: "crime", Icon: IconAlertTriangle, en: "Crime", hi: "क्राइम" },
  { key: "technology", Icon: IconCpu, en: "Technology", hi: "टेक्नोलॉजी", caret: true },
  { key: "lifestyle", Icon: IconLeaf, en: "Lifestyle", hi: "जीवनशैली" },
];

const EXTRA_CATS = [
  { key: "education", en: "Education", hi: "शिक्षा" },
  { key: "health", en: "Health", hi: "स्वास्थ्य" },
];

const CAT_LABELS: Record<string, { en: string; hi: string }> = {
  india: { en: "India", hi: "देश" },
  state: { en: "State", hi: "राज्य" },
  world: { en: "World", hi: "दुनिया" },
  politics: { en: "Politics", hi: "राजनीति" },
  business: { en: "Business", hi: "बिजनेस" },
  technology: { en: "Technology", hi: "टेक्नोलॉजी" },
  sports: { en: "Sports", hi: "खेल" },
  entertainment: { en: "Entertainment", hi: "मनोरंजन" },
  education: { en: "Education", hi: "शिक्षा" },
  health: { en: "Health", hi: "स्वास्थ्य" },
  crime: { en: "Crime", hi: "क्राइम" },
  lifestyle: { en: "Lifestyle", hi: "जीवनशैली" },
};

const LANGUAGES = [
  { code: "en", label: "English", native: "English" },
  { code: "hi", label: "Hindi", native: "हिन्दी" },
  { code: "bn", label: "Bengali", native: "বাংলা" },
  { code: "ta", label: "Tamil", native: "தமிழ்" },
  { code: "te", label: "Telugu", native: "తెలుగు" },
  { code: "mr", label: "Marathi", native: "मराठी" },
  { code: "gu", label: "Gujarati", native: "ગુજરાતી" },
  { code: "kn", label: "Kannada", native: "ಕನ್ನಡ" },
  { code: "ml", label: "Malayalam", native: "മലയാളം" },
  { code: "pa", label: "Punjabi", native: "ਪੰਜਾਬੀ" },
  { code: "ur", label: "Urdu", native: "اردو" },
];

const WEATHER_CITIES = [
  { name: "Delhi", hi: "दिल्ली", state: "दिल्ली", lat: 28.6139, lon: 77.209 },
  { name: "Mumbai", hi: "मुंबई", state: "महाराष्ट्र", lat: 19.076, lon: 72.8777 },
  { name: "Kolkata", hi: "कोलकाता", state: "पश्चिम बंगाल", lat: 22.5726, lon: 88.3639 },
  { name: "Chennai", hi: "चेन्नई", state: "तमिलनाडु", lat: 13.0827, lon: 80.2707 },
  { name: "Bengaluru", hi: "बेंगलुरु", state: "कर्नाटक", lat: 12.9716, lon: 77.5946 },
  { name: "Hyderabad", hi: "हैदराबाद", state: "तेलंगाना", lat: 17.385, lon: 78.4867 },
  { name: "Ahmedabad", hi: "अहमदाबाद", state: "गुजरात", lat: 23.0225, lon: 72.5714 },
  { name: "Jaipur", hi: "जयपुर", state: "राजस्थान", lat: 26.9124, lon: 75.7873 },
  { name: "Lucknow", hi: "लखनऊ", state: "उत्तर प्रदेश", lat: 26.8467, lon: 80.9462 },
  { name: "Chandigarh", hi: "चंडीगढ़", state: "पंजाब/हरियाणा", lat: 30.7333, lon: 76.7794 },
  { name: "Bhopal", hi: "भोपाल", state: "मध्य प्रदेश", lat: 23.2599, lon: 77.4126 },
  { name: "Patna", hi: "पटना", state: "बिहार", lat: 25.5941, lon: 85.1376 },
  { name: "Guwahati", hi: "गुवाहाटी", state: "असम", lat: 26.1445, lon: 91.7362 },
  { name: "Thiruvananthapuram", hi: "तिरुवनंतपुरम", state: "केरल", lat: 8.5241, lon: 76.9366 },
  { name: "Ranchi", hi: "रांची", state: "झारखंड", lat: 23.3441, lon: 85.3096 },
  { name: "Raipur", hi: "रायपुर", state: "छत्तीसगढ़", lat: 21.2514, lon: 81.6296 },
];

const WEATHER_CODES: Record<number, { en: string; hi: string; icon: string }> = {
  0: { en: "Clear sky", hi: "साफ आसमान", icon: "☀️" },
  1: { en: "Mainly clear", hi: "मुख्यतः साफ", icon: "🌤️" },
  2: { en: "Partly cloudy", hi: "आंशिक बादल", icon: "⛅" },
  3: { en: "Overcast", hi: "घने बादल", icon: "☁️" },
  45: { en: "Fog", hi: "कोहरा", icon: "🌫️" },
  48: { en: "Rime fog", hi: "कोहरा", icon: "🌫️" },
  51: { en: "Light drizzle", hi: "हल्की बूंदाबांदी", icon: "🌦️" },
  53: { en: "Moderate drizzle", hi: "मध्यम बूंदाबांदी", icon: "🌦️" },
  55: { en: "Dense drizzle", hi: "तेज बूंदाबांदी", icon: "🌧️" },
  61: { en: "Slight rain", hi: "हल्की बारिश", icon: "🌧️" },
  63: { en: "Moderate rain", hi: "मध्यम बारिश", icon: "🌧️" },
  65: { en: "Heavy rain", hi: "तेज बारिश", icon: "🌧️" },
  71: { en: "Slight snow", hi: "हल्की बर्फबारी", icon: "❄️" },
  73: { en: "Moderate snow", hi: "मध्यम बर्फबारी", icon: "❄️" },
  75: { en: "Heavy snow", hi: "तेज बर्फबारी", icon: "❄️" },
  80: { en: "Slight rain showers", hi: "हल्की बौछारें", icon: "🌦️" },
  81: { en: "Moderate rain showers", hi: "मध्यम बौछारें", icon: "🌧️" },
  82: { en: "Violent rain showers", hi: "तेज बौछारें", icon: "⛈️" },
  95: { en: "Thunderstorm", hi: "आंधी-तूफान", icon: "⛈️" },
  96: { en: "Thunderstorm with hail", hi: "ओलावृष्टि के साथ तूफान", icon: "⛈️" },
  99: { en: "Thunderstorm with heavy hail", hi: "तेज ओलावृष्टि", icon: "⛈️" },
};

const UI_TRANSLATIONS: Record<string, Record<string, string>> = {
  en: {
    loading: "Loading news from all sources...",
    searchPlaceholder: "Search news, topics, or keywords",
    breaking: "Breaking News",
    topNews: "Trending now",
    popular: "Popular news",
    morePopular: "More popular news",
    latest: "",
    noNews: "No news found. Try another category or search term.",
    backHome: "Back to home",
    moreNews: "Read next",
    publishedOn: "Published on",
    viewAll: "View all",
    moreStories: "More stories",
    readFull: "Read full story",
    readMore: "Read more",
    fullNews: "Full story",
    topStory: "TOP STORY",
    breakingChip: "Breaking",
    countryWorld: "India & World",
    entertainment: "Entertainment",
    weather: "Live weather",
    humidity: "Humidity",
    wind: "Wind",
    selectCity: "Select city / state",
    updated: "Updated",
    feelLike: "Feels like",
    readTime: "min read",
    share: "Share",
    copyLink: "Copy link",
    copied: "Link copied",
    original: "Read original source",
    translatingArticle: "Translating full article...",
    follow: "Follow us",
    home: "Home",
    menu: "Menu",
    india: "India",
    world: "World",
    business: "Business",
    sports: "Sports",
    topA: "Today's latest news",
    topB: "Trusted news",
    topC: "Every story, for you",
    contact: "Contact us",
    privacy: "Privacy policy",
    epaper: "E-paper",
    tagline1: "Fast news",
    tagline2: "Accurate news",
    tagline3: "First to know",
    headline: "Latest news from India & the world",
    headlineSub: "Stay updated every moment",
    emailPlaceholder: "Enter your email...",
    subscribe: "Subscribe",
    subscribed: "Thanks! You are subscribed.",
    promo3: "Always with you",
    comments: "Comments",
    commentName: "Your name",
    commentPlaceholder: "Write your comment...",
    postComment: "Post comment",
    noComments: "No comments yet. Be the first to comment!",
    commentsLoading: "Loading comments...",
    like: "Like",
    liked: "Liked",
    likes: "Likes",
    saveFailed: "Could not save. Please try again.",
    latestNews: "Latest news",
    yourNews: "News you can use",
    yourNewsDesc: "Get the latest on India, world, weather and more, all in one place.",
    readAllNews: "Read all news",
    alsoRead: "Also read",
    publishedAt: "Published",
    followUs: "Follow us",
    byline: "Fastzlive Desk",
    newsBreadcrumb: "News",
    mainHeadline: "Fastzlive – हर खबर सबसे पहले, सबसे तेज़ और भरोसे के साथ! ",
    bigNews: "बड़ी खबरें",
    topNewsHi: "टॉप न्यूज़",
    latestNewsHi: "लेटेस्ट वीडियो",
    moreNewsHi: "और खबरें",
    rashifal: "आज का राशिफल",
    khabar: "खबर",
    deshVidesh: "देश-विदेश",
    pollution: "प्रदूषण से मौत का खतरा",
    pollutionSub: "दिल्ली में बढ़ते प्रदूषण से लोगों को सांस की बीमारी, सरकार पर बढ़ा दबाव",
    weatherDelhi: "दिल्ली",
    weatherMumbai: "मुंबई",
    weatherJaipur: "जयपुर",
    weatherLucknow: "लखनऊ",
    temp: "तापमान",
    online: "ऑनलाइन",
    readMoreNews: "और पढ़ें",
    newsUpdate: "न्यूज़ अपडेट",
    newsletter: "न्यूज़लेटर",
    emailPlaceholderHi: "अपना ईमेल दर्ज करें...",
    allNews: "सभी खबरें",
    filterByCategory: "श्रेणी से छांटें",
    page: "पेज",
    totalNews: "कुल खबरें",
    searchResults: "खोज परिणाम",
    clearSearch: "खोज साफ करें",
    footerAbout: "Fastzlive एक तेज़, भरोसेमंद और सटीक समाचार पोर्टल है। देश-दुनिया की हर बड़ी खबर सबसे पहले आप तक।",
    footerQuickLinks: "त्वरित लिंक",
    footerCategories: "श्रेणियाँ",
    footerFollow: "हमें फॉलो करें",
    footerRights: "सर्वाधिकार सुरक्षित",
    footerMade: "Made with ❤️ for India",
  },
  hi: {
    loading: "सभी स्रोतों से समाचार लोड हो रहे हैं...",
    searchPlaceholder: "समाचार, विषय या कीवर्ड खोजें",
    breaking: "Breaking News",
    topNews: "अभी ट्रेंडिंग",
    popular: "लोकप्रिय खबरें",
    morePopular: "और लोकप्रिय खबरें",
    latest: "",
    noNews: "कोई समाचार नहीं मिला। दूसरी श्रेणी या शब्द आज़माएं।",
    backHome: "होम पर वापस",
    moreNews: "यह भी पढ़ें",
    publishedOn: "प्रकाशित",
    viewAll: "सभी देखें",
    moreStories: "और खबरें",
    readFull: "पूरा लेख पढ़ें",
    readMore: "पूरा पढ़ें",
    fullNews: "पूरी खबर",
    topStory: "TOP STORY",
    breakingChip: "ब्रेकिंग",
    countryWorld: "देश-विदेश",
    entertainment: "मनोरंजन",
    weather: "लाइव मौसम",
    humidity: "नमी",
    wind: "हवा",
    selectCity: "शहर / राज्य चुनें",
    updated: "अपडेट",
    feelLike: "महसूस",
    readTime: "मिनट पढ़ें",
    share: "शेयर करें",
    copyLink: "लिंक कॉपी करें",
    copied: "लिंक कॉपी हो गया",
    original: "मूल स्रोत पढ़ें",
    translatingArticle: "पूरा लेख अनुवाद हो रहा है...",
    follow: "हमें फॉलो करें",
    home: "होम",
    menu: "Menu",
    india: "भारत",
    world: "विश्व",
    business: "व्यापार",
    sports: "खेल",
    topA: "आज की ताज़ा खबरें",
    topB: "विश्वसनीय खबरें",
    topC: "हर खबर आप तक",
    privacy: "प्राइवेसी पॉलिसी",
    epaper: "ई-पेपर",
    tagline1: "तेज़ खबरें",
    tagline2: "सही खबरें",
    tagline3: "सबसे पहले",
    headline: "देश-दुनिया की ताज़ा खबरें",
    headlineSub: "अब हर पल रहें अपडेट",
    emailPlaceholder: "अपना ईमेल दर्ज करें...",
    subscribe: "सब्सक्राइब करें",
    subscribed: "धन्यवाद! आप सब्सक्राइब हो गए हैं।",
    promo3: "हमेशा आपके साथ",
    comments: "कमेंट्स",
    commentName: "आपका नाम",
    commentPlaceholder: "अपना कमेंट लिखें...",
    postComment: "कमेंट करें",
    noComments: "अभी कोई कमेंट नहीं है। सबसे पहले कमेंट करें!",
    commentsLoading: "कमेंट्स लोड हो रहे हैं...",
    like: "लाइक",
    liked: "पसंद किया",
    likes: "लाइक्स",
    saveFailed: "सेव नहीं हो पाया। कृपया दोबारा कोशिश करें।",
    latestNews: "ताज़ा खबरें",
    yourNews: "आपके काम की खबरें",
    yourNewsDesc: "देश, दुनिया, मौसम और बहुत कुछ की ताज़ा जानकारी, एक ही जगह।",
    readAllNews: "सभी खबरें पढ़ें",
    alsoRead: "यह भी पढ़ें",
    publishedAt: "प्रकाशित",
    followUs: "फॉलो करें",
    byline: "Fastzlive",
    newsBreadcrumb: "न्यूज़",
    mainHeadline: "Fastzlive – हर खबर सबसे पहले, सबसे तेज़ और भरोसे के साथ! join WhatsApp channel ",
    bigNews: "बड़ी खबरें",
    topNewsHi: "टॉप न्यूज़",
    latestNewsHi: "लेटेस्ट वीडियो",
    moreNewsHi: "और खबरें",
    rashifal: "आज का राशिफल",
    khabar: "खबर",
    deshVidesh: "देश-विदेश",
    pollution: "प्रदूषण से मौत का खतरा",
    pollutionSub: "दिल्ली में बढ़ते प्रदूषण से लोगों को सांस की बीमारी, सरकार पर बढ़ा दबाव",
    weatherDelhi: "दिल्ली",
    weatherMumbai: "मुंबई",
    weatherJaipur: "जयपुर",
    weatherLucknow: "लखनऊ",
    temp: "तापमान",
    online: "ऑनलाइन",
    readMoreNews: "और पढ़ें",
    newsUpdate: "न्यूज़ अपडेट",
    newsletter: "न्यूज़लेटर",
    emailPlaceholderHi: "अपना ईमेल दर्ज करें...",
    allNews: "सभी खबरें",
    filterByCategory: "श्रेणी से छांटें",
    page: "पेज",
    totalNews: "कुल खबरें",
    searchResults: "खोज परिणाम",
    clearSearch: "खोज साफ करें",
    footerAbout: "Fastzlive एक तेज़, भरोसेमंद और सटीक समाचार पोर्टल है। देश-दुनिया की हर बड़ी खबर सबसे पहले आप तक।",
    footerQuickLinks: "त्वरित लिंक",
    footerCategories: "श्रेणियाँ",
    footerFollow: "हमें फॉलो करें",
    footerRights: "सर्वाधिकार सुरक्षित",
    footerMade: "Made with ❤️ for India",
  },
};

// ─── Pure helpers ───────────────────────────────────────────────────────────
const SOURCE_BY_APP: Record<string, { appId: string; entity: string; label: string }> = {};
BASE44_SOURCES.forEach((s) => (SOURCE_BY_APP[s.appId] = s));

const getUid = (item: any) => `${item._appId || "x"}_${item.id || item._id || item.title || ""}`;

function cleanText(input: string): string {
  return (input || "")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n\n")
    .replace(/<\/(h[1-6]|li|div)>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\r/g, "")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function getRawBody(item: any): string {
  const fields = [item.content, item.body, item.description, item.summary, item.text, item.article, item.details];
  const cleaned = fields
    .filter((f) => typeof f === "string" && f.trim())
    .map((f) => cleanText(String(f)));
  if (!cleaned.length) return "";
  return cleaned.sort((a, b) => b.length - a.length)[0];
}

const getRawTitle = (item: any) => item.title || item.name || item.headline || "Untitled";
const getImageSrc = (item: any): string | null =>
  item.image || item.image_url || item.cover_image || item.thumbnail || item.imageUrl || null;
const getOriginalLink = (item: any): string | null =>
  item.source_url || item.url || item.link || item.original_url || null;

const getItemDate = (item: any): Date => {
  const d = item.created_date || item.createdAt || item.published_at || item.date;
  const parsed = d ? new Date(d) : new Date();
  return isNaN(parsed.getTime()) ? new Date() : parsed;
};

const getCategoryKey = (item: any) => {
  const cat = (item.category || item.badge || item.tag || "").toString().toLowerCase();
  if (cat.includes("politic") || cat.includes("राजनीति")) return "politics";
  if (cat.includes("world") || cat.includes("international") || cat.includes("दुनिया") || cat.includes("विश्व")) return "world";
  if (cat.includes("business") || cat.includes("economy") || cat.includes("sensex") || cat.includes("बिजनेस") || cat.includes("व्यापार")) return "business";
  if (cat.includes("tech") || cat.includes("6g") || /\bai\b/.test(cat) || cat.includes("टेक")) return "technology";
  if (cat.includes("sport") || cat.includes("cricket") || cat.includes("खेल") || cat.includes("क्रिकेट")) return "sports";
  if (cat.includes("entertain") || cat.includes("bollywood") || cat.includes("मनोरंजन") || cat.includes("बॉलीवुड")) return "entertainment";
  if (cat.includes("education") || cat.includes("शिक्षा")) return "education";
  if (cat.includes("health") || cat.includes("स्वास्थ्य")) return "health";
  if (cat.includes("crime") || cat.includes("क्राइम") || cat.includes("अपराध")) return "crime";
  if (cat.includes("life") || cat.includes("जीवनशैली")) return "lifestyle";
  if (cat.includes("state") || cat.includes("राज्य")) return "state";
  return "india";
};

const getBadge = (item: any) => {
  const raw = (item.category || item.badge || item.tag || item.type || "News").toString().trim();
  return raw.charAt(0).toUpperCase() + raw.slice(1);
};

function splitChunks(text: string, max = 900): string[] {
  if (text.length <= max) return [text];
  const sentences = text.split(/(?<=[.!?।])\s+/);
  const chunks: string[] = [];
  let cur = "";
  for (const s of sentences) {
    if ((cur + " " + s).length > max && cur) {
      chunks.push(cur);
      cur = s;
    } else {
      cur = cur ? cur + " " + s : s;
    }
    while (cur.length > max) {
      chunks.push(cur.slice(0, max));
      cur = cur.slice(max);
    }
  }
  if (cur) chunks.push(cur);
  return chunks;
}

async function translateText(text: string, targetLang: string): Promise<string> {
  if (!text || targetLang === "en") return text;
  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${targetLang}&dt=t&q=${encodeURIComponent(text)}`;
    const res = await fetch(url);
    const data = await res.json();
    if (data && data[0]) return data[0].map((x: any) => x[0]).join("");
    return text;
  } catch {
    return text;
  }
}

async function translateLong(text: string, targetLang: string): Promise<string> {
  const paragraphs = text.split(/\n+/).filter((p) => p.trim());
  const out: string[] = [];
  for (const p of paragraphs) {
    const parts = splitChunks(p);
    const translated: string[] = [];
    for (const part of parts) translated.push(await translateText(part, targetLang));
    out.push(translated.join(" "));
  }
  return out.join("\n\n");
}

async function getNewsById(appId: string, entity: string, recordId: string) {
  const base44 = createClient({
    appId,
    headers: { Authorization: `Bearer ${PERSONAL_ACCESS_TOKEN}` },
  });
  return await base44.entities[entity].get(recordId);
}

const sharedClient = (appId: string) =>
  createClient({
    appId,
    headers: { Authorization: `Bearer ${PERSONAL_ACCESS_TOKEN}` },
  });

const commentTime = (cm: any): number => {
  const d = new Date(cm?.created_date || cm?.createdAt || cm?.date || 0).getTime();
  return isNaN(d) ? 0 : d;
};

function readLocalComments(): Record<string, any[]> {
  try {
    return JSON.parse(localStorage.getItem(COMMENTS_LS_KEY) || "{}");
  } catch {
    return {};
  }
}

async function loadComments(newsUid: string): Promise<any[] | null> {
  if (COMMENTS_REMOTE) {
    try {
      const records = await sharedClient(COMMENTS_SOURCE.appId).entities[COMMENTS_SOURCE.entity].filter({
        news_uid: newsUid,
      });
      if (Array.isArray(records)) return records.slice().sort((a, b) => commentTime(b) - commentTime(a));
    } catch (e: any) {
      console.warn("Failed to load comments:", e?.message);
    }
    return null;
  }
  return (readLocalComments()[newsUid] || []).slice().sort((a, b) => commentTime(b) - commentTime(a));
}

async function saveComment(newsUid: string, name: string, text: string): Promise<any> {
  if (COMMENTS_REMOTE) {
    const rec = await sharedClient(COMMENTS_SOURCE.appId).entities[COMMENTS_SOURCE.entity].create({
      news_uid: newsUid,
      name,
      text,
    });
    return { created_date: new Date().toISOString(), ...rec, name, text };
  }
  const rec = {
    id: `local_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    news_uid: newsUid,
    name,
    text,
    created_date: new Date().toISOString(),
  };
  const all = readLocalComments();
  all[newsUid] = [...(all[newsUid] || []), rec];
  try {
    localStorage.setItem(COMMENTS_LS_KEY, JSON.stringify(all));
  } catch {
    /* ignore */
  }
  return rec;
}

function getVoterId(): string {
  try {
    let id = localStorage.getItem(VOTER_ID_KEY);
    if (!id) {
      id = `v_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
      localStorage.setItem(VOTER_ID_KEY, id);
    }
    return id;
  } catch {
    return "v_anonymous";
  }
}

function readLocalLikes(): Record<string, any[]> {
  try {
    return JSON.parse(localStorage.getItem(LIKES_LS_KEY) || "{}");
  } catch {
    return {};
  }
}

function writeLocalLikes(all: Record<string, any[]>) {
  try {
    localStorage.setItem(LIKES_LS_KEY, JSON.stringify(all));
  } catch {
    /* ignore */
  }
}

async function loadLikes(newsUid: string): Promise<any[] | null> {
  if (LIKES_REMOTE) {
    try {
      const records = await sharedClient(LIKES_SOURCE.appId).entities[LIKES_SOURCE.entity].filter({
        news_uid: newsUid,
      });
      if (Array.isArray(records)) return records;
    } catch (e: any) {
      console.warn("Failed to load likes:", e?.message);
    }
    return null;
  }
  return readLocalLikes()[newsUid] || [];
}

async function addLike(newsUid: string, voterId: string): Promise<any> {
  if (LIKES_REMOTE) {
    const rec = await sharedClient(LIKES_SOURCE.appId).entities[LIKES_SOURCE.entity].create({
      news_uid: newsUid,
      voter_id: voterId,
    });
    return { ...rec, news_uid: newsUid, voter_id: voterId };
  }
  const rec = {
    id: `local_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    news_uid: newsUid,
    voter_id: voterId,
  };
  const all = readLocalLikes();
  all[newsUid] = [...(all[newsUid] || []), rec];
  writeLocalLikes(all);
  return rec;
}

async function removeLike(newsUid: string, rec: any): Promise<void> {
  if (LIKES_REMOTE) {
    if (rec?.id) await sharedClient(LIKES_SOURCE.appId).entities[LIKES_SOURCE.entity].delete(rec.id);
    return;
  }
  const all = readLocalLikes();
  all[newsUid] = (all[newsUid] || []).filter((l) => l.id !== rec.id);
  writeLocalLikes(all);
}

type CountsMap = { likes: Record<string, number>; comments: Record<string, number> };

async function loadAllCounts(): Promise<CountsMap | null> {
  try {
    let likeRecs: any[];
    let commentRecs: any[];
    if (SHARED_READY) {
      const [l, c] = await Promise.all([
        sharedClient(LIKES_SOURCE.appId).entities[LIKES_SOURCE.entity].list("-created_date", 5000),
        sharedClient(COMMENTS_SOURCE.appId).entities[COMMENTS_SOURCE.entity].list("-created_date", 5000),
      ]);
      likeRecs = Array.isArray(l) ? l : [];
      commentRecs = Array.isArray(c) ? c : [];
    } else {
      likeRecs = Object.values(readLocalLikes()).flat();
      commentRecs = Object.values(readLocalComments()).flat();
    }
    const likeSets: Record<string, Set<string>> = {};
    likeRecs.forEach((r) => {
      if (!r?.news_uid) return;
      (likeSets[r.news_uid] ||= new Set()).add(r.voter_id || r.id);
    });
    const likes: Record<string, number> = {};
    Object.keys(likeSets).forEach((k) => (likes[k] = likeSets[k].size));
    const comments: Record<string, number> = {};
    commentRecs.forEach((r) => {
      if (!r?.news_uid) return;
      comments[r.news_uid] = (comments[r.news_uid] || 0) + 1;
    });
    return { likes, comments };
  } catch (e: any) {
    console.warn("Failed to load counts:", e?.message);
    return null;
  }
}

const LETTER_COLORS = [
  ["#e30613", "#7a0010"],
  ["#1d4ed8", "#172554"],
  ["#047857", "#022c22"],
  ["#c2410c", "#431407"],
  ["#6d28d9", "#2e1065"],
  ["#be185d", "#500724"],
  ["#0e7490", "#083344"],
  ["#4338ca", "#1e1b4b"],
];

function NewsImage({
  src,
  title,
  ratio,
  h,
  w,
  radius = 0,
  letterSize = "clamp(2rem, 6vw, 4rem)",
  style = {},
}: {
  src: string | null;
  title: string;
  ratio?: string;
  h?: number | string;
  w?: number | string;
  radius?: number;
  letterSize?: number | string;
  style?: CSSProperties;
}) {
  const [failed, setFailed] = useState(false);
  const letter = (title || "N").trim().charAt(0).toUpperCase() || "N";
  const [from, to] = LETTER_COLORS[letter.charCodeAt(0) % LETTER_COLORS.length];

  const box: CSSProperties = {
    width: w ?? "100%",
    height: h,
    aspectRatio: ratio,
    borderRadius: radius,
    overflow: "hidden",
    position: "relative",
    flexShrink: 0,
    background: `linear-gradient(140deg, ${from}, ${to})`,
    ...style,
  };

  if (src && !failed) {
    return (
      <div style={box}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={title}
          loading="lazy"
          onError={() => setFailed(true)}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      </div>
    );
  }

  return (
    <div style={{ ...box, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <span
        style={{
          fontFamily: HEAD_FONT,
          fontWeight: 800,
          fontSize: letterSize,
          color: "rgba(255,255,255,0.95)",
          lineHeight: 1,
          userSelect: "none",
        }}
      >
        {letter}
      </span>
    </div>
  );
}

const SOCIAL_GROUPS = [
  {
    title: "Fastzlive Official",
    links: [
      { label: "WhatsApp", href: "https://whatsapp.com/channel/0029VbFdR5mJJhzSXcOFW43i", color: "#25D366", Icon: FaWhatsapp },
      { label: "X (Twitter)", href: "https://x.com/LiveUpdate_", color: "#0f172a", darkColor: "#f8fafc", Icon: RiTwitterXLine },
      { label: "YouTube", href: "https://www.youtube.com/@Fastzlive", color: "#FF0000", Icon: FaYoutube },
      { label: "Facebook 2", href: "https://www.facebook.com/share/19DnvapDcU/", color: "#1877F2", Icon: FaSquareFacebook },
      { label: "Rumble", href: "https://rumble.com/user/Fastzlive", color: "#FF0000", Icon: SiRumble },
      { label: "Support", href: "https://buymeacoffee.com/srk016361w", color: "#f59e0b", Icon: RiSlideshow3Fill },
      { label: "Blogger", href: "https://fastzlive.blogspot.com/", color: "#16a34a", Icon: FaBloggerB },
      { label: "Pinterest", href: "https://in.pinterest.com/Fastzlive/_profile/", color: "#E60023", Icon: BsPinterest },
      { label: "Facebook", href: "https://www.facebook.com/share/19eNsgpE4H/", color: "#1877F2", Icon: FaFacebookF },
      { label: "Medium", href: "https://medium.com/@liveu5440", color: "#1877F2", Icon: FaMedium },
      { label: "Substack", href: "https://substack.com/@fastzlive", color: "#1877F2", Icon: BsSubstack },
    ],
  },
  {
    title: "Ramesh Kumar",
    links: [
      { label: "Support", href: "https://buymeacoffee.com/srk016361w", color: "#f59e0b", Icon: RiSlideshow3Fill },
      { label: "Blogger", href: "https://fastzlive.blogspot.com/", color: "#16a34a", Icon: FaBloggerB },
      { label: "Pinterest", href: "https://in.pinterest.com/Fastzlive/_profile/", color: "#E60023", Icon: BsPinterest },
      { label: "Facebook", href: "https://www.facebook.com/share/19eNsgpE4H/", color: "#1877F2", Icon: FaFacebookF },
      { label: "Medium", href: "https://medium.com/@liveu5440", color: "#1877F2", Icon: FaMedium },
      { label: "Substack", href: "https://substack.com/@fastzlive", color: "#1877F2", Icon: BsSubstack },
    ],
  },
];

// ════════════════════════════════════════════════════════════════════════════
export default function Home() {
  const { setColorScheme } = useMantineColorScheme();

  const [news, setNews] = useState<any[]>([]);
  const [selectedNews, setSelectedNews] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [selectedLang, setSelectedLang] = useState("hi");
  const [translatedCache, setTranslatedCache] = useState<Record<string, { title: string; desc: string }>>({});
  const [bodyCache, setBodyCache] = useState<Record<string, string>>({});
  const [translating, setTranslating] = useState(false);
  const [bodyTranslating, setBodyTranslating] = useState(false);
  const cacheRef = useRef<Record<string, { title: string; desc: string }>>({});

  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);

  const [selectedCity, setSelectedCity] = useState(WEATHER_CITIES.find((x) => x.name === "Jaipur") || WEATHER_CITIES[0]);
  const [weatherData, setWeatherData] = useState<any>(null);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [lastWeatherUpdate, setLastWeatherUpdate] = useState<Date | null>(null);

  const [urlId, setUrlId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);
  const [heroIdx, setHeroIdx] = useState(0);
  const [now, setNow] = useState<Date | null>(null);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const feedRef = useRef<HTMLDivElement | null>(null);

  const [comments, setComments] = useState<any[]>([]);
  const [commentsLoading, setCommentsLoading] = useState(false);
  const [commentName, setCommentName] = useState("");
  const [commentText, setCommentText] = useState("");
  const [posting, setPosting] = useState(false);

  const [likes, setLikes] = useState<any[]>([]);
  const [likesLoading, setLikesLoading] = useState(false);
  const [liking, setLiking] = useState(false);
  const [voterId, setVoterId] = useState("");

  const [actionError, setActionError] = useState(false);
  const [counts, setCounts] = useState<CountsMap>({ likes: {}, comments: {} });
  const busyRef = useRef(false);

  const c = {
    bg: isDarkMode ? "#0b1018" : "#f3f4f7",
    card: isDarkMode ? "#141b27" : "#ffffff",
    border: isDarkMode ? "#243044" : "#e3e8ef",
    header: isDarkMode ? "#0f1520" : "#ffffff",
    text: isDarkMode ? "#f1f5f9" : "#0f172a",
    sub: isDarkMode ? "#94a3b8" : "#5b6679",
    input: isDarkMode ? "#1a2332" : "#eef1f6",
    ink: isDarkMode ? "#05080d" : "#0b1220",
    readText: isDarkMode ? "#d5deea" : "#1f2937",
    navy: NAVY,
  };

  const t = (key: string) => UI_TRANSLATIONS[selectedLang]?.[key] || UI_TRANSLATIONS.en[key] || key;

  useEffect(() => {
    const saved = localStorage.getItem("liveupdate_dark_mode");
    if (saved !== null) setIsDarkMode(saved === "true");
    else setIsDarkMode(window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false);
  }, []);

  useEffect(() => {
    setColorScheme(isDarkMode ? "dark" : "light");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isDarkMode]);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const read = () => {
      const id = new URLSearchParams(window.location.search).get("id");
      setUrlId(id);
      if (!id) setSelectedNews(null);
    };
    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => {
      localStorage.setItem("liveupdate_dark_mode", String(!prev));
      return !prev;
    });
  };

  useEffect(() => {
    async function fetchAllNews() {
      try {
        setLoading(true);
        setError(null);
        const results = await Promise.all(
          BASE44_SOURCES.map(async (source) => {
            try {
              const base44 = createClient({
                appId: source.appId,
                headers: { Authorization: `Bearer ${PERSONAL_ACCESS_TOKEN}` },
              });
              const records = await base44.entities[source.entity].list();
              return Array.isArray(records)
                ? records.map((r: any) => ({ ...r, _source: source.label, _entity: source.entity, _appId: source.appId }))
                : [];
            } catch (e: any) {
              console.warn(`Failed to fetch from ${source.label}:`, e?.message);
              return [];
            }
          })
        );
        const all = results.flat();
        all.sort((a, b) => getItemDate(b).getTime() - getItemDate(a).getTime());
        setNews(all);
      } catch (err: any) {
        setError(err?.message || "Failed to load news");
      } finally {
        setLoading(false);
      }
    }
    fetchAllNews();
  }, []);

  useEffect(() => {
    if (!urlId || news.length === 0) return;
    if (selectedNews && String(selectedNews.id || selectedNews._id) === String(urlId)) return;

    const found = news.find((n) => String(n.id || n._id || "") === String(urlId));
    if (found) {
      setSelectedNews(found);
      return;
    }
    (async () => {
      for (const source of BASE44_SOURCES) {
        try {
          const record = await getNewsById(source.appId, source.entity, urlId);
          if (record) {
            setSelectedNews({ ...record, _source: source.label, _entity: source.entity, _appId: source.appId });
            return;
          }
        } catch {
          /* next source */
        }
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urlId, news]);

  const selectNews = (item: any) => {
    setSelectedNews(item);
    const id = item.id || item._id;
    if (id) {
      const url = new URL(window.location.href);
      url.searchParams.set("id", String(id));
      window.history.pushState({}, "", url.toString());
      setUrlId(String(id));
    }
    window.scrollTo({ top: 0 });
  };

  const clearNews = () => {
    setSelectedNews(null);
    setUrlId(null);
    const url = new URL(window.location.href);
    url.searchParams.delete("id");
    window.history.pushState({}, "", url.toString());
  };

  const goCategory = (key: string) => {
    if (selectedNews) clearNews();
    setActiveCategory(key);
    setCurrentPage(1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    if (!selectedNews) {
      setProgress(0);
      return;
    }
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? Math.min(100, (h.scrollTop / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [selectedNews]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(COMMENT_NAME_KEY);
      if (saved) setCommentName(saved);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    setActionError(false);
    if (!selectedNews) {
      setComments([]);
      setCommentText("");
      return;
    }
    let cancelled = false;
    const uid = getUid(selectedNews);
    setCommentsLoading(true);
    loadComments(uid)
      .then((list) => {
        if (!cancelled && list) setComments(list);
      })
      .finally(() => {
        if (!cancelled) setCommentsLoading(false);
      });
    const timer = setInterval(() => {
      if (busyRef.current) return;
      loadComments(uid).then((list) => {
        if (!cancelled && list && !busyRef.current) setComments(list);
      });
    }, POLL_MS);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [selectedNews]);

  const postComment = async () => {
    if (!selectedNews || posting) return;
    const name = commentName.trim().slice(0, 40) || (selectedLang === "hi" ? "अतिथि" : "Guest");
    const text = commentText.trim().slice(0, 1000);
    if (!text) return;
    setPosting(true);
    setActionError(false);
    busyRef.current = true;
    try {
      const rec = await saveComment(getUid(selectedNews), name, text);
      setComments((prev) => [rec, ...prev]);
      setCommentText("");
      try {
        localStorage.setItem(COMMENT_NAME_KEY, name);
      } catch {
        /* ignore */
      }
    } catch (e: any) {
      console.warn("Failed to save comment:", e?.message);
      setActionError(true);
    } finally {
      busyRef.current = false;
      setPosting(false);
    }
  };

  useEffect(() => {
    setVoterId(getVoterId());
  }, []);

  useEffect(() => {
    if (!selectedNews) {
      setLikes([]);
      return;
    }
    let cancelled = false;
    const uid = getUid(selectedNews);
    setLikesLoading(true);
    loadLikes(uid)
      .then((list) => {
        if (!cancelled && list) setLikes(list);
      })
      .finally(() => {
        if (!cancelled) setLikesLoading(false);
      });
    const timer = setInterval(() => {
      if (busyRef.current) return;
      loadLikes(uid).then((list) => {
        if (!cancelled && list && !busyRef.current) setLikes(list);
      });
    }, POLL_MS);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [selectedNews]);

  const likeCount = new Set(likes.map((l) => l.voter_id || l.id)).size;
  const myLike = voterId ? likes.find((l) => l.voter_id === voterId) : undefined;
  const isLiked = !!myLike;

  const toggleLike = async () => {
    if (!selectedNews || liking || !voterId) return;
    const uid = getUid(selectedNews);
    setLiking(true);
    setActionError(false);
    busyRef.current = true;
    try {
      if (myLike) {
        await removeLike(uid, myLike);
        setLikes((prev) => prev.filter((l) => l.voter_id !== voterId));
      } else {
        const rec = await addLike(uid, voterId);
        setLikes((prev) => [...prev, rec]);
      }
    } catch (e: any) {
      console.warn("Failed to update like:", e?.message);
      setActionError(true);
    } finally {
      busyRef.current = false;
      setLiking(false);
    }
  };

  const detailOpen = !!selectedNews;
  useEffect(() => {
    if (detailOpen) return;
    let cancelled = false;
    const refresh = () =>
      loadAllCounts().then((m) => {
        if (!cancelled && m) setCounts(m);
      });
    refresh();
    const timer = setInterval(refresh, POLL_MS * 3);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [detailOpen]);

  const fetchWeather = async (city: (typeof WEATHER_CITIES)[0]) => {
    try {
      setWeatherLoading(true);
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=Asia%2FKolkata`;
      const res = await fetch(url);
      const data = await res.json();
      if (data?.current) {
        setWeatherData(data.current);
        setLastWeatherUpdate(new Date());
      }
    } catch (err) {
      console.warn("Weather fetch failed:", err);
    } finally {
      setWeatherLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather(selectedCity);
    const interval = setInterval(() => fetchWeather(selectedCity), 10 * 60 * 1000);
    return () => clearInterval(interval);
  }, [selectedCity]);

  const getTitle = (item: any) => {
    const raw = getRawTitle(item);
    if (selectedLang === "en") return raw;
    return translatedCache[getUid(item) + "_" + selectedLang]?.title || raw;
  };

  const getExcerpt = (item: any) => {
    const raw = getRawBody(item);
    if (selectedLang === "en") return raw.slice(0, 420);
    return translatedCache[getUid(item) + "_" + selectedLang]?.desc || raw.slice(0, 250);
  };

  const getFullBody = (item: any) => {
    const raw = getRawBody(item) || "No description available.";
    if (selectedLang === "en") return raw;
    return bodyCache[getUid(item) + "_" + selectedLang] || raw;
  };

  const dateLocale = selectedLang === "hi" ? "hi-IN" : "en-GB";
  const fmtDate = (item: any, long = false) =>
    getItemDate(item).toLocaleDateString(dateLocale, { day: "2-digit", month: long ? "long" : "long", year: "numeric" });

  const getTimeAgo = (item: any) => {
    const mins = Math.floor((Date.now() - getItemDate(item).getTime()) / 60000);
    const hi = selectedLang === "hi";
    if (mins < 60) return mins < 2 ? (hi ? "अभी अभी" : "Just now") : hi ? `${mins} मिनट पहले` : `${mins} min ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return hi ? `${hours} घंटे पहले` : `${hours} hr ago`;
    const days = Math.floor(hours / 24);
    return hi ? `${days} दिन पहले` : `${days} day${days > 1 ? "s" : ""} ago`;
  };

  const readMinutes = (item: any) => Math.max(1, Math.round(getRawBody(item).split(/\s+/).length / 200));

  const badgeText = (item: any) => {
    const raw = getBadge(item);
    if (selectedLang === "hi" && /^[\u0000-\u007F]*$/.test(raw)) return CAT_LABELS[getCategoryKey(item)]?.hi || raw;
    return raw;
  };

  const cityLabel = (city: (typeof WEATHER_CITIES)[0]) => (selectedLang === "hi" ? `${city.hi}, ${city.state}` : city.name);

  const q = searchQuery.trim().toLowerCase();
  const filteredNews = news.filter((item) => {
    const okCat = activeCategory === "all" || getCategoryKey(item) === activeCategory;
    const okSearch =
      !q || getTitle(item).toLowerCase().includes(q) || getRawTitle(item).toLowerCase().includes(q) || getRawBody(item).toLowerCase().includes(q);
    return okCat && okSearch;
  });

  useEffect(() => {
    setCurrentPage(1);
    setHeroIdx(0);
  }, [activeCategory, searchQuery]);

  const base = filteredNews;
  const carousel = base.slice(0, 4);
  const midItems = base.slice(4, 6);
  const popularRaw = base.slice(6, 11);
  const popularItems = popularRaw.length ? popularRaw : news.slice(0, 5);
  const feedItems = base.slice(HERO_COUNT);
  const totalPages = Math.max(1, Math.ceil(feedItems.length / ITEMS_PER_PAGE));
  const pageItems = feedItems.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);
  const heroItem = carousel.length ? carousel[heroIdx % carousel.length] : null;
  const showMain = currentPage === 1 && !!heroItem;
  const showSections = activeCategory === "all" && !q && currentPage === 1;
  const deshItems = news.filter((n) => ["india", "world"].includes(getCategoryKey(n))).slice(0, 4);
  const entItems = news.filter((n) => getCategoryKey(n) === "entertainment").slice(0, 2);
  const tickerItems = news.slice(0, 10);
  const trending = news.slice(0, 6);
  const videoItems = news.slice(0, 4);

  // ── ALL-NEWS page buttons (all published news, paginated) ────────────────
  const allNewsTotalPages = Math.max(1, Math.ceil(news.length / ITEMS_PER_PAGE));
  const allNewsPageItems = news.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  useEffect(() => {
    if (carousel.length < 2) return;
    const id = setInterval(() => setHeroIdx((i) => i + 1), 6000);
    return () => clearInterval(id);
  }, [carousel.length]);

  const visibleIds = [
    ...(showMain ? [...carousel, ...midItems, ...popularItems] : []),
    ...(showSections ? [...deshItems, ...entItems] : []),
    ...pageItems,
    ...allNewsPageItems,
    ...tickerItems,
    ...trending,
    ...videoItems,
  ]
    .map(getUid)
    .join("|");

  useEffect(() => {
    if (selectedLang === "en" || news.length === 0) return;
    let cancelled = false;
    const ids = new Set(visibleIds.split("|"));
    const targets = news.filter((n) => ids.has(getUid(n)));

    (async () => {
      setTranslating(true);
      for (const item of targets) {
        if (cancelled) return;
        const key = getUid(item) + "_" + selectedLang;
        if (cacheRef.current[key]) continue;
        const [title, desc] = await Promise.all([
          translateText(getRawTitle(item), selectedLang),
          translateText(getRawBody(item).slice(0, 250), selectedLang),
        ]);
        if (cancelled) return;
        cacheRef.current[key] = { title, desc };
        setTranslatedCache({ ...cacheRef.current });
      }
      if (!cancelled) setTranslating(false);
    })();
    return () => {
      cancelled = true;
      setTranslating(false);
    };
  }, [selectedLang, visibleIds, news]);

  useEffect(() => {
    if (!selectedNews || selectedLang === "en") return;
    const key = getUid(selectedNews) + "_" + selectedLang;
    if (bodyCache[key]) return;
    let cancelled = false;
    setBodyTranslating(true);
    (async () => {
      const [title, body] = await Promise.all([
        translateText(getRawTitle(selectedNews), selectedLang),
        translateLong(getRawBody(selectedNews), selectedLang),
      ]);
      if (cancelled) return;
      cacheRef.current[key] = { title, desc: cacheRef.current[key]?.desc || "" };
      setTranslatedCache({ ...cacheRef.current });
      setBodyCache((prev) => ({ ...prev, [key]: body }));
    })().finally(() => {
      if (!cancelled) setBodyTranslating(false);
    });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedNews, selectedLang]);

  const getWeatherText = (code: number) => {
    const info = WEATHER_CODES[code] || { en: "Unknown", hi: "अज्ञात", icon: "🌡️" };
    return selectedLang === "hi" ? info.hi : info.en;
  };
  const getWeatherIcon = (code: number) => WEATHER_CODES[code]?.icon || "🌡️";

  const shareUrl = () => (typeof window !== "undefined" ? window.location.href : "");

  const copyLink = async () => {
    const url = shareUrl();
    const title = selectedNews ? getTitle(selectedNews) : BRAND_NAME;
    const rawImg = selectedNews ? getImageSrc(selectedNews) : null;
    let img = "";
    if (rawImg) {
      try {
        img = new URL(rawImg, url).toString();
      } catch {
        img = rawImg;
      }
    }
    const esc = (s: string) =>
      s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

    const html =
      `<div>` +
      (img ? `<a href="${esc(url)}"><img src="${esc(img)}" alt="${esc(title)}" style="max-width:100%;height:auto;" /></a><br/>` : "") +
      `<a href="${esc(url)}">${esc(title)}</a><br/>` +
      `<a href="${esc(url)}">${esc(url)}</a>` +
      `</div>`;
    const plain = [title, img, url].filter(Boolean).join("\n");

    let ok = false;
    try {
      if (typeof ClipboardItem !== "undefined" && navigator.clipboard?.write) {
        await navigator.clipboard.write([
          new ClipboardItem({
            "text/html": new Blob([html], { type: "text/html" }),
            "text/plain": new Blob([plain], { type: "text/plain" }),
          }),
        ]);
        ok = true;
      }
    } catch {
      /* fallback neeche */
    }
    if (!ok) {
      try {
        await navigator.clipboard.writeText(plain);
        ok = true;
      } catch {
        /* ignore */
      }
    }
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const clickable = (item: any) => ({
    role: "link" as const,
    tabIndex: 0,
    onClick: () => selectNews(item),
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === "Enter") selectNews(item);
    },
  });

  const globalCss = `
    @import url('https://fonts.googleapis.com/css2?family=Hind:wght@400;500;600;700&family=Inter:wght@400;500;600;700;800&family=Dancing+Script:wght@600;700&display=swap');
    .fz-root { font-family: ${BODY_FONT}; }
    .fz-head { font-family: ${HEAD_FONT}; }
    .fz-click { cursor: pointer; }
    .fz-click:focus-visible { outline: 2px solid ${ACCENT}; outline-offset: 3px; }
    .fz-click:hover .fz-hl { color: ${ACCENT}; }
    .fz-hl { transition: color .15s; }
    .fz-ticker { display: flex; width: max-content; animation: fz-marquee 80s linear infinite; }
    .fz-ticker:hover { animation-play-state: paused; }
    @keyframes fz-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
    @keyframes fz-pulse { 0%,100% { opacity: 1; } 50% { opacity: .25; } }
    .fz-row { display: flex; gap: 16px; }
    .fz-row-img { width: 240px; }
    @media (max-width: 640px) {
      .fz-row { flex-direction: column; gap: 10px; }
      .fz-row-img { width: 100%; }
    }
    .fz-slant { clip-path: polygon(0 0, 100% 0, calc(100% - 16px) 100%, 0 100%); }
    .fz-slant-r { clip-path: polygon(0 0, calc(100% - 18px) 0, 100% 100%, 0 100%); }
    .fz-banner { clip-path: polygon(7% 0, 100% 0, 100% 100%, 0 100%); }
    .fz-main { display: grid; grid-template-columns: 1.15fr 1.5fr 0.95fr; gap: 14px; align-items: start; }
    .fz-col { display: flex; flex-direction: column; gap: 14px; min-width: 0; }
    @media (max-width: 1200px) {
      .fz-main { grid-template-columns: 1fr 1fr; }
      .fz-col3 { grid-column: 1 / -1; display: grid; grid-template-columns: 1fr 1fr; }
    }
    @media (max-width: 800px) {
      .fz-main { grid-template-columns: 1fr; }
      .fz-col3 { grid-template-columns: 1fr; }
    }
    .fz-pg .mantine-Pagination-control { background: ${c.card}; border-color: ${c.border}; color: ${c.text}; }
    .fz-pg .mantine-Pagination-control[data-active] { background: ${ACCENT}; border-color: ${ACCENT}; color: #fff; }
    .fz-nav::-webkit-scrollbar { display: none; }
    .fz-nav { scrollbar-width: none; }
    .fz-navitem { transition: background .15s; }
    .fz-navitem:hover { background: rgba(255,255,255,.12); }
    .fz-side-sticky { position: sticky; top: 16px; }
    @media (max-width: 1199px) { .fz-side-sticky { position: static; } }
    .fz-sharec { transition: transform .15s, opacity .15s; }
    .fz-sharec:hover { transform: translateY(-2px); opacity: .9; }
    @media (prefers-reduced-motion: reduce) {
      .fz-ticker { animation: none; }
    }
    .fz-promo { background: linear-gradient(180deg, #0b2a6b 0%, #061a45 100%); color: #fff; border-radius: 10px; padding: 16px; }
    .fz-promo-title { font-family: ${HEAD_FONT}; font-weight: 800; font-size: 22px; line-height: 1.25; }
    .fz-promo-pill { display: inline-flex; align-items: center; gap: 6px; background: ${ACCENT}; color: #fff; border-radius: 999px; padding: 8px 16px; font-weight: 700; font-size: 14px; margin-top: 12px; }
    .fz-section-tab { background: ${ACCENT}; color: #fff; padding: 5px 16px; border-radius: 4px; font-family: ${HEAD_FONT}; font-weight: 700; font-size: 18px; display: inline-flex; align-items: center; gap: 6px; }
    .fz-rashifal { background: radial-gradient(circle at 30% 20%, #1e3a8a, #0b1220); color: #fff; border-radius: 10px; padding: 16px; text-align: center; }
    .fz-video-thumb { position: relative; border-radius: 8px; overflow: hidden; }
    .fz-video-thumb::after { content: ""; position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,.65), transparent 60%); }
    .fz-play { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); width: 54px; height: 54px; border-radius: 50%; background: rgba(227,6,19,.92); display: flex; align-items: center; justify-content: center; z-index: 2; box-shadow: 0 0 0 8px rgba(227,6,19,.25); }
    .fz-app-card { background: ${c.card}; border: 1px solid ${c.border}; border-radius: 12px; padding: 16px; }
    .fz-qr { width: 110px; height: 110px; background: #fff; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 10px; color: #111; font-weight: 700; text-align: center; padding: 8px; }
    .fz-pagebtn { display: inline-flex; align-items: center; justify-content: center; min-width: 38px; height: 38px; padding: 0 10px; border-radius: 8px; border: 1px solid ${c.border}; background: ${c.card}; color: ${c.text}; font-weight: 700; font-size: 14px; cursor: pointer; transition: all .15s; }
    .fz-pagebtn:hover { border-color: ${ACCENT}; color: ${ACCENT}; }
    .fz-pagebtn[data-active="true"] { background: ${ACCENT}; border-color: ${ACCENT}; color: #fff; }
    .fz-catbtn { display: inline-flex; align-items: center; gap: 6px; padding: 7px 14px; border-radius: 999px; border: 1px solid ${c.border}; background: ${c.card}; color: ${c.text}; font-weight: 600; font-size: 13px; cursor: pointer; transition: all .15s; }
    .fz-catbtn:hover { border-color: ${ACCENT}; color: ${ACCENT}; }
    .fz-catbtn[data-active="true"] { background: ${ACCENT}; border-color: ${ACCENT}; color: #fff; }
    .fz-footer-link { color: ${c.sub}; text-decoration: none; font-size: 13.5px; line-height: 2; transition: color .15s; display: block; }
    .fz-footer-link:hover { color: ${ACCENT}; }
  `;

  const metaLine = (item: any) => {
    const uid = getUid(item);
    const lc = counts.likes[uid] || 0;
    const cc = counts.comments[uid] || 0;
    return (
      <Group gap={10} wrap="wrap">
        <Text size="xs" c={c.sub}>
          {fmtDate(item)}
        </Text>
        <Text size="xs" c={c.sub}>
          {getTimeAgo(item)}
        </Text>
        <Text size="xs" c={c.sub}>
          {readMinutes(item)} {t("readTime")}
        </Text>
        <Group gap={4} wrap="nowrap">
          <IconHeart size={13} color={c.sub} />
          <Text size="xs" c={c.sub}>
            {lc}
          </Text>
        </Group>
        <Group gap={4} wrap="nowrap">
          <IconMessageCircle size={13} color={c.sub} />
          <Text size="xs" c={c.sub}>
            {cc}
          </Text>
        </Group>
      </Group>
    );
  };

  const CeoBadge = ({ compact = false }: { compact?: boolean }) => {
    return (
      <Group
        gap={compact ? 8 : 14}
        wrap="nowrap"
        mt={compact ? 8 : 0}
        p={compact ? 0 : "md"}
        style={compact ? undefined : { border: `1px solid ${c.border}`, borderRadius: 12, background: c.card }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo.jpeg"
          alt="Rahul Swami"
          style={{ width: compact ? 50 : 90, height: compact ? 50 : 90, borderRadius: "70%", objectFit: "cover", flexShrink: 0, border: `0px solid ${ACCENT}` }}
        />
        <Box style={{ minWidth: 0 }}>
          <Text size={compact ? "2xl" : "xl"} fw={900} c={c.text} style={{ lineHeight: 1.2 }}>
            Fastzlive
          </Text>
          <Text size="sm" c={c.sub} style={{ lineHeight: 1.6 }}>
            Breaking News, Trending , Entertainment, sports, Business, police, government, study, crime, technology, political,
          </Text>
          <br />
          <a
            href="https://whatsapp.com/channel/0029VbFdR5mJJhzSXcOFW43i"
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-link"
            aria-label="Chat on WhatsApp"
            style={{ display: "inline-flex", alignItems: "center", gap: 6, textDecoration: "none" }}
          >
            <span className="whatsapp-icon">
              <FaSquareWhatsapp size={compact ? 28 : 42} color="#25D366" />
            </span>
            <strong style={{ color: c.text }}>join WhatsApp channel</strong>
          </a>
        </Box>
      </Group>
    );
  };

  const renderTopBar = () => {
    const sep = <span style={{ opacity: 0.35 }}>|</span>;
    const timeStr = now ? now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true }).toUpperCase() : "";
    const dateStr = now ? now.toLocaleDateString(dateLocale, { day: "2-digit", month: "long", year: "numeric" }) : "";
    const social = [
      { href: SOCIAL_GROUPS[0].links[3].href, Icon: FaFacebookF, color: "#5b9bff", label: "Facebook" },
      { href: SOCIAL_GROUPS[0].links[1].href, Icon: RiTwitterXLine, color: "#ffffff", label: "X" },
      { href: SOCIAL_GROUPS[0].links[2].href, Icon: FaYoutube, color: "#ff3b3b", label: "YouTube" },
      { href: SOCIAL_GROUPS[0].links[0].href, Icon: FaWhatsapp, color: "#25D366", label: "WhatsApp" },
    ];
    return (
      <Box bg={c.navy} c="white" style={{ fontSize: 12.5, fontWeight: 500 }}>
        <Container size={1500} px="md" py={7}>
          <Group justify="space-between" wrap="nowrap" gap="lg">
            <Group gap={12} wrap="nowrap" visibleFrom="lg" style={{ whiteSpace: "nowrap" }}>
              <span>{t("topA")}</span>
              {sep}
              <span>{t("topB")}</span>
              {sep}
              <span>{t("topC")}</span>
            </Group>

            <Group gap={20} wrap="nowrap" style={{ whiteSpace: "nowrap" }}>
              <Menu shadow="md" width={230} position="bottom-start">
                <Menu.Target>
                  <UnstyledButton style={{ color: "#fff", display: "flex", alignItems: "center", gap: 8, fontSize: 12.5, fontWeight: 600 }}>
                    <span style={{ fontSize: 16 }}>{weatherData ? getWeatherIcon(weatherData.weather_code) : "🌡️"}</span>
                    <span>{weatherData ? `${Math.round(weatherData.temperature_2m)}°C` : "--"}</span>
                    <span>{cityLabel(selectedCity)}</span>
                  </UnstyledButton>
                </Menu.Target>
                <Menu.Dropdown style={{ maxHeight: 320, overflowY: "auto" }}>
                  {WEATHER_CITIES.map((x) => (
                    <Menu.Item
                      key={x.name}
                      onClick={() => setSelectedCity(x)}
                      style={{ fontWeight: selectedCity.name === x.name ? 700 : 400, color: selectedCity.name === x.name ? ACCENT : undefined }}
                    >
                      {selectedLang === "hi" ? `${x.hi} (${x.state})` : x.name}
                    </Menu.Item>
                  ))}
                </Menu.Dropdown>
              </Menu>
              <Group gap={6} wrap="nowrap" visibleFrom="xs">
                <IconCalendar size={15} />
                <span>{dateStr}</span>
              </Group>
              <Group gap={6} wrap="nowrap" visibleFrom="sm">
                <IconClock size={15} />
                <span>{timeStr}</span>
              </Group>
            </Group>

            <Group gap={8} wrap="nowrap" visibleFrom="md">
              {social.map(({ href, Icon, color, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  style={{ color, display: "flex", alignItems: "center", justifyContent: "center", width: 22, height: 22 }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </Group>
          </Group>
        </Container>
      </Box>
    );
  };

  const renderLogoHeader = () => (
    <Box bg={c.header} style={{ position: "relative", overflow: "hidden" }}>
      <Container size={1500} px="md" py={14}>
        <Group justify="space-between" wrap="nowrap" gap="lg">
          <UnstyledButton onClick={() => goCategory("all")} style={{ flexShrink: 0 }}>
            <Group gap={12} wrap="nowrap">
              <Box
                style={{
                  width: 58,
                  height: 58,
                  borderRadius: "50%",
                  background: ACCENT,
                  color: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 0 0 3px #fff, 0 0 0 5px " + ACCENT,
                }}
              >
                <IconWorld size={36} stroke={1.6} />
              </Box>
              <Box>
                <div
                  className="fz-head"
                  style={{ fontSize: "clamp(28px, 4vw, 46px)", fontWeight: 800, letterSpacing: -2, lineHeight: 1, color: c.text }}
                >
                  Fastz<span style={{ color: ACCENT }}>live</span>
                </div>
                <div className="fz-head" style={{ fontSize: 13, fontWeight: 600, color: c.text, marginTop: 5, whiteSpace: "nowrap" }}>
                  {t("tagline1")} <span style={{ opacity: 0.4, margin: "0 6px" }}>|</span> {t("tagline2")}{" "}
                  <span style={{ opacity: 0.4, margin: "0 6px" }}>|</span> {t("tagline3")}
                </div>
              </Box>
            </Group>
          </UnstyledButton>

          <Box visibleFrom="md" style={{ textAlign: "center", flex: 1 }}>
            <div className="fz-head" style={{ fontSize: "clamp(20px, 2.2vw, 30px)", fontWeight: 800, color: c.text, lineHeight: 1.2 }}>
              {t("headline")}
            </div>
            <div className="fz-head" style={{ fontSize: "clamp(14px, 1.4vw, 18px)", fontWeight: 600, color: c.text, marginTop: 2 }}>
              {t("headlineSub")}
            </div>
          </Box>

          <Box
            visibleFrom="lg"
            className="fz-banner"
            style={{
              flexShrink: 0,
              width: 340,
              height: 82,
              background: "linear-gradient(105deg, #e30613 0%, #9d000c 100%)",
              color: "#fff",
              padding: "10px 24px 10px 64px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              borderRadius: 8,
            }}
          >
            <div style={{ fontFamily: "'Dancing Script', cursive", fontWeight: 700, fontSize: 23, lineHeight: 1.1, fontStyle: "italic" }}>
              Fastest News
            </div>
            <div style={{ fontFamily: "'Dancing Script', cursive", fontWeight: 700, fontSize: 23, lineHeight: 1.1, fontStyle: "italic", paddingLeft: 24 }}>
              Live Updates
            </div>
          </Box>
        </Group>
      </Container>
    </Box>
  );

  const renderNav = () => (
    <Box bg={c.header} pb={10}>
      <Container size={1500} px="md">
        <div style={{ background: "#0a0a0a", borderRadius: 8, display: "flex", alignItems: "stretch", overflow: "hidden" }}>
          <Menu shadow="md" width={220} position="bottom-start">
            <Menu.Target>
              <UnstyledButton
                className="fz-navitem"
                style={{ color: "#fff", padding: "0 18px", display: "flex", alignItems: "center", gap: 8, fontWeight: 700, fontSize: 15, flexShrink: 0 }}
              >
                <IconMenu2 size={20} /> {t("menu")}
              </UnstyledButton>
            </Menu.Target>
            <Menu.Dropdown>
              {[...NAV_ITEMS.filter((n) => n.key !== "all"), ...EXTRA_CATS].map((cat: any) => (
                <Menu.Item key={cat.key} onClick={() => goCategory(cat.key)}>
                  {selectedLang === "hi" ? cat.hi : cat.en}
                </Menu.Item>
              ))}
            </Menu.Dropdown>
          </Menu>

          <div className="fz-nav" style={{ display: "flex", flex: 1, overflowX: "auto", minWidth: 0 }}>
            {NAV_ITEMS.map(({ key, Icon, en, hi, caret }) => {
              const active = activeCategory === key && !selectedNews;
              return (
                <UnstyledButton
                  key={key}
                  onClick={() => goCategory(key)}
                  className="fz-navitem"
                  style={{
                    padding: "13px 16px",
                    display: "flex",
                    alignItems: "center",
                    gap: 7,
                    color: "#fff",
                    fontWeight: 700,
                    fontSize: 15,
                    whiteSpace: "nowrap",
                    background: active ? ACCENT : "transparent",
                    fontFamily: HEAD_FONT,
                  }}
                >
                  <Icon size={19} />
                  {selectedLang === "hi" ? hi : en}
                  {caret && <IconChevronDown size={13} style={{ opacity: 0.8 }} />}
                </UnstyledButton>
              );
            })}
          </div>

          <Group gap={4} wrap="nowrap" px={10} style={{ flexShrink: 0 }}>
            <Menu shadow="md" width={210} position="bottom-end">
              <Menu.Target>
                <ActionIcon variant="subtle" color="gray" size="lg" aria-label="Language" loading={translating || bodyTranslating}>
                  <IconLanguage size={20} color="#fff" />
                </ActionIcon>
              </Menu.Target>
              <Menu.Dropdown>
                {LANGUAGES.map((lang) => (
                  <Menu.Item
                    key={lang.code}
                    onClick={() => setSelectedLang(lang.code)}
                    style={{
                      fontWeight: selectedLang === lang.code ? 700 : 400,
                      color: selectedLang === lang.code ? ACCENT : undefined,
                    }}
                  >
                    {lang.native} ({lang.label})
                  </Menu.Item>
                ))}
              </Menu.Dropdown>
            </Menu>
            <ActionIcon variant="subtle" size="lg" onClick={toggleDarkMode} aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}>
              {isDarkMode ? <IconSun size={20} color="#f59e0b" /> : <IconMoon size={20} color="#fff" />}
            </ActionIcon>
            <ActionIcon variant="subtle" size="lg" onClick={() => setShowSearch((s) => !s)} aria-label="Search">
              {showSearch ? <IconX size={20} color="#fff" /> : <IconSearch size={20} color="#fff" />}
            </ActionIcon>
          </Group>
        </div>

        {showSearch && (
          <Box mt={10}>
            <Group gap={8} wrap="nowrap">
              <TextInput
                style={{ flex: 1 }}
                autoFocus
                placeholder={t("searchPlaceholder")}
                leftSection={<IconSearch size={16} color={c.sub} />}
                radius="xl"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.currentTarget.value);
                  if (selectedNews) clearNews();
                }}
                styles={{ input: { background: c.input, color: c.text, border: `1px solid ${c.border}` } }}
              />
              {searchQuery && (
                <Button
                  variant="light"
                  color="red"
                  radius="xl"
                  onClick={() => {
                    setSearchQuery("");
                    setShowSearch(false);
                  }}
                >
                  {t("clearSearch")}
                </Button>
              )}
            </Group>
            {q && (
              <Text size="xs" c={c.sub} mt={6}>
                {t("searchResults")}: {filteredNews.length} · {t("totalNews")}: {news.length}
              </Text>
            )}
          </Box>
        )}
      </Container>
    </Box>
  );

  const ShareRow = () => {
    const text = encodeURIComponent(selectedNews ? getTitle(selectedNews) : BRAND_NAME);
    const url = encodeURIComponent(shareUrl());
    const btn: CSSProperties = {
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      padding: "8px 14px",
      borderRadius: 999,
      border: `1px solid ${c.border}`,
      background: c.card,
      color: c.text,
      fontSize: 13,
      fontWeight: 600,
      textDecoration: "none",
      cursor: "pointer",
    };
    return (
      <Group gap={8} wrap="wrap">
        <Text size="sm" fw={600} c={c.sub}>
          {t("share")}
        </Text>
        <a style={btn} href={`https://wa.me/?text=${text}%20${url}`} target="_blank" rel="noopener noreferrer">
          <FaWhatsapp size={16} color="#25D366" /> WhatsApp
        </a>
        <a style={btn} href={`https://twitter.com/intent/tweet?text=${text}&url=${url}`} target="_blank" rel="noopener noreferrer">
          <RiTwitterXLine size={15} /> X
        </a>
        <a style={btn} href={`https://www.facebook.com/sharer/sharer.php?u=${url}`} target="_blank" rel="noopener noreferrer">
          <FaFacebookF size={14} color="#1877F2" /> Facebook
        </a>
        <button style={btn} onClick={copyLink} type="button">
          {copied ? <IconCheck size={16} color="#16a34a" /> : <IconLink size={16} />} {copied ? t("copied") : t("copyLink")}
        </button>
      </Group>
    );
  };

  const renderShareCircles = () => {
    const text = encodeURIComponent(selectedNews ? getTitle(selectedNews) : BRAND_NAME);
    const url = encodeURIComponent(shareUrl());
    const circle = (bg: string): CSSProperties => ({
      width: 32,
      height: 32,
      borderRadius: "50%",
      background: bg,
      color: "#fff",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      border: "none",
      cursor: "pointer",
      textDecoration: "none",
      padding: 0,
    });
    return (
      <Group gap={8} wrap="wrap">
        <a className="fz-sharec" aria-label="Facebook" style={circle("#1877F2")} href={`https://www.facebook.com/sharer/sharer.php?u=${url}`} target="_blank" rel="noopener noreferrer">
          <FaFacebookF size={14} />
        </a>
        <a className="fz-sharec" aria-label="X" style={circle("#0f172a")} href={`https://twitter.com/intent/tweet?text=${text}&url=${url}`} target="_blank" rel="noopener noreferrer">
          <RiTwitterXLine size={14} />
        </a>
        <a className="fz-sharec" aria-label="WhatsApp" style={circle("#25D366")} href={`https://wa.me/?text=${text}%20${url}`} target="_blank" rel="noopener noreferrer">
          <FaWhatsapp size={16} />
        </a>
        <a className="fz-sharec" aria-label="Telegram" style={circle("#229ED9")} href={`https://t.me/share/url?url=${url}&text=${text}`} target="_blank" rel="noopener noreferrer">
          <FaTelegramPlane size={15} />
        </a>
        <button className="fz-sharec" aria-label={t("copyLink")} type="button" style={circle(copied ? "#16a34a" : "#64748b")} onClick={copyLink}>
          {copied ? <IconCheck size={15} /> : <IconLink size={15} />}
        </button>
      </Group>
    );
  };

  const renderLike = () => (
    <Stack gap={6}>
      <Group gap={10} wrap="nowrap">
        <Button
          variant={isLiked ? "filled" : "light"}
          color="red"
          radius="xl"
          loading={liking}
          disabled={likesLoading}
          leftSection={<IconHeart size={18} fill={isLiked ? "#fff" : "none"} />}
          onClick={toggleLike}
        >
          {isLiked ? t("liked") : t("like")} · {likeCount}
        </Button>
      </Group>
      {actionError && (
        <Text size="xs" c="red">
          {t("saveFailed")}
        </Text>
      )}
    </Stack>
  );

  const renderComments = () => (
    <Box mt={44} id="comments">
      <Group gap={8} mb="md" wrap="nowrap">
        <IconMessageCircle size={24} color={ACCENT} />
        <Title order={3} className="fz-head" c={c.text} style={{ fontSize: 26, fontWeight: 700 }}>
          {t("comments")} ({comments.length})
        </Title>
      </Group>

      <Paper p="md" radius="md" withBorder bg={c.card} style={{ borderColor: c.border }}>
        <TextInput
          placeholder={t("commentName")}
          value={commentName}
          maxLength={40}
          onChange={(e) => setCommentName(e.currentTarget.value)}
          radius="sm"
          mb={8}
          styles={{ input: { background: c.input, color: c.text, borderColor: c.border } }}
        />
        <Textarea
          placeholder={t("commentPlaceholder")}
          value={commentText}
          maxLength={1000}
          minRows={3}
          autosize
          onChange={(e) => setCommentText(e.currentTarget.value)}
          radius="sm"
          styles={{ input: { background: c.input, color: c.text, borderColor: c.border } }}
        />
        <Group justify="space-between" mt={10} wrap="nowrap">
          <Text size="xs" c="red">
            {actionError ? t("saveFailed") : ""}
          </Text>
          <Button
            color="red"
            radius="sm"
            loading={posting}
            disabled={!commentText.trim()}
            rightSection={<IconSend size={16} />}
            onClick={postComment}
          >
            {t("postComment")}
          </Button>
        </Group>
      </Paper>

      <Stack gap="sm" mt="md">
        {commentsLoading ? (
          <Group gap={8} justify="center" py="md">
            <Loader size="xs" color={ACCENT} />
            <Text size="sm" c={c.sub}>
              {t("commentsLoading")}
            </Text>
          </Group>
        ) : comments.length === 0 ? (
          <Text size="sm" c={c.sub} ta="center" py="md">
            {t("noComments")}
          </Text>
        ) : (
          comments.map((cm, i) => (
            <Paper key={cm.id || cm._id || i} p="sm" radius="md" withBorder bg={c.card} style={{ borderColor: c.border }}>
              <Group gap={10} wrap="nowrap" align="flex-start">
                <span
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    background: ACCENT,
                    color: "#fff",
                    fontWeight: 800,
                    fontSize: 16,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {(cm.name || "G").trim().charAt(0).toUpperCase()}
                </span>
                <Box style={{ minWidth: 0, flex: 1 }}>
                  <Group gap={8} wrap="wrap" mb={2}>
                    <Text size="sm" fw={700} c={c.text}>
                      {cm.name || "Guest"}
                    </Text>
                    <Text size="xs" c={c.sub}>
                      {commentTime(cm)
                        ? new Date(commentTime(cm)).toLocaleString(dateLocale, {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })
                        : ""}
                    </Text>
                  </Group>
                  <Text size="sm" c={c.readText} style={{ lineHeight: 1.6, whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
                    {cm.text}
                  </Text>
                </Box>
              </Group>
            </Paper>
          ))
        )}
      </Stack>
    </Box>
  );

  const SocialCard = () => (
    <Paper p="md" radius="md" withBorder bg={c.card} style={{ borderColor: c.border }}>
      <Text className="fz-head" fw={700} size="lg" c={c.text} mb="sm">
        {t("follow")}
      </Text>
      <Stack gap="md">
        {SOCIAL_GROUPS.map((g, gi) => (
          <Box key={g.title || `social-${gi}`}>
            {g.title && (
              <Text size="sm" fw={600} c={c.sub} mb={8}>
                {g.title}
              </Text>
            )}
            <SimpleGrid cols={4} spacing="xs">
              {g.links.map(({ label, href, color, darkColor, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 6,
                    padding: "10px 4px",
                    borderRadius: 10,
                    background: c.input,
                    color: isDarkMode && darkColor ? darkColor : color,
                    textDecoration: "none",
                  }}
                >
                  <Icon size={24} />
                  <span style={{ fontSize: 11, color: c.text, textAlign: "center", lineHeight: 1.2 }}>{label}</span>
                </a>
              ))}
            </SimpleGrid>
          </Box>
        ))}
      </Stack>
    </Paper>
  );

  const PromoCard = ({ title, sub, cta }: { title: string; sub?: string; cta?: string }) => (
    <div className="fz-promo">
      <div className="fz-promo-title">{title}</div>
      {sub && <div style={{ fontSize: 13, opacity: 0.9, marginTop: 8, lineHeight: 1.5 }}>{sub}</div>}
      {cta && (
        <div className="fz-promo-pill">
          {cta} <IconArrowRight size={14} />
        </div>
      )}
    </div>
  );

  const WeatherWidget = () => (
    <Paper p="md" radius="md" withBorder bg={c.card} style={{ borderColor: c.border }}>
      <Group justify="space-between" mb="xs">
        <Text className="fz-head" fw={700} size="sm" c={c.text}>
          {t("weather")}
        </Text>
        <Menu shadow="md" width={200} position="bottom-end">
          <Menu.Target>
            <UnstyledButton style={{ fontSize: 12, color: c.sub, display: "flex", alignItems: "center", gap: 4 }}>
              <IconMapPin size={12} /> {selectedCity.hi || selectedCity.name}
              <IconChevronDown size={12} />
            </UnstyledButton>
          </Menu.Target>
          <Menu.Dropdown style={{ maxHeight: 300, overflowY: "auto" }}>
            {WEATHER_CITIES.map((city) => (
              <Menu.Item
                key={city.name}
                onClick={() => setSelectedCity(city)}
                style={{ fontWeight: selectedCity.name === city.name ? 700 : 400 }}
              >
                {selectedLang === "hi" ? `${city.hi} (${city.state})` : city.name}
              </Menu.Item>
            ))}
          </Menu.Dropdown>
        </Menu>
      </Group>
      <Stack align="center" gap={4}>
        <Text style={{ fontSize: 40, lineHeight: 1 }}>{weatherData ? getWeatherIcon(weatherData.weather_code) : "🌡️"}</Text>
        <Text fw={800} style={{ fontSize: 32, color: c.text, lineHeight: 1.1 }}>
          {weatherData ? `${Math.round(weatherData.temperature_2m)}°C` : "--"}
        </Text>
        <Text size="sm" c={c.sub}>
          {weatherData ? getWeatherText(weatherData.weather_code) : ""}
        </Text>
        <Group gap={12} mt={6} wrap="wrap" justify="center">
          <Text size="xs" c={c.sub}>
            {t("humidity")}: {weatherData?.relative_humidity_2m ?? "--"}%
          </Text>
          <Text size="xs" c={c.sub}>
            {t("wind")}: {weatherData?.wind_speed_10m ?? "--"} km/h
          </Text>
        </Group>
        {lastWeatherUpdate && (
          <Text size="xs" c={c.sub} mt={4}>
            {t("updated")}: {lastWeatherUpdate.toLocaleTimeString(dateLocale, { hour: "2-digit", minute: "2-digit" })}
          </Text>
        )}
      </Stack>
    </Paper>
  );

  const RashifalWidget = () => (
    <Paper p={0} radius="md" withBorder bg={c.card} style={{ borderColor: c.border, overflow: "hidden" }}>
      <div className="fz-rashifal" style={{ borderRadius: 0 }}>
        <Text className="fz-head" fw={800} style={{ fontSize: 20, color: "#fff" }}>
          {t("rashifal")}
        </Text>
        <Text style={{ fontSize: 42, marginTop: 8 }}>🔮</Text>
        <Text style={{ fontSize: 12, color: "#c7d2fe", marginTop: 6 }}>
          {now ? now.toLocaleDateString(dateLocale, { day: "2-digit", month: "long", year: "numeric" }) : ""}
        </Text>
      </div>
      <div style={{ padding: 12 }}>
        <Text size="xs" c={c.sub} lineClamp={2}>
          {news[0] ? getTitle(news[0]) : ""}
        </Text>
      </div>
    </Paper>
  );

  // ─── Footer ─────────────────────────────────────────────────────────────
  const renderFooter = () => (
    <Box component="footer" mt={40} style={{ background: isDarkMode ? "#070b12" : "#0b1220", color: "#e2e8f0" }}>
      <Container size={1500} px="md" py={36}>
        <Grid gutter="xl">
          <Grid.Col span={{ base: 12, md: 4 }}>
            <Group gap={10} mb="sm" wrap="nowrap">
              <Box
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: "50%",
                  background: ACCENT,
                  color: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <IconWorld size={28} stroke={1.6} />
              </Box>
              <div>
                <div className="fz-head" style={{ fontSize: 30, fontWeight: 800, letterSpacing: -1, lineHeight: 1 }}>
                  Fastz<span style={{ color: ACCENT }}>live</span>
                </div>
                <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 4 }}>
                  {t("tagline1")} · {t("tagline2")} · {t("tagline3")}
                </div>
              </div>
            </Group>
            <Text size="sm" style={{ color: "#94a3b8", lineHeight: 1.7 }}>
              {t("footerAbout")}
            </Text>
            <Group gap={10} mt="md" wrap="wrap">
              {SOCIAL_GROUPS[0].links.slice(0, 6).map(({ label, href, color, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    background: "rgba(255,255,255,.08)",
                    color,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Icon size={17} />
                </a>
              ))}
            </Group>
          </Grid.Col>

          <Grid.Col span={{ base: 6, md: 2.5 }}>
            <Text className="fz-head" fw={800} mb="sm" style={{ color: "#fff", fontSize: 17 }}>
              {t("footerQuickLinks")}
            </Text>
            {NAV_ITEMS.slice(0, 7).map((n) => (
              <UnstyledButton key={n.key} onClick={() => goCategory(n.key)} className="fz-footer-link">
                {selectedLang === "hi" ? n.hi : n.en}
              </UnstyledButton>
            ))}
          </Grid.Col>

          <Grid.Col span={{ base: 6, md: 2.5 }}>
            <Text className="fz-head" fw={800} mb="sm" style={{ color: "#fff", fontSize: 17 }}>
              {t("footerCategories")}
            </Text>
            {[...NAV_ITEMS.slice(7), ...EXTRA_CATS].map((n: any) => (
              <UnstyledButton key={n.key} onClick={() => goCategory(n.key)} className="fz-footer-link">
                {selectedLang === "hi" ? n.hi : n.en}
              </UnstyledButton>
            ))}
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 3 }}>
            <Text className="fz-head" fw={800} mb="sm" style={{ color: "#fff", fontSize: 17 }}>
              {t("footerFollow")}
            </Text>
            <Text size="sm" style={{ color: "#94a3b8", lineHeight: 1.7, marginBottom: 10 }}>
              {t("yourNewsDesc")}
            </Text>
            <Button
              component="a"
              href="https://whatsapp.com/channel/0029VbFdR5mJJhzSXcOFW43i"
              target="_blank"
              rel="noopener noreferrer"
              color="green"
              radius="xl"
              leftSection={<FaWhatsapp size={18} />}
              style={{ background: "#25D366" }}
            >
              Join WhatsApp Channel
            </Button>
          </Grid.Col>
        </Grid>

        <Divider my="xl" color="rgba(255,255,255,.12)" />

        <Group justify="space-between" wrap="wrap" gap="sm">
          <Text size="xs" style={{ color: "#94a3b8" }}>
            © {new Date().getFullYear()} {BRAND_NAME}. {t("footerRights")}.
          </Text>
          <Text size="xs" style={{ color: "#94a3b8" }}>
            {t("footerMade")}
          </Text>
        </Group>
      </Container>
    </Box>
  );

  // ─── All-news page buttons (all published news) ─────────────────────────
  const renderAllNewsPager = () => {
    const total = allNewsTotalPages;
    const pages: number[] = [];
    const maxShow = 7;
    let start = Math.max(1, currentPage - 3);
    let end = Math.min(total, start + maxShow - 1);
    if (end - start + 1 < maxShow) start = Math.max(1, end - maxShow + 1);
    for (let i = start; i <= end; i++) pages.push(i);
    return (
      <Box mt="xl">
        <Group justify="space-between" mb="sm" wrap="wrap">
          <Group gap={8} wrap="nowrap">
            <span className="fz-section-tab">{t("allNews")}</span>
            <Text size="sm" c={c.sub}>
              {t("totalNews")}: {news.length}
            </Text>
          </Group>
          <Group gap={6} wrap="wrap">
            {NAV_ITEMS.map((n) => (
              <UnstyledButton
                key={n.key}
                className="fz-catbtn"
                data-active={activeCategory === n.key ? "true" : "false"}
                onClick={() => goCategory(n.key)}
              >
                {selectedLang === "hi" ? n.hi : n.en}
              </UnstyledButton>
            ))}
          </Group>
        </Group>

        <Paper p="md" radius="md" withBorder bg={c.card} style={{ borderColor: c.border }}>
          <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="md">
            {allNewsPageItems.map((item) => (
              <Paper
                key={getUid(item)}
                {...clickable(item)}
                className="fz-click"
                p="sm"
                radius="md"
                withBorder
                bg={c.bg}
                style={{ borderColor: c.border }}
              >
                <NewsImage src={getImageSrc(item)} title={getRawTitle(item)} ratio="16 / 10" radius={6} letterSize={40} />
                <Text className="fz-hl fz-head" fw={700} mt="sm" lineClamp={3} c={c.text} style={{ fontSize: 16, lineHeight: 1.35 }}>
                  {getTitle(item)}
                </Text>
                <Box mt={8}>{metaLine(item)}</Box>
              </Paper>
            ))}
          </SimpleGrid>

          {news.length === 0 && (
            <Text size="sm" c={c.sub} ta="center" py="lg">
              {t("noNews")}
            </Text>
          )}

          <Group justify="center" mt="lg" gap={6} wrap="wrap">
            <button
              type="button"
              className="fz-pagebtn"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              aria-label="Previous page"
            >
              <IconChevronLeft size={16} />
            </button>
            {start > 1 && (
              <>
                <button type="button" className="fz-pagebtn" onClick={() => setCurrentPage(1)}>
                  1
                </button>
                {start > 2 && <span style={{ color: c.sub, padding: "0 4px" }}>…</span>}
              </>
            )}
            {pages.map((p) => (
              <button
                key={p}
                type="button"
                className="fz-pagebtn"
                data-active={currentPage === p ? "true" : "false"}
                onClick={() => setCurrentPage(p)}
              >
                {p}
              </button>
            ))}
            {end < total && (
              <>
                {end < total - 1 && <span style={{ color: c.sub, padding: "0 4px" }}>…</span>}
                <button type="button" className="fz-pagebtn" onClick={() => setCurrentPage(total)}>
                  {total}
                </button>
              </>
            )}
            <button
              type="button"
              className="fz-pagebtn"
              onClick={() => setCurrentPage((p) => Math.min(total, p + 1))}
              disabled={currentPage === total}
              aria-label="Next page"
            >
              <IconChevronRight size={16} />
            </button>
          </Group>
        </Paper>
      </Box>
    );
  };

  if (loading) {
    return (
      <Center h="100vh" bg={c.bg}>
        <style>{globalCss}</style>
        <Stack align="center" gap="md">
          <Loader size="lg" color={ACCENT} />
          <Text size="sm" c={c.sub} fw={500}>
            {t("loading")}
          </Text>
        </Stack>
      </Center>
    );
  }

  if (error) {
    return (
      <Container size="sm" py={80}>
        <Alert color="red" title="Error" radius="md">
          {error}
        </Alert>
      </Container>
    );
  }

  // ═══════════════════════ DETAIL VIEW ═══════════════════════════════════════
  if (selectedNews) {
    const item = selectedNews;
    const body = getFullBody(item);
    const paragraphs = body.split(/\n+/).filter((p) => p.trim());
    const origin = getOriginalLink(item);
    const related = news.filter((n) => getUid(n) !== getUid(item)).slice(0, 4);
    const latestSide = news.filter((n) => getUid(n) !== getUid(item)).slice(0, 6);
    const lede = getExcerpt(item).replace(/\n+/g, " ").slice(0, 300);
    const catLabel = CAT_LABELS[getCategoryKey(item)]?.[selectedLang === "hi" ? "hi" : "en"] || badgeText(item);
    const timeStr = getItemDate(item).toLocaleTimeString(dateLocale, { hour: "2-digit", minute: "2-digit", hour12: true }).toUpperCase();

    const alsoRead: Record<number, any> = {};
    if (related[0] && paragraphs.length > 0) alsoRead[Math.min(1, paragraphs.length - 1)] = related[0];
    if (related[1] && paragraphs.length > 3) alsoRead[3] = related[1];

    const renderPara = (p: string, i: number) => {
      if (i === 0) {
        const m = p.match(/^(.{15,160}?[:।.!?])(\s|$)/);
        if (m) {
          return (
            <>
              <strong style={{ color: c.text, fontWeight: 700 }}>{m[1]}</strong>
              {p.slice(m[1].length)}
            </>
          );
        }
      }
      return p;
    };

    const pillBtn: CSSProperties = {
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      padding: "6px 14px",
      borderRadius: 999,
      border: `1px solid ${c.border}`,
      background: c.card,
      color: c.text,
      fontSize: 12.5,
      fontWeight: 600,
      textDecoration: "none",
      cursor: "pointer",
    };

    return (
      <Box className="fz-root" bg={c.bg} style={{ minHeight: "100vh" }}>
        <style>{globalCss}</style>
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, height: 3, zIndex: 300 }}>
          <div style={{ height: "100%", width: `${progress}%`, background: ACCENT, transition: "width .1s linear" }} />
        </div>
        {renderTopBar()}
        {renderLogoHeader()}
        {renderNav()}

        <Container size={1400} px="md" py={{ base: 16, md: 24 }}>
          <Grid>
            <Grid.Col span={{ base: 12, lg: 8.5 }}>
              <Box style={{ background: c.card, border: `1px solid ${c.border}`, borderRadius: 10, padding: "20px 22px" }}>
                <Group gap={6} wrap="wrap" mb="sm" style={{ fontSize: 12.5, color: c.sub }}>
                  <UnstyledButton onClick={() => goCategory("all")} style={{ color: c.sub, fontSize: 12.5, display: "flex", alignItems: "center", gap: 4 }}>
                    <IconHome size={14} /> {t("home")}
                  </UnstyledButton>
                  <IconChevronRight size={12} />
                  <UnstyledButton onClick={() => goCategory(getCategoryKey(item))} style={{ color: c.sub, fontSize: 12.5 }}>
                    {t("newsBreadcrumb")}
                  </UnstyledButton>
                  <IconChevronRight size={12} />
                  <UnstyledButton onClick={() => goCategory(getCategoryKey(item))} style={{ color: c.sub, fontSize: 12.5 }}>
                    {catLabel}
                  </UnstyledButton>
                  <IconChevronRight size={12} />
                  <Text component="span" lineClamp={1} style={{ fontSize: 12.5, color: c.sub, maxWidth: 360 }}>
                    {getTitle(item)}
                  </Text>
                </Group>

                <Divider color={c.border} mb="md" />

                <Title
                  order={1}
                  className="fz-head"
                  mb="sm"
                  style={{ fontSize: "clamp(1.6rem, 3.6vw, 2.35rem)", fontWeight: 800, lineHeight: 1.28, color: c.text, letterSpacing: -0.3 }}
                >
                  {getTitle(item)}
                </Title>

                {lede && (
                  <Text className="fz-head" mb="md" style={{ fontSize: 17, lineHeight: 1.65, color: c.sub }}>
                    {lede}
                    {lede.length >= 300 ? "…" : ""}
                  </Text>
                )}

                <Group justify="space-between" align="center" wrap="wrap" gap="sm" mb="md">
                  <Group gap={10} wrap="nowrap">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/logo.jpeg"
                      alt={BRAND_NAME}
                      style={{ width: 38, height: 38, borderRadius: "50%", objectFit: "cover", flexShrink: 0, background: c.input }}
                    />
                    <Box style={{ minWidth: 0 }}>
                      <Group gap={10} wrap="wrap">
                        <Text size="sm" fw={700} c={c.text} style={{ textDecoration: "underline", textUnderlineOffset: 3 }}>
                          {t("byline")}
                        </Text>
                        <Text size="xs" c={c.sub}>
                          {t("publishedAt")}: {fmtDate(item, true)}, {timeStr} IST
                        </Text>
                      </Group>
                      <Group gap={10} wrap="wrap" mt={2}>
                        <Group gap={4} wrap="nowrap">
                          <IconClock size={13} color={c.sub} />
                          <Text size="xs" c={c.sub}>
                            {readMinutes(item)} {t("readTime")}
                          </Text>
                        </Group>
                        <Group gap={4} wrap="nowrap">
                          <IconHeart size={13} color={c.sub} />
                          <Text size="xs" c={c.sub}>
                            {likeCount} {t("likes")}
                          </Text>
                        </Group>
                        <Group gap={4} wrap="nowrap">
                          <IconMessageCircle size={13} color={c.sub} />
                          <Text size="xs" c={c.sub}>
                            {comments.length} {t("comments")}
                          </Text>
                        </Group>
                      </Group>
                    </Box>
                  </Group>

                  <Group gap={8} wrap="wrap">
                    <a style={pillBtn} href={SOCIAL_GROUPS[0].links[0].href} target="_blank" rel="noopener noreferrer">
                      <FaWhatsapp size={15} color="#25D366" /> {t("followUs")}
                    </a>
                    <button style={pillBtn} type="button" onClick={copyLink}>
                      {copied ? <IconCheck size={15} color="#16a34a" /> : <IconLink size={15} />} {copied ? t("copied") : t("copyLink")}
                    </button>
                  </Group>
                </Group>

                <Box mb={6} style={{ borderRadius: 6, overflow: "hidden" }}>
                  <NewsImage src={getImageSrc(item)} title={getRawTitle(item)} ratio="16 / 9" radius={6} letterSize="clamp(4rem, 14vw, 9rem)" />
                </Box>
                <Text size="xs" c={c.sub} mb="md" lineClamp={2}>
                  {getTitle(item)} · {fmtDate(item)}
                </Text>

                <Group justify="space-between" align="center" wrap="wrap" gap="sm" mb="lg">
                  {renderShareCircles()}
                  {renderLike()}
                </Group>

                {bodyTranslating && selectedLang !== "en" && !bodyCache[getUid(item) + "_" + selectedLang] && (
                  <Group gap={8} mb="md">
                    <Loader size="xs" color={ACCENT} />
                    <Text size="sm" c={c.sub}>
                      {t("translatingArticle")}
                    </Text>
                  </Group>
                )}

                <Box>
                  {paragraphs.map((p, i) => (
                    <Box key={i}>
                      <Text
                        component="p"
                        className="fz-head"
                        style={{
                          fontSize: 18,
                          lineHeight: 1.85,
                          color: c.readText,
                          margin: "0 0 1.1em",
                        }}
                      >
                        {renderPara(p, i)}
                      </Text>

                      {alsoRead[i] && (
                        <Box {...clickable(alsoRead[i])} className="fz-click" style={{ margin: "0.4em 0 1.4em" }}>
                          <Group gap={10} wrap="nowrap" mb={6}>
                            <Text size="sm" fw={800} c={c.text} className="fz-head" style={{ whiteSpace: "nowrap" }}>
                              {t("alsoRead")}:
                            </Text>
                            <div style={{ flex: 1, height: 1, background: c.text, opacity: 0.55 }} />
                          </Group>
                          <Text
                            className="fz-hl fz-head"
                            fw={700}
                            style={{ color: ACCENT, fontSize: 15.5, lineHeight: 1.5, textDecoration: "underline", textUnderlineOffset: 3 }}
                          >
                            {getTitle(alsoRead[i])}
                          </Text>
                        </Box>
                      )}
                    </Box>
                  ))}
                </Box>

                <Box my="lg">
                  <CeoBadge />
                </Box>

                {origin && (
                  <Button
                    component="a"
                    href={origin}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="light"
                    color="red"
                    radius="md"
                    leftSection={<IconExternalLink size={16} />}
                    mt="sm"
                  >
                    {t("original")}
                  </Button>
                )}

                <Divider my="xl" color={c.border} />
                <ShareRow />

                {renderComments()}

                {related.length > 0 && (
                  <Box mt={56}>
                    <Title order={3} className="fz-head" mb="lg" c={c.text} style={{ fontSize: 26, fontWeight: 700 }}>
                      {t("moreNews")}
                    </Title>
                    <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
                      {related.map((n) => (
                        <Paper key={getUid(n)} {...clickable(n)} className="fz-click" p="sm" radius="md" withBorder bg={c.card} style={{ borderColor: c.border }}>
                          <Group wrap="nowrap" gap="sm" align="flex-start">
                            <NewsImage src={getImageSrc(n)} title={getRawTitle(n)} w={96} h={80} radius={8} letterSize={34} />
                            <Box style={{ minWidth: 0 }}>
                              <Text className="fz-hl fz-head" fw={600} lineClamp={3} c={c.text} style={{ lineHeight: 1.35, fontSize: 16 }}>
                                {getTitle(n)}
                              </Text>
                              <Text size="xs" c={c.sub} mt={4}>
                                {getTimeAgo(n)}
                              </Text>
                            </Box>
                          </Group>
                        </Paper>
                      ))}
                    </SimpleGrid>
                  </Box>
                )}
              </Box>
            </Grid.Col>

            <Grid.Col span={{ base: 12, lg: 3.5 }}>
              <div className="fz-side-sticky">
                <Stack gap="md">
                  <WeatherWidget />

                  <Paper p="md" radius="md" withBorder bg={c.card} style={{ borderColor: c.border }}>
                    <Text className="fz-head" fw={800} c={c.text} style={{ fontSize: 22, lineHeight: 1.2 }}>
                      {t("latestNews")}
                    </Text>
                    <div style={{ width: 54, height: 3, background: ACCENT, margin: "6px 0 10px", borderRadius: 2 }} />
                    <Stack gap={0}>
                      {latestSide.map((n, i) => (
                        <Box key={getUid(n)}>
                          {i > 0 && <Divider color={c.border} />}
                          <Group {...clickable(n)} className="fz-click" wrap="nowrap" gap={10} align="flex-start" justify="space-between" py={10}>
                            <Box style={{ minWidth: 0, flex: 1 }}>
                              <Text className="fz-hl fz-head" fw={700} lineClamp={4} c={c.text} style={{ fontSize: 14.5, lineHeight: 1.45 }}>
                                {getTitle(n)}
                              </Text>
                              <Group gap={4} mt={6} wrap="nowrap">
                                <IconCalendar size={12} color={c.sub} />
                                <Text size="xs" c={c.sub}>
                                  {fmtDate(n)}
                                </Text>
                              </Group>
                            </Box>
                            <NewsImage src={getImageSrc(n)} title={getRawTitle(n)} w={74} h={62} radius={4} letterSize={26} />
                          </Group>
                        </Box>
                      ))}
                    </Stack>
                  </Paper>

                  <Box
                    style={{
                      background: "linear-gradient(160deg, #10246b 0%, #0b1a52 100%)",
                      color: "#fff",
                      borderRadius: 10,
                      padding: "18px 18px 20px",
                    }}
                  >
                    <Text className="fz-head" fw={800} style={{ fontSize: 21, lineHeight: 1.25, color: "#fff" }}>
                      {t("yourNews")}
                    </Text>
                    <Text size="sm" mt={8} style={{ color: "#c7d2fe", lineHeight: 1.55 }}>
                      {t("yourNewsDesc")}
                    </Text>
                    <UnstyledButton
                      onClick={() => goCategory("all")}
                      style={{
                        marginTop: 14,
                        background: "#fff",
                        color: "#0b1a52",
                        fontWeight: 700,
                        fontSize: 13.5,
                        padding: "9px 16px",
                        borderRadius: 6,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                      }}
                    >
                      {t("readAllNews")} <IconArrowRight size={15} />
                    </UnstyledButton>
                  </Box>

                  <SocialCard />
                </Stack>
              </div>
            </Grid.Col>
          </Grid>
        </Container>

        {renderFooter()}
      </Box>
    );
  }

  // ═══════════════════════ HOME VIEW ═════════════════════════════════════════

  return (
    <Box className="fz-root" bg={c.bg} style={{ minHeight: "100vh" }}>
      <style>{globalCss}</style>
      {renderTopBar()}
      {renderLogoHeader()}
      {renderNav()}

      <Container size={1500} px="md" py={{ base: 14, md: 22 }}>
        {tickerItems.length > 0 && (
          <Box
            mb="md"
            style={{
              background: c.card,
              border: `1px solid ${c.border}`,
              borderRadius: 8,
              display: "flex",
              alignItems: "center",
              overflow: "hidden",
            }}
          >
            <span
              className="fz-head"
              style={{
                background: ACCENT,
                color: "#fff",
                padding: "8px 16px",
                fontWeight: 700,
                fontSize: 14,
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              {t("breaking")}
            </span>
            <div style={{ overflow: "hidden", flex: 1 }}>
              <div className="fz-ticker" style={{ padding: "8px 0" }}>
                {[...tickerItems, ...tickerItems].map((item, i) => (
                  <span
                    key={i}
                    {...clickable(item)}
                    className="fz-click"
                    style={{
                      color: c.text,
                      fontSize: 14,
                      fontWeight: 600,
                      padding: "0 26px",
                      whiteSpace: "nowrap",
                      display: "inline-block",
                    }}
                  >
                    {getTitle(item)}
                  </span>
                ))}
              </div>
            </div>
          </Box>
        )}

        {/* ── Red banner ad strip ── */}
        <Box
          mb="md"
          style={{
            background: "linear-gradient(90deg, #e30613 0%, #b8000c 100%)",
            color: "#fff",
            borderRadius: 6,
            padding: "10px 18px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            overflow: "hidden",
          }}
        >
          <Text className="fz-head" fw={800} style={{ fontSize: 18, color: "#fff" }}>
            Fastzlive के न्यूज़लेटर से जुड़ें — हर खबर सबसे पहले
          </Text>
          <Group gap={8} wrap="nowrap">
            <Text size="sm" style={{ color: "#ffd7d7" }}>
              {t("tagline1")} · {t("tagline2")}
            </Text>
            <span
              className="fz-head"
              style={{ background: "#fff", color: ACCENT, fontWeight: 800, padding: "6px 14px", borderRadius: 4, fontSize: 13 }}
            >
              {t("subscribe")}
            </span>
          </Group>
        </Box>

        {/* ── "आज के मुख्य समाचार" headline ── */}
        <Box mb="md">
          <Text className="fz-head" ta="center" style={{ fontSize: 26, fontWeight: 800, color: c.text, lineHeight: 1.3 }}>
            {t("mainHeadline")}
          </Text>
        </Box>

        {/* ── SEARCH RESULTS BANNER ── */}
        {q && (
          <Paper p="md" radius="md" withBorder bg={c.card} mb="md" style={{ borderColor: c.border }}>
            <Group justify="space-between" wrap="wrap">
              <Text className="fz-head" fw={800} c={c.text} style={{ fontSize: 18 }}>
                {t("searchResults")}: “{searchQuery}”
              </Text>
              <Text size="sm" c={c.sub}>
                {filteredNews.length} {t("totalNews")}
              </Text>
            </Group>
          </Paper>
        )}

        {/* ── 3-column HERO GRID ── */}
        <div className="fz-main">
          <div className="fz-col">
            <PromoCard title="Fastzlive के न्यूज़लेटर से जुड़ें" sub="हर खबर सबसे पहले आपके पास" cta="अभी जुड़ें" />

            <Paper p="md" radius="md" withBorder bg={c.card} style={{ borderColor: c.border }}>
              <Group gap={6} mb="sm" wrap="nowrap">
                <span className="fz-section-tab">{t("bigNews")}</span>
                <div style={{ flex: 1, height: 2, background: ACCENT, opacity: 0.25 }} />
              </Group>
              <Stack gap="sm">
                {news.slice(0, 4).map((item, idx) => (
                  <Box key={getUid(item)}>
                    {idx > 0 && <Divider color={c.border} my="xs" />}
                    <Group {...clickable(item)} className="fz-click" wrap="nowrap" gap="sm" align="flex-start">
                      <NewsImage src={getImageSrc(item)} title={getRawTitle(item)} w={84} h={68} radius={6} letterSize={26} />
                      <Box style={{ minWidth: 0 }}>
                        <Text className="fz-hl fz-head" fw={700} lineClamp={3} c={c.text} style={{ fontSize: 14.5, lineHeight: 1.35 }}>
                          {getTitle(item)}
                        </Text>
                        <Text size="xs" c={c.sub} mt={4}>
                          {getTimeAgo(item)}
                        </Text>
                      </Box>
                    </Group>
                  </Box>
                ))}
              </Stack>
            </Paper>
          </div>

          <div className="fz-col">
            <Paper p="md" radius="md" withBorder bg={c.card} style={{ borderColor: c.border }}>
              <Group gap={6} mb="sm" wrap="nowrap">
                <span className="fz-section-tab">{t("bigNews")}</span>
                <div style={{ flex: 1, height: 2, background: ACCENT, opacity: 0.25 }} />
              </Group>
              <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
                {news.slice(0, 4).map((item) => (
                  <Box key={getUid(item)} {...clickable(item)} className="fz-click">
                    <NewsImage src={getImageSrc(item)} title={getRawTitle(item)} ratio="16 / 10" radius={6} letterSize={36} />
                    <Text className="fz-hl fz-head" fw={700} mt={8} lineClamp={2} c={c.text} style={{ fontSize: 15, lineHeight: 1.35 }}>
                      {getTitle(item)}
                    </Text>
                  </Box>
                ))}
              </SimpleGrid>
            </Paper>

            <Paper p="md" radius="md" withBorder bg={c.card} style={{ borderColor: c.border }}>
              <Group gap={6} mb="sm" wrap="nowrap">
                <span className="fz-section-tab">{t("deshVidesh")}</span>
                <div style={{ flex: 1, height: 2, background: ACCENT, opacity: 0.25 }} />
              </Group>
              <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
                {deshItems.map((item) => (
                  <Box key={getUid(item)} {...clickable(item)} className="fz-click">
                    <NewsImage src={getImageSrc(item)} title={getRawTitle(item)} ratio="16 / 10" radius={6} letterSize={36} />
                    <Text className="fz-hl fz-head" fw={700} mt={8} lineClamp={2} c={c.text} style={{ fontSize: 15, lineHeight: 1.35 }}>
                      {getTitle(item)}
                    </Text>
                  </Box>
                ))}
              </SimpleGrid>
            </Paper>
          </div>

          <div className="fz-col fz-col3">
            <Paper p="md" radius="md" withBorder bg={c.card} style={{ borderColor: c.border }}>
              <Group gap={6} mb="sm" wrap="nowrap">
                <span className="fz-section-tab">{t("topNewsHi")}</span>
                <div style={{ flex: 1, height: 2, background: ACCENT, opacity: 0.25 }} />
              </Group>
              <Stack gap="sm">
                {popularItems.slice(0, 5).map((item, idx) => (
                  <Box key={getUid(item)}>
                    {idx > 0 && <Divider color={c.border} my="xs" />}
                    <Box {...clickable(item)} className="fz-click">
                      <Text className="fz-hl fz-head" fw={700} lineClamp={2} c={c.text} style={{ fontSize: 15, lineHeight: 1.35 }}>
                        {getTitle(item)}
                      </Text>
                      <Text size="xs" c={c.sub} mt={4}>
                        {getTimeAgo(item)}
                      </Text>
                    </Box>
                  </Box>
                ))}
              </Stack>
            </Paper>

            <WeatherWidget />

            <RashifalWidget />

            <PromoCard title={t("epaper")} sub={`${t("tagline1")} · ${t("tagline2")}`} cta={t("viewAll")} />
          </div>
        </div>

        {/* ── MAIN NEWS SECTION ── */}
        <Box mt="xl">
          <SimpleGrid cols={{ base: 1, lg: 3 }} spacing="md">
            <Paper p="md" radius="md" withBorder bg={c.card} style={{ borderColor: c.border }}>
              <Group gap={6} mb="sm" wrap="nowrap">
                <span className="fz-section-tab">{t("latestNews")}</span>
                <div style={{ flex: 1, height: 2, background: ACCENT, opacity: 0.25 }} />
              </Group>
              <Stack gap="sm">
                {feedItems.slice(0, 6).map((item, idx) => (
                  <Box key={getUid(item)}>
                    {idx > 0 && <Divider color={c.border} my="xs" />}
                    <Box {...clickable(item)} className="fz-click">
                      <Text className="fz-hl fz-head" fw={700} lineClamp={3} c={c.text} style={{ fontSize: 14.5, lineHeight: 1.35 }}>
                        {getTitle(item)}
                      </Text>
                      <Text size="xs" c={c.sub} mt={4}>
                        {getTimeAgo(item)}
                      </Text>
                    </Box>
                  </Box>
                ))}
              </Stack>
            </Paper>

            <Paper p="md" radius="md" withBorder bg={c.card} style={{ borderColor: c.border }}>
              {news[0] && (
                <>
                  <Box {...clickable(news[0])} className="fz-click">
                    <Text className="fz-hl fz-head" fw={800} c={ACCENT} style={{ fontSize: 22, lineHeight: 1.3 }}>
                      {t("pollution")}
                    </Text>
                    <Text className="fz-head" fw={600} c={c.text} style={{ fontSize: 15, marginTop: 6, lineHeight: 1.5 }}>
                      {t("pollutionSub")}
                    </Text>
                    <Box mt="sm">
                      <NewsImage src={getImageSrc(news[0])} title={getRawTitle(news[0])} ratio="16 / 9" radius={6} letterSize={44} />
                    </Box>
                    <Text size="sm" c={c.readText} mt="sm" style={{ lineHeight: 1.6 }} lineClamp={4}>
                      {getExcerpt(news[0])}
                    </Text>
                  </Box>
                  <Group justify="space-between" mt="md" align="center">
                    <Text size="xs" c={c.sub}>
                      {fmtDate(news[0])}
                    </Text>
                    <Text size="xs" c={c.sub}>
                      {t("online")}
                    </Text>
                  </Group>
                </>
              )}
            </Paper>

            <Stack gap="md">
              <Paper p="md" radius="md" withBorder bg={c.card} style={{ borderColor: c.border }}>
                <Group gap={6} mb="sm" wrap="nowrap">
                  <span className="fz-section-tab">{t("moreNewsHi")}</span>
                  <div style={{ flex: 1, height: 2, background: ACCENT, opacity: 0.25 }} />
                </Group>
                <Stack gap="sm">
                  {news.slice(5, 10).map((item, idx) => (
                    <Box key={getUid(item)}>
                      {idx > 0 && <Divider color={c.border} my="xs" />}
                      <Box {...clickable(item)} className="fz-click">
                        <Text className="fz-hl fz-head" fw={700} lineClamp={2} c={c.text} style={{ fontSize: 14.5, lineHeight: 1.35 }}>
                          {getTitle(item)}
                        </Text>
                        <Text size="xs" c={c.sub} mt={4}>
                          {getTimeAgo(item)}
                        </Text>
                      </Box>
                    </Box>
                  ))}
                </Stack>
              </Paper>
            </Stack>
          </SimpleGrid>
        </Box>

        {/* ── "लेटेस्ट वीडियो" section ── */}
        <Box mt="xl">
          <Group gap={6} mb="md" wrap="nowrap">
            <span className="fz-section-tab">{t("latestNewsHi")}</span>
            <div style={{ flex: 1, height: 2, background: ACCENT, opacity: 0.25 }} />
          </Group>
          <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="md">
            {videoItems.map((item) => (
              <Paper key={getUid(item)} {...clickable(item)} className="fz-click" p="sm" radius="md" withBorder bg={c.card} style={{ borderColor: c.border }}>
                <div className="fz-video-thumb">
                  <NewsImage src={getImageSrc(item)} title={getRawTitle(item)} ratio="16 / 9" radius={8} letterSize={40} />
                  <div className="fz-play">
                    <IconPlayerPlay size={26} color="#fff" fill="#fff" />
                  </div>
                </div>
                <Text className="fz-hl fz-head" fw={700} mt="sm" lineClamp={2} c={c.text} style={{ fontSize: 15, lineHeight: 1.35 }}>
                  {getTitle(item)}
                </Text>
                <Group gap={8} mt={6} wrap="nowrap">
                  <IconEye size={13} color={c.sub} />
                  <Text size="xs" c={c.sub}>
                    {getTimeAgo(item)}
                  </Text>
                </Group>
              </Paper>
            ))}
          </SimpleGrid>
        </Box>

        {/* ── ALL NEWS pager / category buttons ── */}
        {renderAllNewsPager()}

        {/* ── Footer ── */}
        {renderFooter()}
      </Container>
    </Box>
  );
}